:industry_module: textile_manufacturing
:knowledge_xmlid: textile_manufacturing.welcome_article

.. _industries/textile_manufacturing:

=====================
Textile manufacturing
=====================

The **Textile Manufacturing** industry package helps textile manufacturers manage customer designs,
quotations, patterns, material purchases, production, and deliveries in Odoo. It supports standard
collections, customized products, and pieces designed for an individual customer.

Use the package to prepare quotations and patterns, purchase materials, and plan production. Shop
Floor and inventory records keep the work, quantities, and tracked batches connected as products
move through the workshop and out to customers.

.. _industries/textile_manufacturing/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app and the **Sales** app: Follow customer requirements and prepare collection or
  custom-order quotations.
* The **Project** app: Organize pre-sale design, pattern preparation, and approval tasks.
* The **Manufacturing** app: Define bills of materials, work centers, and production orders.
* The **Shop Floor** app: Record operation time, instructions, and production results.
* The **Inventory** app: Follow materials, finished products, transfers, and subcontractor stock.
* The **Purchase** app: Order raw materials and subcontracted products.
* The **Barcode** app: Scan products, locations, packages, and inventory operations.
* The **Invoicing** app: Invoice eligible order quantities and agreed down payments.
* The **Website** app: Present products and collect customer inquiries.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/textile_manufacturing/choose-the-production-model:

Choose the production model
===========================

.. _industries/textile_manufacturing/make-to-stock:

Make to stock
-------------

Use a standard bill of materials and repeatable process to produce goods for stock. Customer orders
can then use the finished quantities already available.

.. image:: textile_manufacturing/make-to-stock-production.jpg
   :alt: Make-to-stock production model for standard textile products.

.. _industries/textile_manufacturing/make-to-order:

Make to order
-------------

Use a standard bill of materials with the customization needed for the customer's order. The process
can remain common until a final step, such as printing a logo or adding embroidery.

.. image:: textile_manufacturing/make-to-order-production.jpg
   :alt: Make-to-order production model with customer customization.

.. _industries/textile_manufacturing/engineer-to-order:

Engineer to order
-----------------

Use a customer-specific design and bill of materials. Complete the design and pattern approval
before beginning the final production order.

.. image:: textile_manufacturing/engineer-to-order-production.jpg
   :alt: Engineer-to-order model with design approval before production.

.. _industries/textile_manufacturing/prepare-products-and-warehouse-operations:

Prepare products and warehouse operations
=========================================

.. _industries/textile_manufacturing/product-catalog:

Product catalog
---------------

Create the finished goods, semi-finished products, and raw materials in the **Inventory** app. Set
their units, costs, categories, and the information required by the business.

Configure the appropriate :guilabel:`Buy` or :guilabel:`Manufacture` route and vendor information.
Use :guilabel:`Replenish on Order (MTO)` with the relevant supply route when demand should trigger
procurement. For the manually prepared custom-order workflow below, review whether demand has
already created a manufacturing order before creating another one.

Set lot or serial tracking for products that need batch or item history. For sizes or colors,
configure the product attributes and variant creation before adding the catalog values.

:doc:`Product variants <../../applications/sales/sales/products_prices/products/variants>`

.. _industries/textile_manufacturing/storage-and-replenishment:

Storage and replenishment
-------------------------

Create locations for the warehouse's storage areas. The package already includes the production
location. Set vendor and manufacturing lead times, then prepare the relevant reordering rules.

The demonstration rules use a :guilabel:`Manual` trigger: proposed replenishment appears in the
replenishment dashboard for review. Use :guilabel:`Auto` when the configured rule should generate
the supply order without that approval step.

Select warehouse steps that match how materials and finished goods move:

* One-step manufacturing uses components from stock directly.
* Two-step manufacturing adds component picking before production, useful when transferring packages
  such as a full thread bobbin to the workshop.
* Three-step manufacturing also adds a transfer of the finished goods into storage.

Configure one-, two-, or three-step receipt and delivery routes where those separate warehouse
operations are needed. Use package types for package records, connected printers for labels, and
shipping connectors for the supported carriers used by the business.

Use :guilabel:`Dropship` for products sent directly from a vendor to the configured destination.
Prepare the relevant vendor and route settings before using that workflow.

:doc:`Configure warehouse storage locations
<../../applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/use_locations>`

:doc:`Printer <../../applications/general/iot/devices/printer>`

.. _industries/textile_manufacturing/define-bills-of-materials-and-operations:

Define bills of materials and operations
========================================

.. _industries/textile_manufacturing/in-house-production:

