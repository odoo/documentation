:industry_module: 3pl_logistic_company
:knowledge_xmlid: 3pl_logistic_company.welcome_article

.. _industries/3pl_logistic_company:

=====================
Third-party logistics
=====================

The **Logistics Company** industry package helps third-party logistics providers manage
customer-owned stock, warehouse operations, and service billing in Odoo. It covers receiving,
storing, and shipping goods, pallet handling, transport services, and long-term warehouse-space
agreements.

Warehouse teams can track products and packages, work with barcode scanners, and complete the
quality checks required by each customer. Customers can consult their stock through the portal,
while the office team follows service orders, storage commitments, and invoicing in the same system.

With customer information, warehouse operations, and billing connected, the package keeps both the
movement of goods and the services behind them in view.

.. _industries/3pl_logistic_company/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **CRM** app: Record prospects, service requirements, and customer correspondence before
  preparing an offer.

* The **Sales** app: Create quotations and sales orders for storage, transport, and handling
  services.

* The **Contacts** app: Maintain customer records, delivery addresses, and handling instructions.

* The **Inventory** app: Track customer-owned products, lots, packages, locations, receipts, and
  deliveries.

* The **Barcode** app: Process warehouse operations by scanning products, packages, locations, and
  commands.

* The **Quality** app: Define customer quality requirements and complete checks during stock
  operations.

* The **Manufacturing** app: Define kits when several products need to be picked and shipped
  together.

* The **Subscriptions** app: Manage recurring agreements for fixed warehouse space and follow
  reserved capacity.

* The **Invoicing** app: Bill storage and handling services using quantities reviewed in the
  logistics reports.

* The **Website** app: Present services, collect inquiries, and provide portal access to customer
  stock information.

* The **Documents** app: Organize contracts, delivery notes, and other logistics documents.

.. _industries/3pl_logistic_company/create-and-manage-customers-and-products:

Create and manage customers and products
========================================

In the **Contacts** app, create each customer and the required delivery addresses. Record handling
instructions in :guilabel:`Contact Notes`.

In the **Inventory** app:

1. Create product categories and select a removal strategy for each. If no strategy is selected, the
   system uses first in, first out (FIFO).
2. Create the customer products and link them to the correct owner. The standard configuration
   tracks these products by lot, without an expiration date.

For products that must be picked together, create a separate kit product in the **Manufacturing**
app, then define its components in :guilabel:`Bill of Materials`.

.. _industries/3pl_logistic_company/grant-access-to-stock-information:

Grant access to stock information
---------------------------------

The customer portal displays :guilabel:`Available Quantity`, which excludes stock reserved for
delivery, and :guilabel:`Reserved Quantity`, which is allocated to a scheduled shipment.

1. Open the customer in the **Contacts** app.
2. Open the gear menu and select :guilabel:`Grant portal access`.
3. In the pop-up window, click :guilabel:`Grant Access`.

The customer receives an email with instructions to create a portal account.

.. tip::
   In a database with demo data, sign in as `portal@portal.com <mailto:portal@portal.com>`__ with
   the password ``portal`` to view **Second Company** stock information from the customer's
   perspective.

.. _industries/3pl_logistic_company/set-up-warehouse-operations:

Set up warehouse operations
===========================

In the **Inventory** app, configure the warehouse before processing receipts and deliveries:

1. Update :guilabel:`Warehouse Settings` to choose a one-, two-, or three-step receipt and delivery
   flow.
2. Define package types, such as pallets and boxes.
3. Define :guilabel:`Fee Rates` and link them to storage locations. For example, refrigerated and
   high-bay storage can have different rates. These rates support pallet-based storage billing.
4. Create :guilabel:`Storage Categories` and define their capacity for one or more package types.
   For example, a category named ``5 Std Pal`` can hold five standard pallets.
5. Create stock locations and assign storage categories, barcodes, and removal strategies. Use
   import and export templates to create or update multiple locations.

For example, a customer's August storage can include 150 pallets at EUR 0.30 per day and 55 pallets
at EUR 0.45 per day.

