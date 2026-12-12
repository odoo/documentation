:show-content:
:hide-page-toc:

=============
How-to guides
=============

.. toctree::
   howtos/scss_tips
   howtos/javascript_field
   howtos/javascript_view
   howtos/javascript_client_action
   howtos/standalone_owl_application
   howtos/frontend_owl_components
   howtos/website_themes

   howtos/company
   howtos/create_reports
   howtos/accounting_localization
   howtos/translations
   howtos/connect_device

   howtos/upgrade_custom_db

Frontend development
====================

.. cards::

   .. card:: Write lean easy-to-maintain CSS
      :target: howtos/scss_tips

      Follow this guide to keep the technical debt of your CSS code under control.

   .. card:: Customize a field
      :target: howtos/javascript_field

      Learn how to customize field components in the web framework.

   .. card:: Customize a view type
      :target: howtos/javascript_view

      Learn how to customize view types in the web framework.

   .. card:: Create a client action
      :target: howtos/javascript_client_action

      Learn how to create client actions in the web framework.

   .. card:: Create a standalone Owl application
      :target: howtos/standalone_owl_application

      Learn how to create a public-facing Owl application outside of the web client using a
      controller and the web framework.

   .. card:: Use Owl components on the portal and website
      :target: howtos/frontend_owl_components

      Learn how to use Owl components on the portal and website.

   .. card:: Website themes
      :target: howtos/website_themes

      Learn how to customize your website by creating a custom theme.

Server-side development
=======================

.. cards::

   .. card:: Multi-company guidelines
      :target: howtos/company

      Learn how to manage multiple companies and deal with the records-related specificities of a
      multi-company environment.

   .. card:: Create customized reports
      :target: howtos/create_reports

      Learn how to create customized reports with SQL Views.

   .. card:: Accounting localization
      :target: howtos/accounting_localization

      Learn how to build a localization module, create bank operation models and dynamic reports.

   .. card:: Translating modules
      :target: howtos/translations

      Learn how to provide translation abilities to your module.

   .. card:: Connect with a device
      :target: howtos/connect_device

      Learn how to enable a module to detect and communicate with an IoT device.

Custom development
==================

.. cards::

   .. card:: Upgrade a customized database
      :target: howtos/upgrade_custom_db

      Learn how to upgrade a customized database, as well as the code and data of its custom
      modules.

.. _howtos/app_tutorials:

Write a tutorial for your app
=============================

A tutorial guides the users through an app at their own pace. It lists the fields and buttons of
some views of the app, each with a short help message, and a pointer shows them one after the
other while the user works in their real records. The user does a step by using its field or
button, or with the *Next* button of the pointer, and can leave the views of the tutorial and come
back to it at any time: it goes on where they left it.

This guide explains how to write the tutorial of an app, with the `web_tutorial` module: declare
it, choose its steps, then try and test it.

.. seealso::
   The tutorials of the standard apps, e.g. `sale_tutorial.xml
   <{GITHUB_PATH}/addons/sale/data/sale_tutorial.xml>`_.

When a tutorial runs
--------------------

The tutorials run for the internal users, at most one per module at a time:

- a user runs the tutorials they started and did not finish nor skip, the last started one of each
  module;
- on a trial database, every user also runs the tutorials they did not finish, started or not: for
  a module without a started tutorial, the first one by `sequence`;
- a user only runs a tutorial they can play: it is active, they belong to one of its groups (if
  any), and they can open its starting action.

A tutorial is finished once all its steps are done; the user can also skip it from the pointer. In
both cases, it stops running for them. The tutorials never run during the tests, not to interfere
with their tours.

Declare the tutorial
--------------------

A tutorial is a `web_tutorial.tutorial` record with its `web_tutorial.step` records, in a data file
of the module of the app. Add `web_tutorial` to the dependencies of the module, and the data file to
its manifest.

.. code-block:: xml

   <record id="sale_tutorial" model="web_tutorial.tutorial">
       <field name="title">Send your first quotation</field>
       <field name="sequence">20</field>
       <field name="group_ids" eval="[Command.link(ref('sales_team.group_sale_salesman'))]"/>
       <field name="end_message">Congratulations, your first quotation is ready to be sent!</field>
   </record>

