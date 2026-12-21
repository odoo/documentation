""" Add new custom admonition directives. """

from docutils import nodes
from docutils.parsers.rst.directives import admonitions
from sphinx.locale import admonitionlabels
from sphinx.roles import Abbreviation
from sphinx.util.docutils import SphinxRole


class example(nodes.Admonition, nodes.Element):
    pass


class Example(admonitions.BaseAdmonition):
    node_class = example


class exercise(nodes.Admonition, nodes.Element):
    pass


class Exercise(admonitions.BaseAdmonition):
    node_class = exercise


class dfn(nodes.Inline, nodes.TextElement):
    pass


class Dfn(SphinxRole):
    """ Overwrite the `dfn` role to write the term, then its definition in parentheses, as `abbr`.

    The theme shows the definition in a popover. A text without a term, as the role was written
    before (the definition alone), is kept as it is.
    """

    def run(self):
        matched = Abbreviation.abbr_re.search(self.text)
        term = matched and self.text[:matched.start()].strip()
        if not term:
            return [dfn(self.rawtext, self.text)], []
        return [dfn(self.rawtext, term, explanation=matched.group(1))], []


def visit_dfn(translator, node):
    attributes = {'data-bs-content': node['explanation']} if node.get('explanation') else {}
    translator.body.append(translator.starttag(node, 'dfn', '', **attributes))


def depart_dfn(translator, node):
    translator.body.append('</dfn>')


def setup(app):
    app.add_directive('example', Example)
    app.add_node(example, html=(
        lambda self, node: self.visit_admonition(node, 'example'),
        lambda self, node: self.depart_admonition(node),
    ))
    app.add_directive('exercise', Exercise)
    app.add_node(exercise, html=(
        lambda self, node: self.visit_admonition(node, 'exercise'),
        lambda self, node: self.depart_admonition(node),
    ))
    app.add_role('dfn', Dfn(), override=True)
    app.add_node(dfn, html=(visit_dfn, depart_dfn))

    return {
        'parallel_read_safe': True,
        'parallel_write_safe': True
    }


admonitionlabels['example'] = 'Example'
admonitionlabels['exercise'] = 'Exercise'
