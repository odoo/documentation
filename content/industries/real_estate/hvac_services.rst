:industry_module: hvac_services
:knowledge_xmlid: hvac_services.welcome_article

.. _industries/hvac_services:

=============
HVAC services
=============

The **HVAC Services** industry package helps HVAC installation and service businesses manage
installation quotations, maintenance agreements, technician shifts, device histories, parts,
refrigerant compliance, and billing in Odoo. It follows equipment from installation through
maintenance and repairs, using serial numbers and service records.

Use the package to quote installations, organize maintenance contracts, and plan service visits.
Device history, product documents, and hazardous product records give technicians the information
they need while purchases and invoices stay connected to the work.

.. _industries/hvac_services/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

- The **Sales** app: Quote installations, maintenance agreements, and repair services.
- The **Planning** app: Schedule visits, manage technician shifts, complete worksheets, and follow
  device-related interventions.
- The **Timesheets** app: Record technician time on service shifts.
- The **Inventory** app and the **Purchase** app: Replenish devices and supplies, manage hazardous
  product categories, and record serialized receipts.
- The **Invoicing** app: Bill installations and chargeable service work.
- The **Contacts** app: Find customer devices and their delivery, maintenance, and shift history.
- The **Documents** app: Store and share installation manuals and product brochures.
- The **Dashboards** app: Monitor hazardous product transactions and compliance metrics.

.. note::
   The Odoo mobile app and Progressive Web App (PWA) provide access to the database directly from
   a phone on customer sites.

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

Create a quotation with the :guilabel:`Maintenance` template. Select the customer and add the
serial numbers of the devices covered by the agreement. Send and confirm the order to start the
configured maintenance workflow.

.. _industries/hvac_services/schedule-service-visits:

Planning and executing services
===============================

The **Planning** app is the central workspace to schedule, dispatch, and follow up on work
performed at customer sites.

.. _industries/hvac_services/planning-interventions:

Planning interventions
----------------------

- Open the **Planning** app and expand the right-hand side drawer to view all unscheduled shifts
  to be planned.
- Drag and drop shifts onto the schedule to plan and assign them to technicians.
- Switch to the **Planning by User** view to review assigned tasks across upcoming weeks and balance
  technician workloads.
- Open the map view of interventions for a visual overview of customer site locations alongside
  employee schedules.

.. note::
   You can configure a recurrence on a shift (such as *every year*). Once the shift is marked as
   done, a new shift is automatically generated for the following year, ready to be assigned.

.. _industries/hvac_services/executing-interventions:

Executing interventions
-----------------------

When technicians (such as *Mike* and *Tom* in the demonstration database) arrive on-site, they
manage their entire workflow directly from their scheduled shifts in the **Planning** app:

- Open the shift of the day and click :guilabel:`Start` to launch the live time counter.
- Fill in the intervention worksheet while performing the installation, maintenance, or repair work.
- If servicing additional serialized units on-site, add them under the :guilabel:`Equipment` tab so
  the shift is automatically recorded in those devices' service histories as well.
- Log consumed spare parts and supplies using the dedicated products button on the shift.
- Validate the delivery of new devices to the customer using the delivery smart button at the top
  of the shift screen.
- When the work is finished, mark the shift as completed to stop the time counter and automatically
  generate a timesheet entry.

.. note::
   If the :guilabel:`Under Warranty` checkbox is enabled on the shift, neither the logged time
   spent nor the consumed products are billed to the customer.

.. tip::
   Make sure technicians install the Odoo Progressive Web App (PWA) on their mobile devices to
   start timers, complete worksheets, and validate deliveries directly from the customer's site.

:doc:`Install the Odoo Progressive Web App <../../administration/mobile>`

:doc:`Planning <../../applications/services/planning>`

.. _industries/hvac_services/bill-repair-work:

Bill repair interventions
=========================

Once a chargeable repair shift is completed, time spent and consumed parts can be invoiced to the
customer:

- Open the repair's sales order directly from the smart button at the top of the shift.
- Click :guilabel:`Create Invoice` to bill the reported timesheet entries and consumed products
  according to their invoicing policies.