`title`
   The name of the tutorial, shown in its pointer.
`group_ids`
   The users it is meant for, e.g. the salespersons. Without groups, it is meant for all the users
   who can open its starting action.
`sequence`
   The order of the tutorials of an app: on a trial database, the first one runs.
`end_message`
   The message congratulating the user once all the steps are done.
`expand_messages`
   Whether the messages of the steps are always open, without the pointer, for everyone.
`key`
   The unique key starting the tutorial from a link (see `Try the tutorial`_). It is the xmlid of
   the tutorial by default (e.g. `sale.sale_tutorial`), and can be set to another one, e.g. a
   shorter key for a link shared with the users.

Add the steps
-------------

Each step points at an element of a view with a short `message`, in the order of their
`sequence`. The first step needs an action (`action_id`): the tutorial starts from it.

.. code-block:: xml

   <record id="sale_tutorial_step_quotation_list_new" model="web_tutorial.step">
       <field name="tutorial_id" ref="sale_tutorial"/>
       <field name="action_id" ref="action_quotations_with_onboarding"/>
       <field name="view_types">list,kanban</field>
       <field name="sequence">10</field>
       <field name="type">generic_button</field>
       <field name="name">New</field>
       <field name="message">Ready to sell? Build your first quotation right here.</field>
   </record>

   <record id="sale_tutorial_step_quotation_form_partner_id" model="web_tutorial.step">
       <field name="tutorial_id" ref="sale_tutorial"/>
       <field name="model_id" ref="model_sale_order"/>
       <field name="view_types">form</field>
       <field name="sequence">20</field>
       <field name="type">field</field>
       <field name="name">partner_id</field>
       <field name="message">Who is it for? Type a few letters to find your customer, or create a new one.</field>
   </record>

.. tip::
   Write the messages as you would talk to a new user: what to do, and why it matters for them, in
   one or two short sentences. The message is HTML, translated like the other terms of the module.

Choose the element of a step
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The `type` of a step is the element the pointer shows, and its `name` identifies that element:

.. list-table::
   :header-rows: 1
   :widths: 20 45 35

   * - `type`
     - `name`
     - Done once
   * - `field`
     - A field of the view (e.g. `partner_id`), or of the lines of one of its x2many fields
       (e.g. `order_line.product_id`). In a kanban view, a field of its quick create.
     - the field is focused
   * - `method`
     - A public method of the model, called by a button of the view (e.g. `action_post`).
     - the button is clicked
   * - `server_action`
     - The xmlid of a server action bound to the model, in the actions menu of the view.
     - the action is run
   * - `menu_item`
     - The xmlid of a menu of an app opening an action, in the navbar.
     - the menu is clicked
   * - `generic_button`
     - A button of the web client: `New` (list or kanban view), `Edit` (opening the form of a
       kanban quick create), `Delete`, `Duplicate`, `Archive` or `Unarchive`.
     - the button is clicked
   * - `dialog`
     - None: the message is shown in a dialog in the middle of the screen (e.g. a welcome
       message).
     - *Next* is clicked

A `skippable` step is only shown: the user goes on with *Next*, without having to use its element.

Choose the views of a step
~~~~~~~~~~~~~~~~~~~~~~~~~~

A step is shown in the views of its `action_id` or, without action, of its `model_id` (the model
of its action, when it has one). `view_types` restricts it to some view types (e.g.
`list,kanban`), among the ones of its action; it is shown in all of them if empty.

The successive steps of the same model and view types make a **chapter**, e.g. the *New* button of
the list of the quotations, then the fields of the form of a quotation; a step with another action
starts a new chapter, the steps without action joining the action of their chapter. The pointer
shows the first step of the displayed chapter that the user did not do yet, and a tutorial goes on
from its last chapter with a done step.

What is checked
~~~~~~~~~~~~~~~

The steps are checked when the module is installed or updated, so that a tutorial never points at
an element that doesn't exist:

