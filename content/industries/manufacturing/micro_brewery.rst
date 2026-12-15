:industry_module: micro_brewery
:knowledge_xmlid: micro_brewery.welcome_article

.. _industries/micro_brewery:

============
Microbrewery
============

The **Microbrewery** industry package helps microbreweries manage recipes, ingredient lots, brewing,
packaging, customer orders, deposits, and invoicing in Odoo. It connects production and deliveries
to bars, shops, and individual customers, alongside brewery visits and counter sales.

The package also supports the visitor side of the brewery. Arrange tours, take payments at the bar
or shop, and sell online while following the packaging, returned deposits, and stock movements that
accompany beer sales.

.. _industries/micro_brewery/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Manufacturing** app: Define recipes, packaging bills of materials, and production orders.
* The **Shop Floor** app: Follow brewing and packaging operations in the workshop.
* The **Purchase** app: Order ingredients, packaging, and other supplies.
* The **Inventory** app: Follow ingredient lots, finished beer, crates, deposits, and excise
  reports.
* The **Sales** app: Prepare bar and retailer quotations, deliveries, and invoices.
* The **Website** app and the **eCommerce** app: Present the brewery and sell beer and merchandise
  online.
* The **Appointments** app: Offer brewery visits and other bookable meetings.
* The **Point of Sale** app: Take bar and shop orders at the brewery.
* The **Invoicing** app: Invoice customer orders and follow payments.
* The **Dashboards** app: Review sales results across the brewery.

.. _industries/micro_brewery/prepare-and-produce-a-batch:

Prepare and produce a batch
===========================

.. _industries/micro_brewery/define-the-recipe:

Define the recipe
-----------------

In the **Manufacturing** app, create a bill of materials for the beer. Select the finished product
and batch quantity. For example, 3,000 bottles of 33 cl represent approximately 9.9 hl of finished
beer.

Add the components, their required quantities, and the operation where each is consumed. The example
uses untracked water and lot-tracked malt, hops, and yeast. Add **Spent Grain** as a by-product when
its quantity should be recorded.

Define the recipe's operations: mashing, lautering, boiling, fermenting, filtering, and bottling.
Assign the appropriate work center to each operation. The demonstration includes a **Grain mill**,
**500L Brewhouse**, **1200L Unitank**, and **Bottler**. Add operator instructions, such as recording
the quantity of spent grain after lautering.

For externally handled bottling or kegging, create a separate packaging bill of materials with the
:guilabel:`Subcontracting` type and configure the subcontractor's supply process.

.. _industries/micro_brewery/purchase-and-receive-ingredients:

Purchase and receive ingredients
--------------------------------

Create a request for quotation in the **Purchase** app with the ingredients and quantities required
for the batch. Review the vendor's terms and confirm the purchase order.

Open its receipt, record the quantities received, and assign lot numbers to the lot-tracked
components. Validate the receipt so those quantities become available for production.

.. _industries/micro_brewery/produce-the-beer:

Produce the beer
----------------

Create a manufacturing order with the recipe's bill of materials and the required batch quantity.
Once the components are available, open the **Shop Floor** app to carry out the configured
operations. Follow their instructions, record the quantities produced and consumed, and complete the
order.

.. _industries/micro_brewery/choose-a-packaging-workflow:

Choose a packaging workflow
===========================

The package includes two approaches to bottles and crates. Select the approach that matches how the
brewery counts stock and prepares deliveries.

.. _industries/micro_brewery/count-bottles-and-sell-kits:

Count bottles and sell kits
---------------------------

The blond beer example uses a kit bill of materials to combine finished bottles and a crate into a
box. Stock is counted in bottles; a separate semi-finished bottle product is unnecessary.

When a box is delivered, the transfer contains its bottles and deposit components. Box availability
is derived from those components rather than a separately stocked box quantity.

.. _industries/micro_brewery/count-crates-and-split-boxes:

Count crates and split boxes
----------------------------