Additional configuration options include putaway rules; batch, wave, and cluster picking; connected
printers for labels; and shipping connectors for external carriers.

See :doc:`Import and export data <../../applications/essentials/export_import_data>`, :doc:`Configure
warehouses
<../../applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/warehouses>`,
and :doc:`Connect a printer <../../applications/general/iot/devices/printer>`.

.. _industries/3pl_logistic_company/configure-barcode-operations:

Configure barcode operations
----------------------------

Use the **Barcode** app to validate stock movements and identify pallet locations. In The
**Inventory** app, adjust the barcode settings for each operation type to define which actions are
permitted during picking and other operations.

The barcode application can be installed separately on warehouse devices without giving access to
the rest of the database. Print barcode commands for actions performed by scanning.

See :doc:`Configure barcode operations and commands
<../../applications/inventory_and_mrp/barcode/setup/operation_types>`.

.. _industries/3pl_logistic_company/configure-quality-checks:

Configure quality checks
------------------------

In the **Quality** app, create or update quality control points for the customer's requirements.
Define how and when each check is performed and which samples it covers. Required checks must be
completed before the transfer can be validated.

Use a failure location to send failed products to a designated area. For more detailed quality
processes, use the quality check spreadsheet.

See :doc:`Configure quality control points
<../../applications/inventory_and_mrp/quality/quality_management/quality_control_points>`.

.. _industries/3pl_logistic_company/manage-service-agreements:

Manage service agreements
=========================

Logistics services can be agreed through a quotation, while fixed-space subscriptions cover
recurring reservations of warehouse capacity.

.. _industries/3pl_logistic_company/service-quotations:

Service quotations
------------------

Create service products in the **Sales** app with the :guilabel:`Service` product type. These
products do not generate inventory moves. Create quotation templates for predefined offers.

1. Open the **CRM** app and create an opportunity.
2. For a new customer, create the contact record from the opportunity.
3. Once the service requirements are agreed, create a quotation from the opportunity.
4. Add the services and adjust their prices and descriptions to match the customer's requirements.
5. Confirm the quotation to create the sales order.

See :doc:`Create quotations from opportunities
<../../applications/sales/crm/acquire_leads/send_quotes>` and :doc:`Configure quotation templates
<../../applications/sales/sales/sales_quotations/quote_template>`.

.. _industries/3pl_logistic_company/warehouse-space-subscriptions:

Warehouse-space subscriptions
-----------------------------

Use the **Subscriptions** app for agreements that reserve a fixed amount of warehouse space, such as
pallet positions for three months. The app handles recurring invoices and provides occupancy and
date reports for storage-capacity planning.

Create the space-rental service products and set their yearly or monthly prices in the
:guilabel:`Recurring Prices` tab.

1. Create a subscription in the **Subscriptions** app and select the customer.
2. Set :guilabel:`Quotation Date` to the subscription start date.
3. Select :guilabel:`Recurring Plan` and set :guilabel:`Until Date` to the end date.
4. Add the services and adjust their prices.
5. Confirm the order.

To review reserved capacity, go to :menuselection:`Subscriptions --> Reporting --> Stock Occupation`
and select :guilabel:`Current Occupation`. Change the filter date to inspect a future commitment.
The report shows occupancy on one date, rather than across a date range.

See :doc:`Subscriptions documentation <../../applications/sales/subscriptions>`.

.. _industries/3pl_logistic_company/manage-stock-movements:

Manage stock movements
======================

The sample configuration uses two steps for both receipts and deliveries. Complete the required
quality checks during each operation.

.. _industries/3pl_logistic_company/receive-goods:

Receive goods
-------------

1. In the **Inventory** app, open :guilabel:`Receipt` and create a receipt.
2. Set the scheduled date and add the products and quantities.
3. Click :guilabel:`Mark as to do`.
4. If lot numbers are available, open :guilabel:`Details` and use :guilabel:`Import Serials/Lots`.
5. Validate the receipt or process it with a barcode scanner. During the operation, place products
   in packages, such as pallets, and nest packages when required.
