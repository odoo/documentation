from docutils import nodes
from docutils.parsers.rst import roles
from sphinx import addnodes
from sphinx.builders.html import StandaloneHTMLBuilder
from sphinx.environment.adapters import toctree

from . import pygments_override, translator


def setup(app):
    app.set_translator('html', translator.BootstrapTranslator)

    app.connect('html-page-context', set_missing_meta)

    app.add_js_file('js/utils.js')  # Keep in first position
    app.add_js_file('js/layout.js')
    app.add_js_file('js/menu.js')
    app.add_js_file('js/page_toc.js')
    app.add_js_file('js/switchers.js')

    roles.register_canonical_role('icon', icon_role)

    return {
        'parallel_read_safe': True,
        'parallel_write_safe': True
    }

def set_missing_meta(app, pagename, templatename, context, doctree):
    if context.get('meta') is None:  # Pages without title (used with `include::`) have no meta
        context['meta'] = {}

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
            _set_docname_as_class(_node, _node_docname)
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

    def _set_docname_as_class(_reference_node, _node_docname):
        _node_docname = _node_docname or docname  # refuri==None <-> href="#"
        _reference_node.parent.parent['classes'].append(f'o_menu_{_node_docname.replace("/", "_")}')

    original_tocs = env.tocs
    if kwargs.get('titles_only'):
        env.tocs = TitlesOnlyTocs(env)
    try:
        resolved_toc = old_resolve(env_or_tree, docname, *args, **kwargs)
    finally:
        env.tocs = original_tocs
    if resolved_toc:  # `resolve` returns None if the depth of the TOC to resolve is too high
        _update_toctree_nodes(resolved_toc)
    return resolved_toc


class TitlesOnlyTocs:
    """ Read-only view of `env.tocs` in which the tocs don't contain the in-page headings.

    When resolving a toctree with `titles_only`, Sphinx copies the full toc of every document, for
    every rendered page, only to drop the in-page headings right after. Dropping them once per
    document gives the same result and is much faster.
    """
    _cache = {}  # {docname: (original toc, toc without in-page headings)}

    def __init__(self, env):
        self.env = env
        self.tocs = env.tocs

    def __getitem__(self, docname):
        toc = self.tocs[docname]
        if self.env.metadata[docname].get('tocdepth', 0) > 0:  # Relative to the full toc.
            return toc
        cached_toc, titles_only_toc = self._cache.get(docname, (None, None))
        if cached_toc is not toc:
            titles_only_toc = self._drop_headings(toc)
            self._cache[docname] = (toc, titles_only_toc)
        return titles_only_toc

    @staticmethod
    def _drop_headings(toc):
        # docutils < 0.18 only has `traverse`; `findall` replaces it in later versions.
        findall = getattr(nodes.Node, 'findall', None) or nodes.Node.traverse
        if any(True for _node in findall(toc, addnodes.only)):
            return toc  # The content of `only` nodes depends on the tags; let Sphinx handle it.
        toc = toc.deepcopy()
        for item in toc.children:
            if len(item) > 1:  # The item has in-page headings and/or sub-toctrees.
                # Same logic as in Sphinx's `_entries_from_toctree`.
                sub_toctrees = list(findall(item, addnodes.toctree))
                if sub_toctrees:
                    item[1][:] = sub_toctrees
                else:
                    item.pop(1)
        return toc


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


@Monkey(StandaloneHTMLBuilder)
def _get_local_toctree(old_get_local_toctree, builder, docname, collapse=True, **kwargs):
    """ Render the menu only once per page, as the layout includes it twice. """
    key = (docname, collapse, tuple(sorted(kwargs.items())))
    cached_key, menu = getattr(builder, '_odoo_cached_menu', (None, None))
    if cached_key != key:
        menu = old_get_local_toctree(builder, docname, collapse, **kwargs)
        builder._odoo_cached_menu = (key, menu)
    return menu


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
