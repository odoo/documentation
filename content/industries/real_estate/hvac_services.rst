:industry_module: hvac_services
:knowledge_xmlid: hvac_services.welcome_article

.. _industries/hvac_services:

=============
HVAC services
=============

The **HVAC Services** industry package helps HVAC installation and service businesses manage
installation quotations, maintenance agreements, technician visits, device histories, parts, and
billing in Odoo. It follows equipment from installation through maintenance and repairs, using
serial numbers and service records.

Use the package to quote installations, organize maintenance contracts, and plan service visits.
Device history, product documents, and refrigerant records give technicians the information they
need while purchases and invoices stay connected to the work.

.. _industries/hvac_services/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Sales** app: Quote installations, maintenance, and repair services.
* The **Field Service** app: Schedule visits, complete worksheets, and follow device-related tasks.
* The **Timesheets** app: Record technician time on service tasks.
* The **Inventory** app and the **Purchase** app: Replenish devices and supplies and record
  serialized receipts.
* The **Invoicing** app: Bill installations and chargeable service work.
* The **Contacts** app: Find customer devices and their delivery and service history.
* The **Documents** app: Store and share installation manuals and product brochures.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/hvac_services/prepare-installation-and-maintenance-orders:

Prepare installation and maintenance orders
===========================================

:doc:`Prepare installation quotation templates
<../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/hvac_services/installation-quotations:

Installation quotations
-----------------------

In the **Sales** app, create a quotation and select or create the customer. Choose an installation
quotation template, add the required devices and services, and send it for online signature. Confirm
the agreed order and create its invoice according to the products' invoicing policies.

Create templates for the installation types the business handles regularly.

.. _industries/hvac_services/maintenance-agreements:

Maintenance agreements
----------------------

Create a quotation with :guilabel:`Maintenance` template. Select the customer and add the serial
numbers of the devices covered by the agreement. Send and confirm the order to start the configured
maintenance workflow.

.. _industries/hvac_services/schedule-service-visits:

Schedule service visits
=======================

Open :menuselection:`Field Service --> All Tasks --> To Schedule Tasks`. Set each task's
:guilabel:`Planned Date` and :guilabel:`Assignee`.

The demonstration maintenance tasks recur yearly. Completing a task creates the next occurrence
according to that recurrence, ready for scheduling.

Use :guilabel:`Planning by User` to review upcoming assignments. The map under :guilabel:`My Tasks`
provides a location-based view of interventions, with today's tasks selected by default.

.. _industries/hvac_services/complete-on-site-work:

Complete on-site work
=====================

1. Open the day's task in the **Field Service** app and start the timer.
2. Complete the worksheet as the work progresses.
3. Add any other serviced devices on :guilabel:`Lots/Serial Numbers` so the task is linked to their
   history.
4. Use the :guilabel:`Products` smart button to record parts and supplies consumed during the visit.
5. For an installation, open the linked customer delivery and validate it after the device is
   delivered.
6. Mark the task done. The timer stops and records a timesheet entry. Time can also be entered
   manually on the :guilabel:`Timesheets` tab.

.. note::
   When :guilabel:`Under Warranty` is selected on the task, the package does not charge the
   recorded time
   or consumed products to the customer.

Technicians can use the Odoo Progressive Web App to access their tasks on a mobile device at the
customer's site.

:doc:`Install the Odoo Progressive Web App <../../administration/mobile>`

:doc:`Field Service <../../applications/services/planning/field_service>`

.. _industries/hvac_services/bill-repair-work:

Bill repair work
================

Open the repair's sales order from the task's smart button. Review the chargeable timesheets and
consumed products, then create the invoice according to their invoicing policies. Review and confirm
the invoice, send it to the customer, and register payment when received.

.. _industries/hvac_services/replenish-devices-and-supplies:

Replenish devices and supplies
==============================

.. _industries/hvac_services/reordering-rules:

Reordering rules
----------------

Open :menuselection:`Inventory --> Operations --> Replenishment` to review product shortages.
Configure product vendors on the :guilabel:`Purchase` tab and set the minimum, maximum, and trigger
for each reordering rule.

Use :guilabel:`Order` for a manual rule when more air-conditioning units or other tracked goods are
needed. An automatic rule generates supplier requests through scheduled replenishment. Review the
quantity, vendor, and date before confirming the purchase.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/hvac_services/supplier-orders:

Supplier orders
---------------

Open the **Purchase** app to review the generated requests. The demonstration has two supplier
requests: one from automatic replenishment and one from manual ordering, for different suppliers.

On the *Third Company* request, add *Com Koil Cleaner* when more cleaning supplies are needed, then
confirm the order. Confirm the *Fourth Company* request for the serialized devices as well.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/hvac_services/receiving-goods:

Receiving goods
---------------

Open :menuselection:`Inventory --> Overview --> Receipts` and select the incoming order. Record the
quantities received and validate the receipt.

For the Fourth Company devices, open :guilabel:`Details` on each line and enter the serial numbers
before validation. The **Barcode** app can support product and serial-number scanning during
receiving.

.. _industries/hvac_services/find-a-customer-s-device-history:

Find a customer's device history
================================

In the **Contacts** app, open the customer and click :guilabel:`Lots/Serial Numbers`. The
demonstration includes *Jessica Martinez*. Use the search bar when a customer has many devices.

Review the first delivery date alongside the warranty terms and the maintenance indicator. Open a
device's serial record to follow its linked information:

* :guilabel:`Transfers`: Device deliveries and movements.
* :guilabel:`Sales`: The device's sales order.
* :guilabel:`Maintenance`: Maintenance-subscription orders for the device.
* :guilabel:`Field Services`: Related installation, maintenance, and repair tasks.

.. _industries/hvac_services/add-an-existing-customer-device:

Add an existing customer device
===============================

The package can record equipment installed by another provider so later service work uses the same
device-history workflow.

Open the customer in the **Contacts** app, such as the demonstration *Second Company*. In the gear
menu, select :guilabel:`New Device`. Choose the product and enter the customer-provided serial
number and delivery date.

If required details are missing, record them as pending and create an activity to obtain them. Where
the form requires a temporary value, identify it as provisional and replace it when the details are
confirmed. Use confirmed device information when reviewing warranty coverage.

The recorded device can then be linked to a maintenance agreement or repair task.

.. _industries/hvac_services/share-product-documents:

Share product documents
=======================

Open the product from the **Sales** app or the **Inventory** app and use its documents smart button.
Click :guilabel:`New` or :guilabel:`Upload` to add installation manuals, brochures, or other product
files. Add document tags and configure which files are attached to quotations from the document
list.

Product documents are linked to files stored in the **Documents** app. To access one during a visit,
open the product catalog from the field-service task, click the document shortcut on the product
tile, and click :guilabel:`Preview`. Use :guilabel:`Share` and select the customer when sending a
document.

:doc:`Documents <../../applications/productivity/documents>`

.. _industries/hvac_services/record-refrigerant-consumption:

Record refrigerant consumption
==============================

Assign the :guilabel:`Refrigerant` category to the relevant products and enable :guilabel:`Is
Refrigerant`. Only products with that setting are available in the worksheet's refrigerant
selection.

Technicians record the refrigerant added and removed on the field-service worksheet. Open
:menuselection:`Field Service --> Reporting --> Refrigerant Consumption` to review those quantities
by date and product. The report uses the worksheet entries recorded during interventions.

.. _industries/hvac_services/go-further:
.. _industries/hvac_services/additional-apps:

Additional apps
===============

Warehouse scanning, new service inquiries, and financial follow-up can be connected to the
installation and maintenance work:

* Use the **Barcode** app to scan devices, parts, and serial numbers during warehouse operations.
* Use the **Website** app and the **CRM** app to present installation and maintenance services and
  follow inquiries.
* Use the **Accounting** app to manage customer payments, supplier bills, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
