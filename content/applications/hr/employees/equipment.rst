=========
Equipment
=========

Many employees are given various items to use while they work, such as laptops, phones, and
printers. Most companies track their equipment, to see who is using what, as well as having a record
of important information regarding the equipment, such as serial numbers, warranty information, and
maintenance history.

.. note::
   To track employee equipment, the **Maintenance** app *must* be installed. The
   :guilabel:`Equipment` smart button is only visible to users with the :guilabel:`Equipment
   Manager` :doc:`access rights <../../general/users/access_rights>` for the **Maintenance** app.
   Set these rights in the :guilabel:`Maintenance` field, in the *Supply Chain* section of the user
   form. Users with :guilabel:`Officer: Manage all employees` or :guilabel:`Administrator` rights
   for the **Employees** app have :guilabel:`Equipment Manager` rights automatically.

.. _employees/equipment:

Individual employee equipment
=============================

Employee equipment is tracked on the employee record. To view all equipment currently assigned to an
employee, follow these steps:

#. Go to :menuselection:`Employees app --> Management`, and click the desired employee record.
#. Click the :icon:`inventory_2` :guilabel:`Equipment` smart button at the top of the record. The
   number on the button shows how many items are currently assigned to the employee.

All equipment currently assigned to the employee appears in individual Kanban cards.

Each Kanban card displays the equipment's name and model on the first line, followed by the serial
number (if available), and lastly, the employee's name. The number of open maintenance requests
appears at the bottom of the card in red.

.. image:: equipment/equipment.png
   :alt: A Kanban view of all equipment for an employee.

.. note::
   A serial number is **not** required when logging equipment.

All employee equipment
======================

To view all equipment for all employees, start on the :ref:`equipment record of an individual
employee <employees/equipment>`.

.. note::
   It does not matter what employee is selected, or whether they have any equipment assigned to
   them. This step is only used to get to the :guilabel:`Equipment` list.

In the Kanban view of the employee's equipment, clear the default :guilabel:`Assigned Employee`
filter in the search bar. This presents *all* equipment in the database, including those assigned to
individual employees and whole departments.

Click the search bar, and select :guilabel:`Employee` in the :icon:`stacks_f` :guilabel:`Group By`
column. The equipment is now organized in a Kanban view, by employee.

In the Kanban view displaying all employee equipment records, equipment can be reassigned by
clicking and dragging an equipment card to the desired employee. This changes ownership of the
equipment.

.. image:: equipment/all-equipment.png
   :alt: A Kanban view of all equipment for all employees.

Add equipment to an employee record
===================================

To add equipment to an employee's record, follow these steps:

#. Go to :menuselection:`Employees app --> Management`, and click the desired employee record.
#. Click the :icon:`inventory_2` :guilabel:`Equipment` smart button at the top of the record. All
   equipment currently assigned to the employee appears in individual Kanban cards.
#. Click :guilabel:`New`. A blank *Equipment* form loads.
#. :doc:`Fill out the equipment form <../../inventory_and_mrp/maintenance/add_new_equipment>` for
   the employee's equipment.

.. tip::
   Instead of filling out a new *Equipment* form for the same item, a form can be duplicated, then
   updated.

   On the *Equipment* form, click the :icon:`more_vert` :guilabel:`(Actions)` icon next to the
   record name, then select :icon:`content_copy` :guilabel:`Duplicate`.

   An identical form appears, with *all* the information filled out, except for the
   :guilabel:`Serial Number`.

   Enter the :guilabel:`Serial Number` on the form, and make any other necessary changes, such as
   the assigned :guilabel:`Employee`.

   .. image:: equipment/equipment-form.png
      :alt: A duplicate equipment form with all the information filled out except the serial number.

.. note::
   When you :ref:`register an employee's end of collaboration <employees/end-of-collaboration>`,
   Odoo automatically unassigns all their equipment.
