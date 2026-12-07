import os

from docutils import nodes
from docutils.parsers.rst import roles
from pygments.formatters import HtmlFormatter
from sphinx import addnodes
from sphinx.environment.adapters import toctree
from sphinx.util import docname_join, logging

from . import pygments_override, translator

logger = logging.getLogger(__name__)

# Below this, a page with sub-pages only introduces them. Counting words instead would fail in
# Chinese and Japanese, which don't separate them.
MIN_PARAGRAPHS_TO_COPY = 5


def setup(app):
    app.set_translator('html', translator.BootstrapTranslator)

    app.connect('html-page-context', set_missing_meta)
    app.connect('html-page-context', add_sections)
    app.connect('html-page-context', add_page_nav)
    app.connect('html-page-context', set_has_page_toc)
    app.connect('html-page-context', set_has_copy_button)

    app.add_js_file('js/utils.js')  # Keep in first position
    app.add_js_file('js/layout.js')
    app.add_js_file('js/menu.js')
    app.add_js_file('js/page_toc.js')
    app.add_js_file('js/switchers.js')
    app.add_js_file('js/copy.js')
    app.add_js_file('js/color_mode.js')

    app.add_css_file('pygments_dark.css')
    app.connect('build-finished', write_dark_pygments_style)

    roles.register_canonical_role('icon', icon_role)

    return {
        'parallel_read_safe': True,
        'parallel_write_safe': True
    }

def set_missing_meta(app, pagename, templatename, context, doctree):
    if context.get('meta') is None:  # Pages without title (used with `include::`) have no meta
        context['meta'] = {}


def write_dark_pygments_style(app, exception):
    """ Write the style of the code blocks in Bootstrap's dark color mode. """
    if exception or app.builder.format != 'html':
        return
    selector = '[data-bs-theme="dark"] .highlight'
    style_defs = HtmlFormatter(style=pygments_override.OdooDarkStyle).get_style_defs(selector)
    # Pygments >= 2.7 adds unscoped rules for the line numbers, already styled by the theme.
    style_defs = '\n'.join(line for line in style_defs.splitlines() if line.startswith(selector))
    with open(os.path.join(app.builder.outdir, '_static', 'pygments_dark.css'), 'w') as file:
        file.write(style_defs + '\n')


def add_sections(app, pagename, templatename, context, doctree):
    """ Add the sections of the documentation (the entries of the root toctree) to the context.

    Each section is a tab of the header, and the side navigation only holds the toctree of the
    section of the page. Pages outside of the sections (the homepage, the search page...) belong to
    the "Overview" tab.
    """
    env = app.env
    sections = env.toctree_includes.get(app.config.root_doc, [])
    current_section = _get_section(app, pagename)
    context['sections'] = [(section, env.titles[section].astext()) for section in sections]
    context['current_section'] = current_section
    context['section_toctree'] = lambda: _render_section_toctree(
        app, pagename, current_section, collapse=bool(context.get('collapse_menu'))
    )


def add_page_nav(app, pagename, templatename, context, doctree):
    """ Add the links to the previous and next pages to the context.

    The pages follow the order of the side navigation, without the titles of groups it doesn't
    link to, and the links stop at the edges of the section of the page. The `prev` and `next`
    metadata of a page replace them with the pages its writer recommends instead.
    """
    context['page_nav'] = {}
    for key, index in (('prev', 1), ('next', 2)):
        docname = (
            _get_chosen_page(app, pagename, key, context['meta'].get(key))
            or _get_adjacent_page(app, pagename, context['current_section'], index)
        )
        if docname:
            context['page_nav'][key] = {
                'link': app.builder.get_relative_uri(pagename, docname),
                'title': app.builder.render_partial(app.env.titles[docname])['title'],
            }


def set_has_page_toc(app, pagename, templatename, context, doctree):
    """ Tell whether the page shows "On this page": its title and at least two sections.

    The layout depends on it below lg, where "On this page" is a bar of the header.
    """
    context['has_page_toc'] = (
        app.env.toc_num_entries.get(pagename, 0) > 2
        and 'hide-page-toc' not in context['meta']
        and pagename != app.config.root_doc
    )


def set_has_copy_button(app, pagename, templatename, context, doctree):
    """ Tell whether the page has a text to copy, or only introduces its sub-pages. """
    has_sub_pages = bool(app.env.toctree_includes.get(pagename))
    context['has_copy_button'] = bool(doctree) and (
        not has_sub_pages or _count_paragraphs(doctree) >= MIN_PARAGRAPHS_TO_COPY
    )


