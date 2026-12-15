:industry_module: machine_tool_rental
:knowledge_xmlid: machine_tool_rental.welcome_article

.. _industries/machine_tool_rental:

=======================
Machine and tool rental
=======================

The **Machine and Tool Rental** industry package helps equipment rental businesses manage rental
inquiries, equipment availability, pickup, return inspections, usage records, and billing in Odoo.
It follows each machine or tool throughout the hire, including long-running contracts and on-site
services.

Use the package to prepare rental offers, handle long-running contracts, and record equipment usage.
Return inspections and service records support the next rental alongside the current customer's
order.

.. _industries/machine_tool_rental/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow rental inquiries and prepare offers.
* The **Rental** app: Manage equipment bookings, rental periods, pickups, and returns.
* The **Invoicing** app: Bill rentals, down payments, and agreed extra charges.
* The **Inventory** app: Track machines and tools, serial numbers, locations, and runtime.
* The **Quality** app: Record inspections on returned equipment.
* The **Planning** app: Organize field-service delivery, installation, and on-site servicing.

.. _industries/machine_tool_rental/follow-rental-inquiries:

Follow rental inquiries
=======================

Record inquiries in the **CRM** app from website forms, email, or direct contact. Configure an email
alias to create leads from incoming messages. Use stages such as New Lead, Quotation Sent, and Won
or Lost, and schedule activities for follow-up.

Keep customer conversations in the chatter and create the rental offer from the opportunity when the
equipment and dates are known.

:doc:`Record rental inquiries <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/machine_tool_rental/prepare-and-follow-rental-orders:

Prepare and follow rental orders
================================

Create the order in the **Rental** app, either directly or from the opportunity. Use quotation
templates for recurring types of rental agreement.

Select the equipment and rental dates, then review availability and the serialized equipment records
before confirmation. Follow pickup, return, and any agreed extension from the order. Use
field-service shifts in the **Planning** app for the delivery, installation, or site work required
by the rental.

:doc:`Rental <../../applications/sales/rental>`

.. _industries/machine_tool_rental/invoice-rental-contracts:

Invoice rental contracts
========================

Create invoices from rental orders for the agreed period and charges. For long-term contracts,
configure the package's recurring rental-billing workflow and follow payment reminders.

From the customer's contact, use :guilabel:`Consolidated Down Payment` to create one invoice for the
ongoing rental contracts covered by that action.

.. important::
   Rental dates cannot be changed after an invoice is created through :guilabel:`Consolidated Down
   Payment`. Keep those invoices in the recurring-billing workflow; deleting them can disrupt
   the calculation of later invoices.

:doc:`Create and manage rental invoices
<../../applications/finance/accounting/customer_invoices>`

`Recurring rental-billing module reference
<https://www.odoo.com/apps/modules/19.0/recurring_rental_billing>`__

.. _industries/machine_tool_rental/record-returns-and-equipment-use:

Record returns and equipment use
================================

Use the two-step return process to receive equipment and complete its inspection before placing it
back in rental stock. Record the serial number and its runtime when receiving the equipment. Review
usage under :menuselection:`Inventory --> Reporting --> Run-Time Meter` when planning servicing.

Move equipment needing work to the configured maintenance location and follow the related service
task. Keep the equipment's location and booking availability aligned while it is serviced.

:doc:`Track equipment by serial number
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/serial_numbers>`

.. _industries/machine_tool_rental/inspect-returned-equipment:

Inspect returned equipment
==========================

In the **Quality** app, configure control points for the relevant return operations, products, or
product categories. The configured inventory operations create the inspection checks.

Record the results and handle failed checks through the repair or maintenance workflow. Complete the
required checks before moving equipment back to the available rental location.

:doc:`Configure return-inspection control points
<../../applications/inventory_and_mrp/quality/quality_management/quality_control_points>`

.. _industries/machine_tool_rental/go-further:
.. _industries/machine_tool_rental/additional-apps:

Additional apps
===============

Online bookings, delivery vehicles, and staff administration can support the work around equipment
rentals:

* Use the **Website** app and the **eCommerce** app to present the rental catalog and accept online
  bookings.
* Use the **Fleet** app to follow vehicles used for equipment delivery and pickup.
* Use the **Employees** app and the **Time Off** app to maintain staff records and plan around
  leave.
* Use the **Accounting** app to manage rental payments, vendor bills, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