In-house production
-------------------

Enable work orders in the Manufacturing settings when production uses operations. Configure work
centers with their capacity and scheduling information.

Create the production bill of materials:

1. Select the finished product and the quantity represented by the bill of materials.
2. Add the required components and their quantities.
3. Set :guilabel:`Manufacturing Lead Time` and :guilabel:`Days to Prepare Manufacturing` to reflect
   production and component preparation.
4. Add the operations, assign their work centers, and set the required duration and instructions.

A bill of materials defined for one unit can be reused for larger quantities. Use the package's
:guilabel:`Batch Size` setting on :guilabel:`Miscellaneous` when a fixed production batch size is
required. Add by-products when production leftovers should be recorded as stock.

:doc:`Configure bills of materials and operations
<../../applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration>`

.. _industries/textile_manufacturing/variants-and-alternative-methods:

Variants and alternative methods
--------------------------------

A shared bill of materials can use components for selected product variants. For a T-shirt with blue
and yellow variants, assign **Blue Cotton** to blue and **Yellow Cotton** to yellow. Leave the
variant restriction empty on **Clothing Label** so it applies to both.

The manufacturing order for a yellow T-shirt then uses the yellow cotton and common label. Plan the
product and variant structure before combining products, since changes affect the associated
production and purchasing configuration.

Several bills of materials can describe alternative methods for the same finished product. For a
printed T-shirt, one can include full fabrication from fabric and thread, while another uses an
existing plain T-shirt and only adds the printing work.

.. _industries/textile_manufacturing/subcontracted-production:

Subcontracted production
------------------------

Create a bill of materials for the finished product received from the subcontractor and select
:guilabel:`Subcontracting`. Add the components supplied by the business. If the subcontractor dyes
raw cotton and provides the other materials, list the raw cotton supplied for that work.

Add the subcontractor and agreed price to the finished product's vendor information. Configure the
component-supply routes needed to resupply the subcontractor or send components directly.

:doc:`Subcontracting <../../applications/inventory_and_mrp/manufacturing/subcontracting>`

.. _industries/textile_manufacturing/prepare-quotations-and-design-approval:

Prepare quotations and design approval
======================================

.. _industries/textile_manufacturing/standard-or-customized-orders:

Standard or customized orders
-----------------------------

Configure the website contact form to create CRM inquiries. Open the request, discuss the required
products and customization in the chatter, and prepare the quotation in the **Sales** app.

For make-to-stock or make-to-order products, quote the relevant catalog item and agreed quantity.
Confirm the accepted order to create its delivery. The supply routes and replenishment settings
determine how the stock or production need is handled.

:doc:`Record incoming customer requests <../../applications/sales/crm/acquire_leads/email_manual>`

:doc:`Create and send textile quotations
<../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/textile_manufacturing/engineer-to-order-design-work:

Engineer-to-order design work
-----------------------------

From the CRM opportunity's gear menu, use the package's project-creation action and choose the
design template. Organize design validation, pattern preparation, and pattern delivery as tasks.
Reuse project templates for similar requests.

Set the design service's billing terms: a fixed fee, recorded time, or work included in the final
order according to the agreement. Record the billable quantities or time on the related order.

Create a manufacturing order for the pattern. In this package's custom-pattern workflow, begin
without a selected bill of materials and define the actual materials and operations for the piece.
Put the logo, measurements, and technical instructions directly on the operations, or link a
**Knowledge** app article containing those details.

If the pattern has a sales order, use its generated delivery. Otherwise, create the required
customer transfer directly. Purchase any materials needed for the pattern through the **Purchase**
app.

After client approval, prepare the final product quotation from the project and confirm the accepted
order. For custom pieces sharing a generic product record, use the appropriate lot identifier and
allocated production order to distinguish each customer's production.

:doc:`Prepare design-project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/textile_manufacturing/create-and-allocate-manufacturing-orders:

Create and allocate manufacturing orders
========================================

.. _industries/textile_manufacturing/custom-and-order-based-production:

Custom and order-based production
---------------------------------

The package's manual workflow allows the bill of materials to be selected or adapted after the sales
order is confirmed.

For an engineer-to-order piece, open the production pattern from the project and click
:guilabel:`Generate BOM`. This action is available when no bill of materials is selected on that
pattern's manufacturing order. Create the final manufacturing order using the generated bill.

For a make-to-order item using the manual workflow, create the manufacturing order and select the
desired bill of materials. Then complete the common preparation:

1. Set the production quantity and any order-specific components or operations.
2. Link the customization Knowledge article in the :guilabel:`Miscellaneous` notes when used.
3. Click :guilabel:`Allocation` and select the sales order or delivery being fulfilled.
4. Set the scheduled date before confirming. Component supply uses that date for preparation.
5. Confirm the order and follow its component needs through the configured supply routes.

Automatic reordering rules generate the corresponding supply orders. Manual rules show the proposed
replenishment for review in the replenishment dashboard.

.. _industries/textile_manufacturing/production-for-stock:

Production for stock
--------------------

Use a manufacturing reordering rule for the required minimum and maximum stock quantities. An
:guilabel:`Auto` rule generates the configured manufacturing need; a :guilabel:`Manual` rule
requires review and ordering from the replenishment view. A manufacturing order can also be created
directly for a planned stock batch.

.. _industries/textile_manufacturing/plan-production-capacity:

Plan production capacity
========================

The manufacturing order's scheduled date is the requested timing. Use :guilabel:`Plan` in
Manufacturing to schedule the work orders according to the configured work-center capacity and
availability. Follow the result in the work-center planning view.

Moving a single operation changes that work order's timing; it does not reschedule every other
operation. To change priorities across the plan, unplan the affected orders, set their priorities,
and plan them again in the intended order.

Assign the relevant employees to operations so their work appears in the plan and Shop Floor.

.. _industries/textile_manufacturing/execute-production-in-shop-floor:

Execute production in Shop Floor
================================

Open the **Shop Floor** app, select the work centers, and select the employee recording the work. A
shared workshop device can be used by several employees, with each person recording their own
operations.

Open an available work order, start it, follow the instructions, and record the required quantities
and check results. Complete the operation when the work is finished. Follow any remaining component
or production work before completing the manufacturing order.

For barcode navigation in Shop Floor, see :ref:`Shop Floor work centers
<manufacturing/shop_floor/work-centers>`.

:doc:`Shopfloor <../../applications/inventory_and_mrp/manufacturing/shop_floor/shop_floor_overview>`

.. _industries/textile_manufacturing/convert-product-grades:

Convert product grades
======================

.. _industries/textile_manufacturing/enable-and-select-eligible-stock:

Enable and select eligible stock
--------------------------------

Enable :guilabel:`Product Conversion` under the :guilabel:`Operations` section in the **Inventory**
app settings when the business uses the package's conversion feature. Review the optional feature's
hosting and subscription requirements with the `Odoo plans information
<https://www.odoo.com/pricing>`__ before enabling additional custom functionality.

Use :guilabel:`Convert` on an eligible transfer from the backend or Barcode interface.

.. image:: textile_manufacturing/inventory-transfer-conversion.jpg
   :alt: Product conversion action on an inventory transfer.

.. image:: textile_manufacturing/barcode-transfer-conversion.jpg
   :alt: Product conversion action in the Barcode workflow.

The transfer must use products with :guilabel:`Track Inventory` enabled and must be outside
:guilabel:`Draft` or :guilabel:`Done`. Receipt and dropship operations do not use this transfer
conversion: the source stock must already be available in the selected location.

.. _industries/textile_manufacturing/set-the-conversion-details:

Set the conversion details
--------------------------

Open the conversion dialog and review the source product and :guilabel:`Pick From` stock record,
including its location, lot, or serial number. Enter a quantity within the stock available on that
selected record.

.. image:: textile_manufacturing/conversion-dialog-with-source-stock-f200837168.png
   :alt: Conversion dialog with source stock and destination product.

Select :guilabel:`Convert Into` for the new product. With :guilabel:`Keep Lot/SN`, the new product
uses the existing identifier; otherwise, assign the new lot or serial number required by the
destination product.

.. image:: textile_manufacturing/lot-and-serial-identifier-options-f30c5305ad.png
   :alt: Lot and serial identifier options for product conversion.

Destination choices follow the tracking configuration. A lot-tracked conversion with a lot
identifier needs a compatible lot-tracked destination. Without a tracking identifier, the eligible
destination is an untracked product. Choose the destination location when the dialog provides
several internal locations.

Confirm the conversion. The package records a manufacturing conversion from the selected source
location and posts its details to the transfer and manufacturing-order chatter. Follow the new
product's previous form through the resulting production and traceability records.

.. image:: textile_manufacturing/conversion-recorded-in-the-transfer-9cc07b455e.png
   :alt: Conversion recorded in the transfer chatter.

.. image:: textile_manufacturing/manufacturing-record-created-for-545483d162.png
   :alt: Manufacturing record created for the conversion.