The lager and brown beer examples use manufacturing bills of materials. One packages semi-finished
bottles into boxes; another splits boxes into finished bottle units for individual sales. This
approach follows stock in boxes and records their conversion into bottles.

Configure the packaged product's unit-sale product and the number of units it contains to use the
package's automatic splitting workflow. The example includes:

* A brown beer box containing 24 bottles of 33 cl.
* The corresponding brown beer bottle as the unit-sale product.
* **Crate & Bottles 24x33cl** as the complete deposit product.
* **Crate 24x33cl** as the empty-crate deposit product.

When individual bottles are needed and bottle stock is insufficient, the configured workflow splits
an available box into 24 bottles. It records the manufacturing conversion and the empty crate left
after the split.

.. note::
   Tracking stock in crates requires the semi-finished bottle product and both packaging and
   splitting bills of materials. To omit crate inventory, remove the deposit components from
   the relevant bills of materials and disable inventory tracking on those deposit products.

.. _industries/micro_brewery/sell-beer-and-merchandise:

Sell beer and merchandise
=========================

.. _industries/micro_brewery/supply-bars-and-retailers:

Supply bars and retailers
-------------------------

By default, the website's :guilabel:`Contact us` form sends an email. Change the form's action to
create a CRM lead when inquiries should enter the sales pipeline.

Open the inquiry in the **CRM** app, discuss the order through the chatter, and schedule a meeting
when needed. Click :guilabel:`New Quotation`, add the products and agreed terms, and send the offer.
Quotation templates can include the brewery's standard beer range; assign customer pricelists for
agreed bar or retailer prices.

After the customer accepts and the quotation becomes a sales order, open the delivery, record the
quantities and lots supplied, and validate it. Return to the sales order to create, confirm, and
send the invoice according to the products' invoicing policies.

.. _industries/micro_brewery/sell-through-the-online-shop:

Sell through the online shop
----------------------------

In the **Website** app, open the :guilabel:`Shop`, select a product, and prepare its description,
image, and price. Publish products when ready for online sales and configure the payment provider
used for checkout.

The demonstration database includes the **Demo** payment method for sample orders. Use it only for
the demonstration workflow. Add merchandise, such as T-shirts, sweatshirts, and beer glasses, to
offer alongside beer.

.. _industries/micro_brewery/follow-sales-volumes:

Follow sales volumes
--------------------

Use the **Dashboards** app for an overview of sales. In :menuselection:`Sales --> Reporting -->
Sales`, open the pivot view to analyze quantities by product category and order month.

For a consolidated volume report, configure product units of measure and volume information
consistently, then use the :guilabel:`Volume` measure. Group by :guilabel:`Product categories` and
:guilabel:`Order date`, selecting :guilabel:`Month` for the monthly overview.

:doc:`Units of measure
<../../applications/inventory_and_mrp/inventory/product_management/configure/uom>`

.. _industries/micro_brewery/welcome-brewery-visitors:

Welcome brewery visitors
========================

.. _industries/micro_brewery/book-brewery-tours:

Book brewery tours
------------------

Create a visit type in the **Appointments** app. Set its duration, guide, availability, and booking
options. For payment during booking, link the **Visit of the brewery** service product and configure
the required online payment.

Publish the visit type and use :guilabel:`Go to Website` to open its booking page. Visitors choose
an available time and complete the configured booking process. Other appointment types can be used
for meetings with customers or vendors.

.. _industries/micro_brewery/take-bar-and-shop-orders:

Take bar and shop orders
------------------------

Create the products sold at the bar, such as draft beer and snacks. In the **Point of Sale** app,
open the bar or restaurant session and record the opening cash balance.

Select the table, add the ordered products, and send the order through the configured preparation
process. Open the table again to take payment when the customer is ready to settle.

Use a separate shop sales point for souvenirs and beer packs, or include them in the same sales
point when that suits the brewery's layout.

.. _industries/micro_brewery/manage-container-deposits:

Manage container deposits
=========================

.. _industries/micro_brewery/configure-deposit-products:

Configure deposit products
--------------------------

Create a deposit product for each container type. Assign it to a product category with :guilabel:`Is
a deposit category` enabled, then link the relevant deposit product to each beer product. This
configuration adds the associated deposit charges to the sale.

.. _industries/micro_brewery/record-container-returns:

Record container returns
------------------------

When collecting containers during a customer delivery, use the delivery's :guilabel:`Return` action
and record the number returned for each deposit product. The package uses those quantities in its
deposit invoicing or credit-note workflow; review the resulting invoice or credit note.

At the counter, record a returned deposit product in the **Point of Sale** app with a negative
quantity. Follow the `Deposit Management module documentation
<https://apps.odoo.com/apps/modules/19.0/deposit_management>`__ when configuring additional
warehouses for container deposits.

.. _industries/micro_brewery/configure-and-follow-excise-records:

Configure and follow excise records
===================================

The package's excise features classify products and report their movements into and out of
fiscal-deposit warehouses. They provide records for the brewery's reporting process; the applicable
categories, amounts, and reporting units depend on the brewery's requirements.

.. _industries/micro_brewery/review-fiscal-positions:

Review fiscal positions
-----------------------

.. warning::
   Installing the excise module sets existing fiscal positions as fiscal deposits. Review those
   positions and adjust any that should not handle excise taxes in orders.

Assign the appropriate fiscal position to customers and suppliers used in fiscal-deposit
transactions. Receipts and deliveries for contacts without a fiscal position use the product's
taxes.

.. _industries/micro_brewery/maintain-excise-categories-and-products:

Maintain excise categories and products
---------------------------------------

Open :menuselection:`Inventory --> Configuration --> Excise Categories` to create or update a
category. Set its name, description, and reporting unit.

On each relevant product, select the excise category and enter the :guilabel:`Excise Amount` and
:guilabel:`Excise Quantity` in that unit. Excise is shown separately in the order's tax summary,
keeping it distinct from discounts applied to the product price.

.. _industries/micro_brewery/review-movement-reports:

Review movement reports
-----------------------

Open :menuselection:`Inventory --> Reporting --> Excise Reports`. The package generates a weekly
report and an activity for the responsible person, configured in the Inventory settings.

The report separates the movements as follows:

* :guilabel:`Entry from FD`: receipts from a supplier's fiscal-deposit warehouse.
* :guilabel:`Exit to FD`: deliveries to a customer's fiscal-deposit warehouse.
* :guilabel:`Exit`: movements out of the brewery's fiscal deposit to another location or a customer
  without a fiscal-deposit warehouse.
* :guilabel:`Entry`: purchases or returns from outside a fiscal deposit, recorded for review in the
  brewery's declaration process.
* :guilabel:`Transfer`: movements between the brewery's fiscal-deposit warehouses.

Only stock movements to or from fiscal-deposit warehouses appear in these reports. Sales from a
separate shop warehouse do not appear when that warehouse is not configured as a fiscal deposit.

Refer to the `Excise Management module documentation
<https://apps.odoo.com/apps/modules/19.0/excise_management>`__ for the package's module
configuration.

.. seealso::
   - :doc:`Configure bills of materials
     <../../applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration>`
   - :doc:`Track ingredients and finished products by lot
     <../../applications/inventory_and_mrp/inventory/product_management/product_tracking/lots>`

.. _industries/micro_brewery/go-further:
.. _industries/micro_brewery/additional-apps:

Additional apps
===============

Beer-tap hire, brewing development projects, and customer events can be managed alongside production
and sales:

* Use the **Rental** app to schedule beer-tap rentals for bar customers and events.
* Use the **Project** app to organize recipe development and other internal brewery projects.
* Use the **Events** app to publish tastings and manage event registrations.
* Use the **Accounting** app to follow financial records and reporting.
* Use the **Marketing Automation** app, the **Email Marketing** app, the **Social Marketing** app,
  and the **SMS Marketing** app to organize campaigns and share brewery news with selected
  audiences.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
