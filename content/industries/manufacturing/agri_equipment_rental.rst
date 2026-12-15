:industry_module: agri_equipment_rental
:knowledge_xmlid: agri_equipment_rental.welcome_article

.. _industries/agri_equipment_rental:

=============================
Agricultural equipment rental
=============================

The **Agricultural Equipment Rental** industry package helps agricultural equipment rental
businesses manage reservations, rental contracts, machine tracking, returns, and billing in Odoo.
The workflow follows each rental from the first inquiry through availability checks and rental
extensions to the equipment's return.

Individual machines can be followed by serial number, with runtime readings and maintenance
locations helping the team keep track of their use. Return inspections keep the condition of
equipment visible before it is made available for another rental. Field service supports the
delivery, installation, and on-site work around these contracts.

With reservations, equipment records, and invoices in one system, the office and service teams can
follow the same rental from booking to return.

.. _industries/agri_equipment_rental/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **CRM** app: Capture rental inquiries and follow opportunities through the pipeline.

* The **Rental** app: Manage equipment reservations, rental contracts, availability, extensions, and
  returns.

* The **Inventory** app: Track individual machines, serial numbers, locations, and runtime readings.

* The **Quality** app: Inspect returned equipment before making it available for another rental.

* The **Invoicing** app: Manage recurring billing, deposits, late fees, and equipment damage
  charges.

* The **Planning** app: Organize equipment delivery, installation, on-site interventions, and
  servicing with its field-service features.

Demo data provides sample products and sales orders. To import it after installation, go to
:menuselection:`Apps --> Industries`, upgrade the Agricultural Equipment Rental package, and select
the demo-data checkbox. Use the sample records to follow the flow and adapt the configuration.

.. _industries/agri_equipment_rental/create-and-manage-equipment-records:

Create and manage equipment records
===================================

In the **Inventory** app, track equipment by serial number and assign maintenance locations for
machines under service. Link runtime data to serial numbers to support maintenance planning. Record
product runtime during receipts, then review it in :menuselection:`Inventory --> Reporting -->
Run-Time Meter`.

In the **Quality** app, define quality control points for return inspections. Use checks appropriate
to each product category or individual product and configure inventory operations to trigger them.

See :doc:`Track equipment by serial number
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/serial_numbers>`
and :doc:`Configure return quality checks
<../../applications/inventory_and_mrp/quality/quality_management/quality_control_points>`.

.. _industries/agri_equipment_rental/manage-rental-orders:

Manage rental orders
====================

Use the inquiry and rental order to follow the customer's request, check availability, and manage
the agreed rental period.

.. _industries/agri_equipment_rental/rental-inquiries:

Rental inquiries
----------------

In the **CRM** app, capture inquiries from website forms, email, or manual entry. Organize the
pipeline into stages, such as :guilabel:`New Lead`, :guilabel:`Quotation Sent`, and **Won/Lost**.
Record notes, schedule follow-up activities, and keep correspondence in chatter.

Convert a qualified opportunity into a rental offer. An email alias on the pipeline can create leads
directly from incoming email.

See :doc:`Record rental inquiries by email or manually
<../../applications/sales/crm/acquire_leads/email_manual>`.

.. _industries/agri_equipment_rental/rental-contracts:

Rental contracts
----------------

1. Create a rental order from the CRM opportunity or directly in the **Rental** app.
2. Check equipment availability and serial tracking for the required period.
3. Use quotation templates for recurring contract arrangements.
4. Manage rental extensions and returns from the order.

The **Rental** app provides visibility over reservations, contract duration, availability, and
billing cycles.

See :doc:`Create and manage rental orders
<../../applications/sales/rental/rental_orders/create_rental_order>`.

.. _industries/agri_equipment_rental/manage-equipment-returns:

Manage equipment returns
========================

1. Process the return in the **Inventory** app using the two-step flow: receive the equipment, then
   complete its quality check.
2. Record runtime information on receipt and log the inspection results.
3. Mark the equipment as available only after it passes inspection. Use a maintenance location for
   equipment that needs servicing.

.. _industries/agri_equipment_rental/invoice-rental-contracts:

Invoice rental contracts
========================

Generate invoices from rental orders. Enable recurring billing for long-term rentals, track
payments, and use automatic reminders for follow-up.

To create one invoice for all of a customer's ongoing rental contracts, open the contact form and
click :guilabel:`Consolidated Down Payment`.

.. warning::
   Rental order dates cannot be changed after an invoice is generated through
   :guilabel:`Consolidated Down Payment`. Avoid deleting these invoices, because deletion can
   disrupt later invoice generation.

See :ref:`rental order invoicing <accounting/invoice/invoice-from-sales>` for the standard billing
workflow.

.. tip::
   **Tips for success**

   * Keep serial-number and runtime information with each machine.
   * Complete return inspections before marking equipment as available.
   * Review rental dates before using the consolidated down-payment invoice.

.. _industries/agri_equipment_rental/go-further:
.. _industries/agri_equipment_rental/additional-apps:

Additional apps
===============

Support equipment rentals with online bookings, employee management, delivery vehicles, and
financial reporting:

* Use the **Accounting** app for financial management and reporting.
* Use the **Website** app and the **eCommerce** app to publish the rental catalog and accept online
  bookings.
* Use the **Employees** app for employee records and contracts, and the **Time Off** app for leave
  requests.
* Use the **Fleet** app to track vehicles used for deliveries and pickups.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