.. _industries/textile_manufacturing/inventory-counts-and-variant-restrictions:

Inventory counts and variant restrictions
-----------------------------------------

The conversion action is also available from the selected stock line during a physical inventory
adjustment.

.. image:: textile_manufacturing/conversion-action-on-a-physical-bac345827a.png
   :alt: Conversion action on a physical inventory line.

Mark the relevant product attribute as :guilabel:`Convert Attribute` to restrict destination
variants to the configured attribute group.

.. image:: textile_manufacturing/attribute-configuration-used-to-1e8ad8d227.png
   :alt: Attribute configuration used to restrict product conversion.

.. image:: textile_manufacturing/product-variants-in-the-configured-6f0e402348.png
   :alt: Product variants in the configured conversion attribute group.

Use those restrictions to limit the eligible grade changes rather than leaving every product
available as a conversion destination.

.. image:: textile_manufacturing/eligible-destination-variants-for-a-60a20295db.png
   :alt: Eligible destination variants for a product conversion.

For the demonstration, open delivery **WH/OUT/00002** for the red **Polo with Quality Level**. The
example reclassifies 20 of its 40 units after damage in storage:

1. Click :guilabel:`Convert` and select the affected source stock.
2. Enter 20 units and choose the appropriate destination quality grade.
3. Review the conversion details and validate the conversion.
4. Follow the recorded change in the transfer and manufacturing-order chatter.

.. _industries/textile_manufacturing/purchase-replenish-and-deliver-stock:

Purchase, replenish, and deliver stock
======================================

Open :menuselection:`Inventory --> Operations --> Replenishment` to review current and future needs.
Adjust the horizon to include the relevant upcoming demand. The configured routes determine whether
a need creates a purchase request, subcontracting request, or manufacturing order.

Review purchasing records in the **Purchase** app. Compare supplier offers, group compatible
requests, and confirm the agreed order. A subcontracted finished product creates its receipt; the
supply of components follows the configured subcontracting routes.

On a receipt, delivery, or internal transfer, record the quantities, lot or serial numbers, and
destination location. Pack goods when a package record and label are needed. Validate the transfer
when the recorded quantities reflect the completed movement.

For a partial transfer, create a backorder when prompted if the remaining quantity is still expected
to move.

:doc:`Replenishment
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/report>`

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/textile_manufacturing/use-barcode-inventory-operations:

Use barcode inventory operations
================================

Configure the operation types and their allowed scanning steps for receipts, picking, internal
transfers, and counts. In the **Barcode** app, scan products, locations, packages, and tracking
numbers as required by that operation.

Use printed barcode commands for the supported actions. A dedicated app view on a device can focus
staff on the scanning workflow; access to records still follows the user's permissions.

:doc:`Configure barcode operations and commands
<../../applications/inventory_and_mrp/barcode/setup/operation_types>`

.. _industries/textile_manufacturing/invoice-orders-and-present-products-online:

Invoice orders and present products online
==========================================

Set the order's payment terms and product invoicing policies. Create the eligible invoice from the
sales order, or an agreed fixed or percentage down payment. Review, confirm, and send it through the
**Invoicing** app. Deduct earlier down payments when preparing the final balance.

Use the **Website** app for the product range, order policies, and contact form. Keep the inquiry
form aligned with the design and quotation information the team needs.

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

:doc:`Collect design requests through website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

.. _industries/textile_manufacturing/go-further:
.. _industries/textile_manufacturing/additional-apps:

Additional apps
===============

Production checks, design changes, equipment servicing, and shared files can support the workshop
alongside manufacturing and delivery:

* Use the **Quality** app to configure checks on production and supply operations.
* Use the **PLM** app to review and approve changes to bills of materials.
* Use the **Maintenance** app to plan upkeep of work centers and production equipment.
* Use the **Documents** app to organize technical, customer, and supplier files.
* Use the **Sign** app to request signatures on customer or supplier agreements.
* Use the **eCommerce** app to sell the published textile products online.
* Use the **Accounting** app to follow customer balances, vendor payments, bank transactions, and
  financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Accounting <../../applications/finance/accounting>`

:doc:`Quality <../../applications/inventory_and_mrp/quality>`

:doc:`PLM <../../applications/inventory_and_mrp/plm>`

:doc:`Maintenance <../../applications/inventory_and_mrp/maintenance>`

:doc:`Documents <../../applications/productivity/documents>`

:doc:`Sign <../../applications/productivity/sign>`

:doc:`E-commerce <../../applications/websites/ecommerce>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