def _count_paragraphs(node):
    """ Count the paragraphs and code blocks of a page, without those that link to other pages. """
    if (
        isinstance(node, addnodes.seealso)
        or not {'toctree-wrapper', 'card'}.isdisjoint(node.get('classes', []))
    ):
        return 0
    if isinstance(node, (nodes.paragraph, nodes.literal_block)):
        return 1
    return sum(_count_paragraphs(child) for child in node if isinstance(child, nodes.Element))


def _get_section(app, docname):
    """ Return the section of a page, the entry of the root toctree it descends from, if any. """
    sections = app.env.toctree_includes.get(app.config.root_doc, [])
    ancestors = toctree.TocTree(app.env).get_toctree_ancestors(docname)
    return ancestors[-1] if ancestors and ancestors[-1] in sections else None


def _is_menu_group(env, docname):
    """ Tell whether the side navigation shows the page as the title of its children's group,
    without a link to it (see `_clear_reference_if_empty_page`). """
    return (
        docname in env.toctree_includes
        and 'show-content' not in env.metadata[docname]
        and any(not node['hidden'] for node in env.get_doctree(docname).traverse(addnodes.toctree))
    )


def _get_chosen_page(app, pagename, key, target):
    """ Return the page of the `prev` or `next` metadata, a path written as in the `doc` role. """
    if not target:
        return None
    docname = docname_join(pagename, target.strip())
    if docname not in app.env.all_docs:
        logger.warning("unknown document in the '%s' metadata: %r", key, target, location=pagename)
        return None
    return docname


def _get_adjacent_page(app, pagename, section, index):
    """ Return the page before (index 1) or after (index 2) a page in the side navigation. """
    if not section:
        return None
    relations = app.builder.relations  # {docname: [parent, previous, next]}
    docname = relations.get(pagename, [None] * 3)[index]
    while docname and _is_menu_group(app.env, docname):
        docname = relations[docname][index]
    return docname if docname and _get_section(app, docname) == section else None


def _render_section_toctree(app, pagename, section, collapse):
    """ Render the toctrees of a section page, as seen from `pagename`.

    The entries with children are flagged with the class `o_menu_group`, as they are shown as the
    titles of their children's group.
    """
    adapter = toctree.TocTree(app.env)
    resolved_toctrees = [
        adapter.resolve(
            pagename, app.builder, toctree_node, maxdepth=-1,  # Ignore the `maxdepth` option.
            titles_only=True, collapse=collapse, includehidden=False,
        )
        for toctree_node in app.env.get_doctree(section).traverse(addnodes.toctree)
    ]
    resolved_toctrees = [resolved_toctree for resolved_toctree in resolved_toctrees if resolved_toctree]
    if not resolved_toctrees:
        return ''
    result = resolved_toctrees[0]
    for resolved_toctree in resolved_toctrees[1:]:
        result.extend(resolved_toctree.children)
    for bullet_list in result.children:
        if not isinstance(bullet_list, nodes.bullet_list):  # The caption of the toctree
            continue
        for list_item in bullet_list.children:
            if any(isinstance(child, nodes.bullet_list) for child in list_item.children):
                list_item['classes'].append('o_menu_group')
    return app.builder.render_partial(result)['fragment']

class Monkey:
    """ Replace patched method of an object by a new method receiving the old one in argument. """
    def __init__(self, obj):
        self.obj = obj
    def __call__(self, fn):
        name = fn.__name__
        old = getattr(self.obj, name)
        setattr(self.obj, name, lambda self_, *args, **kwargs: fn(old, self_, *args, **kwargs))