- the first step of a tutorial has an action;
- the action of a step is of the model of the step;
- the view types of a step are among the ones of its action;
- a `dialog` step has no `name`, the other ones have one;
- the `name` matches the type: a field of the model (or of the lines of one of its x2many fields),
  a public method of the model, a server action bound to the model, a menu of an app opening an
  action, or a generic button.

Try the tutorial
----------------

A link to the web client with the key of a tutorial starts it for the current user. It goes on
from their progress, or from scratch once they finished or skipped it. With `&expand_messages=1`,
the messages of the steps are always open for them, without the pointer.

Such a link can also be shared with the users, e.g. in an email, a chatter message or a
documentation page. For instance, on the database `https://mycompany.odoo.com`:

`https://mycompany.odoo.com/odoo?tutorial=sale.sale_tutorial`
   Starts the tutorial of Sales, by its default key (its xmlid).
`https://mycompany.odoo.com/odoo?tutorial=sale.sale_tutorial&expand_messages=1`
   Starts it with the messages of its steps open, e.g. for a user who prefers reading them all.
`https://mycompany.odoo.com/odoo?tutorial=first_quotation`
   Starts a tutorial whose `key` is set to a shorter one, easier to share:

   .. code-block:: xml

      <record id="sale_tutorial" model="web_tutorial.tutorial">
          <field name="title">Send your first quotation</field>
          <field name="key">first_quotation</field>
      </record>

The user only starts the tutorial if they can play it (see `When a tutorial runs`_); otherwise,
the link just opens the web client.

The administrators can also adapt a tutorial, or create one without code, in
:menuselection:`Settings --> Technical --> User Interface --> Tutorials` (in :ref:`developer mode
<developer-mode>`), and restart one from there.

Test the tutorial
-----------------

`web_tutorial` plays every tutorial of the database as a user would, in the post-install test
`TestTutorialsWithTours.test_tutorials`: a tour goes through the steps of each tutorial from its
starting action, only with the *Next* button of the pointer, until its end message. When *Next*
focuses a field, the tour types a value in it: `10` in a number field, `Tutorial` in a text field,
or a record picked (or created, if none) in a many2one field; it leaves the other fields as they
are.

The test runs on a database without demo data, the one of a new user, and is skipped otherwise. A
tutorial must therefore be doable on such a database with these values only, e.g. not require a
date to be set before saving.

.. code-block:: console

   $ odoo-bin -d tutorials -i sale --test-tags /web_tutorial:TestTutorialsWithTours

API
---

The web client loads the tutorials running for the user from the `running_tutorials` key of the
lazy session information, and saves their progress with the methods below.
:meth:`~odoo.addons.web_tutorial.models.tutorial.Tutorial.start_from_key` and
:meth:`~odoo.addons.web_tutorial.models.tutorial.Tutorial.action_restart` return the client action
`web_tutorial.start`, which runs the tutorials of the user and opens the starting action of the
tutorial in its app, without reloading the web client.

.. automodel:: odoo.addons.web_tutorial.models.tutorial.Tutorial()

   .. autofield:: title
   .. autofield:: sequence
   .. autofield:: group_ids
   .. autofield:: key
   .. autofield:: end_message
   .. autofield:: expand_messages
   .. autofield:: step_ids
   .. autofield:: active

   .. automethod:: start_from_key
   .. automethod:: action_restart
   .. automethod:: get_running_tutorials
   .. automethod:: mark_done
   .. automethod:: mark_steps_done
   .. automethod:: mark_steps_undone

.. automodel:: odoo.addons.web_tutorial.models.tutorial_step.TutorialStep()

   .. autofield:: tutorial_id
   .. autofield:: sequence
   .. autofield:: type
   .. autofield:: name
   .. autofield:: message
   .. autofield:: action_id
   .. autofield:: model_id
   .. autofield:: view_types
   .. autofield:: skippable
   .. autofield:: chapter

.. automodel:: odoo.addons.web_tutorial.models.progress.TutorialProgress()

   .. autofield:: user_id
   .. autofield:: tutorial_id
   .. autofield:: done
   .. autofield:: done_step_ids
   .. autofield:: played_date
   .. autofield:: expand_messages