6. Once the receipt is confirmed, complete the storage operation created to put the products into
   stock.

.. _industries/3pl_logistic_company/deliver-goods:

Deliver goods
-------------

1. In the **Inventory** app, open :guilabel:`Pick` and create a picking. For a one-step warehouse
   flow, select :guilabel:`Delivery` instead.
2. Set the scheduled date and add the products and quantities.
3. Click :guilabel:`Mark as to do`.
4. If lot numbers are available, open :guilabel:`Details` and use :guilabel:`Import Serials/Lots`.
5. Validate the picking or process it with a barcode scanner. Validation creates the delivery
   operation.
6. For packaged products, use the shipping connector to arrange delivery with an external carrier.

See :doc:`Third-party shipping carriers
<../../applications/inventory_and_mrp/inventory/shipping_receiving/setup_configuration/third_party_shipper>`.

.. _industries/3pl_logistic_company/move-stock-internally:

Move stock internally
---------------------

Use an internal transfer to move stock between locations, such as returning products to a quality
check area or moving them after customer approval.

1. Create an internal transfer.
2. Select or scan the source location.
3. Select or scan the products or packages.
4. Select or scan the destination location.
5. Validate the transfer.

.. _industries/3pl_logistic_company/invoice-storage-and-services:

Invoice storage and services
============================

Use the dashboard reports to determine charges for storage, transfers, packages, and quality checks.
Invoice quantities must be updated manually from these reports.

1. Open the **Dashboards** app and select :guilabel:`3PL - Invoicing Section`.
2. Filter by customer and date range. Storage data is updated daily; select a date before today.
3. Review the reports:

   * :guilabel:`Storage Report`: packages stored per day, grouped by fee rate.
   * :guilabel:`Manutention Report`: completed transfers, packages created by type, and delivered
     quantities.
   * :guilabel:`Quality Report`: completed quality checks.

4. For the first invoice, create an invoice from the existing sales order and set :guilabel:`Invoice
   Period` and :guilabel:`Invoice date`. For a subsequent invoice, open the customer's last invoice
   and click :guilabel:`Create Next`. This duplicates the invoice, sets the start date from the
   invoice period, and resets every line quantity to zero.
5. Add a note identifying the invoicing period.
6. Set the quantities from the dashboard reports and validate the invoice.

.. warning::
   Include ``Cat`` in fee-rate names to preserve color coding in :guilabel:`Storage Report`.
   Storage data
   comes from :menuselection:`Inventory --> Reporting --> Stock History` and is recorded every
   night. Users with
   :guilabel:`Inventory Admin` rights can delete, create, and import records in that report.

See the `Dashboard video <https://www.youtube.com/watch?v=hYlqTrgtXQw>`__.

.. _industries/3pl_logistic_company/website:

Website
=======

Use the **Website** app to publish services and internal policies and to adapt the contact form to
the information needed from prospective customers.

See :doc:`Create website pages <../../applications/websites/website/structure/pages>`.

.. tip::
   **Tips for success**

   * Keep product owners, lot tracking, and customer handling instructions up to date.
   * Match warehouse and quality settings to the services agreed with each customer.
   * Review the dashboard quantities for the invoicing period before validating the invoice.

.. _industries/3pl_logistic_company/go-further:
.. _industries/3pl_logistic_company/additional-apps:

Additional apps
===============

Bring warehouse operations together with supplier purchasing, customer agreements, and financial
reporting:

* Use the **Accounting** app for customer reminders, vendor payments, bank synchronization, and
  financial reporting. See :doc:`Accounting documentation <../../applications/finance/accounting>`.
* Use the **Purchase** app for internal product purchasing. See :doc:`Purchase documentation
  <../../applications/inventory_and_mrp/purchase>`.
* Use the **Documents** app to manage internal and external files. See :doc:`Documents documentation
  <../../applications/productivity/documents>`.
* Use the **Sign** app for customer signatures. See :doc:`Sign documentation
  <../../applications/productivity/sign>`.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