def _resolve_toctree_and_patch_nodes(old_resolve, env_or_tree, docname, *args, **kwargs):
    """ Call the original toctree-resolving callable then patch the resulting nodes.

    Internal structure of toc nodes:
    <ul>
        <li>
            <p><a/></p>
            <ul>
                ...
            </ul>
        </li>
        <li/>
    <ul/>
    """
    # Sphinx < 7.3 passes the `TocTree` adapter (which exposes `.env`); Sphinx >= 7.3 calls the
    # module-level `_resolve_toctree` function directly with the `BuildEnvironment` itself.
    env = env_or_tree if hasattr(env_or_tree, 'metadata') else env_or_tree.env

    def _update_toctree_nodes(_node) -> None:
        if isinstance(_node, nodes.reference):  # The node is a reference (<a/>)
            _node_docname = _get_docname(_node)
            _clear_reference_if_empty_page(_node, _node_docname)
        elif isinstance(_node, (addnodes.compact_paragraph, nodes.bullet_list, nodes.list_item)):
            for _subnode in _node.children:
                _update_toctree_nodes(_subnode)

    def _get_docname(_node):
        """ Return the docname of the targeted document.

        docname = some_common_root/foo/bar/the_page_being_rendered
        _ref = ../../contributing/documentation
        _path_parts = ['..', '..', 'contributing', 'documentation']
        _res = ['some_common_root', 'contributing', 'documentation']
        _docname = some_common_root/contributing/documentation

        :return: The docname of the document targeted by `_node`, i.e. the relative path from the
                 documentation source directory (the `content/` directory)
        :rtype: str
        """
        _ref = _node['refuri'].replace('.html', '')
        _parent_directory_occurrences = _ref.count('..')
        if not _parent_directory_occurrences and '/' not in docname:
            # The current document is at the root of the documentation source directory
            # (e.g. docname == 'index'|'applications'|...). i.e., the ref is already the docname.
            _docname = _ref
        else:
            _path_parts = _ref.split('/')
            _res = docname.split('/')[:-(_parent_directory_occurrences+1)] \
                   + _path_parts[_parent_directory_occurrences:]
            _docname = '/'.join(_res)
        return _docname

    def _clear_reference_if_empty_page(_reference_node, _node_docname):
        """ Clear reference of 'empty' toctree pages.

        Inspect parent node's siblings to determine whether the node references a toc and, if so,
        clear its reference URL. (<a href="#"/>)
        If the page has the `show-content` metadata, don't clear the reference.
        """
        if _node_docname and any(
            isinstance(_subnode, nodes.bullet_list)
            for _subnode in _reference_node.parent.parent.children
        ):  # The node references a toc
            if 'show-content' not in env.metadata[_node_docname]:
                _reference_node['refuri'] = '#'  # The page must not be accessible

    resolved_toc = old_resolve(env_or_tree, docname, *args, **kwargs)
    if resolved_toc:  # `resolve` returns None if the depth of the TOC to resolve is too high
        _update_toctree_nodes(resolved_toc)
    return resolved_toc


if hasattr(toctree, '_resolve_toctree'):
    # Sphinx >= 7.3: the HTML builder calls the module-level `_resolve_toctree` directly to build
    # the sidebar/global toc, bypassing `TocTree.resolve` (now a thin wrapper around it).
    _original_resolve_toctree = toctree._resolve_toctree
    def _patched_resolve_toctree(*args, **kwargs):
        return _resolve_toctree_and_patch_nodes(_original_resolve_toctree, *args, **kwargs)
    toctree._resolve_toctree = _patched_resolve_toctree
else:
    @Monkey(toctree.TocTree)
    def resolve(old_resolve, tree, docname, *args, **kwargs):
        return _resolve_toctree_and_patch_nodes(old_resolve, tree, docname, *args, **kwargs)


def icon_role(name, rawtext, text, lineno, inliner, options=None, content=None):
    """ Implement an `icon` role for Material Symbols, Odoo, Font Awesome, and Spreadsheet icons.

    Syntax:
      :icon:`fa-check`         → Font Awesome icon
      :icon:`oi-odoo`          → Odoo UI (custom) icon (legacy class)
      :icon:`os-see-records`   → Odoo Spreadsheet icon (SVG)
      :icon:`check`            → Material Symbols icon (no prefix)
      :icon:`settings`         → Another Material Symbols example
      :icon:`oi_odoo`          → Odoo UI (custom) icon (data-icon)
    """
    if text.startswith('fa-'):
        icon_html = f'<i class="fa {text}"></i>'
    elif text.startswith('oi-'):
        icon_html = f'<i class="oi {text}"></i>'
    elif text.startswith('os-'):
        icon_html = (
            '<svg class="os-icon" aria-hidden="true" role="img">'
                f'<use href="#{text[3:]}" />'  # [3:] strips 'os-' specifier from svg id
             '</svg>'                          # see ../static/img/odoo-spreadsheets-icons.svg
        )
    else:
        icon_html = f'<i class="oi" data-icon="{text}" aria-hidden="true"></i>'

    return [nodes.raw('', icon_html, format='html')], []