- Review the draft invoice details, confirm it, send it to the customer, and register payment when
  received.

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

Open the **Purchase** app to review the generated requests. The demonstration database includes two
supplier requests: one from automatic replenishment and one from manual ordering, for different
suppliers.

On the *Third Company* request, add *Com Koil Cleaner* when more cleaning supplies are needed, then
confirm the order. Confirm the *Fourth Company* request for the serialized devices as well.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/hvac_services/receiving-goods:

Receiving goods
---------------

Open :menuselection:`Inventory --> Overview --> Receipts` and select the incoming order. Record the
quantities received and validate the receipt.

For the *Fourth Company* devices, open :guilabel:`Details` on each line and enter the serial
numbers before validation. The **Barcode** app can support product and serial-number scanning during
receiving.

.. _industries/hvac_services/find-a-customer-s-device-history:

Find a customer's device history
================================

Locating equipment installed at a customer site and reviewing its full operational history is
essential during service calls. Device records remain synchronized between the **Contacts** app and
the **Planning** app.

When a customer calls to report an incident on a unit:

- Open the **Contacts** app and select the customer (such as *Jessica Martinez* in the demonstration
  database).
- Click the :guilabel:`Lots/Serial Numbers` smart button at the top of the contact form.

.. tip::
   Residential customers typically own only a few units, making them easy to spot immediately. For
   commercial accounts with large fleets of equipment, use the search bar at the top of the list to
   filter by serial number or model.

Review the key status indicators on the device record:

- **First delivery date:** Verify when the equipment was delivered to determine whether it is still
  covered under warranty.
- **Maintenance indicator:** Check at a glance whether the unit is covered by an active maintenance
  agreement.

Open a specific serial number record to access its complete lifecycle history via its smart buttons:

- :guilabel:`Transfers`: View all device deliveries and stock movements.
- :guilabel:`Sales`: Access the original sales order for the equipment.
- :guilabel:`Maintenance`: Review active and past maintenance subscription orders.
- :guilabel:`Shifts`: View every installation, preventive maintenance, and repair intervention
  linked to the device.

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

The recorded device can then be linked to a maintenance agreement or repair shift.

.. _industries/hvac_services/share-product-documents:

Share product documents
=======================

Open the product from the **Sales** app or the **Inventory** app and use its documents smart button.
Click :guilabel:`New` or :guilabel:`Upload` to add installation manuals, brochures, or other product
files. Add document tags and configure which files are attached to quotations from the document
list.

Product documents are linked to files stored in the **Documents** app. To access one during a visit,
open the product catalog from the shift, click the document shortcut on the product tile, and click
:guilabel:`Preview`. Use :guilabel:`Share` and select the customer when sending a document.

:doc:`Documents <../../applications/productivity/documents>`

.. _industries/hvac_services/record-refrigerant-consumption:

Monitoring refrigerant transactions
===================================

Hazardous products such as refrigerants are subject to strict environmental regulations. Dedicated
tracking capabilities streamline compliance from field entry to regulatory reporting:

- On a refrigerant product form, select the appropriate hazardous product category and reporting
  unit (such as mass in kg).
- During an intervention, capture refrigerant movements in the dedicated hazardous products tab on
  the shift by selecting the product, quantity, associated serialized device, and recovery/disposal
  recipient if applicable.
- Analyze transaction logs and compliance totals from **Planning** reports or directly inside the
  **Dashboards** app under the *Hazardous Products* dashboard.

.. tip::
   Configure hazardous product categories and authorized recipients directly from the
   **Inventory** app configuration menus.

.. _industries/hvac_services/go-further:
.. _industries/hvac_services/additional-apps:

Additional apps
===============

Warehouse scanning, new service inquiries, and financial follow-up can be connected to the
installation and maintenance work:

- Use the **Barcode** app to scan devices, parts, and serial numbers during warehouse operations.
- Use the **Website** app and the **CRM** app to present installation and maintenance services and
  follow inquiries.
- Use the **Accounting** app to manage customer payments, supplier bills, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
