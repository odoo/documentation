:industry_module: food_distribution
:knowledge_xmlid: food_distribution.welcome_article

.. _industries/food_distribution:

=================
Food distribution
=================

The **Food Distribution** industry package helps food producers and distributors manage customer
orders, production, ingredients, batch records, delivery, and invoicing in Odoo. It supports
shelf-stable products prepared ahead of demand and fresh products produced against confirmed orders.

Use the package to plan and produce food, package it for delivery, and follow the lots used along
the way. Product labels, supplier documents, and delivery vehicles stay alongside the operational
records needed by the distribution team.

.. _industries/food_distribution/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Sales** app: Prepare customer orders and segment-specific prices.
* The **Manufacturing** app: Plan forecast-based and order-based production.
* The **Shop Floor** app: Follow production operations, quality checks, and packaging.
* The **Inventory** app: Track ingredients and finished lots, expiration dates, and deliveries.
* The **Purchase** app: Order ingredients and packaging using vendor information and replenishment
  rules.
* The **Fleet** app: Follow delivery vehicles, drivers, fuel records, and servicing.
* The **Invoicing** app: Bill customer orders according to delivered quantities.
* The **Documents** app: Store supplier certificates, quality reports, and shipping documents.

.. _industries/food_distribution/take-customer-orders:

Take customer orders
====================

In the **Sales** app, create a quotation and select or create the customer. Choose a quotation
template for a recurring customer segment, then add the products and quantities.

Use pricelists for the prices offered to restaurants, retailers, or wholesalers. Send the quotation
for online acceptance and signature, then confirm the order. Arrange production and delivery before
invoicing products whose invoicing policy uses delivered quantities.

:doc:`Prepare customer quotation templates
<../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/food_distribution/plan-production:

Plan production
===============

:doc:`Plan supply with the master production schedule
<../../applications/inventory_and_mrp/manufacturing/workflows/use_mps>`

.. _industries/food_distribution/shelf-stable-products:

Shelf-stable products
---------------------

For make-to-stock products, use the :guilabel:`Master Production Schedule` in
:menuselection:`Manufacturing --> Planning` to prepare supply ahead of customer orders. The
demonstration uses mayonnaise sold in buckets and dispensers.

1. Enter :guilabel:`Forecasted Demand` for the finished products across the coming periods. Keep the
   forecast aligned with recent sales and expected demand.
2. Review the suggested replenishment, current stock, and indirect demand for components. In the
   example, packaging orders also create demand for mayonnaise, buckets, and dispensers.
3. Adjust replenishment quantities and click :guilabel:`Order` for the product and period to
   replenish. The product's routes determine whether this creates a manufacturing order or a
   supplier request.
4. Order the mayonnaise needed for packaging. Existing buckets and dispensers may already cover the
   current period's container requirements.

.. tip::
   Edit the mayonnaise schedule with the pencil icon to set its batch size. If a production batch
   exceeds the planned packaging quantity, increase the replenishment of packaged products to
   use the extra mayonnaise and carry an appropriate stock buffer into the next period.

To spread a large packaging order across the production period:

1. Open the manufacturing order for *Mayonnaise Bucket*.
2. In the gear menu, choose the split action and set :guilabel:`Max Batch Size`. For example, use 35
   buckets when that matches a tank's packaging quantity.
3. Set the planned dates and split the order into smaller orders.
4. Return to the manufacturing-order list and open the Gantt view. Move the orders to distribute
   mayonnaise production and packaging across the available time.

.. _industries/food_distribution/fresh-products:

Fresh products
--------------

Use make-to-order replenishment for products produced against confirmed demand, such as *Potato
Fresh Salad*. Its routes must include the make-to-order and manufacturing configuration.

Open :menuselection:`Manufacturing --> Operations --> Manufacturing Orders`. The demonstration
includes orders for recent potato-salad sales, with start dates based on the required delivery
dates.

Select compatible orders due close together and choose :guilabel:`Merge` from the action menu when a
combined batch suits the production plan. Review the resulting quantity and dates before starting
work so the batch still covers the customers' delivery requirements.

.. _industries/food_distribution/produce-and-package-food:

Produce and package food
========================

Open the **Shop Floor** app and select a ready mayonnaise order. Adjust the filters to view other
manufacturing orders when needed.

Follow each operation and its quality checks, record the lot, and click :guilabel:`Close Production`
when the work is complete. Then open a *Mayonnaise Bucket* order, follow the packaging steps, and
close the packaging production.

Configure bills of materials under :menuselection:`Manufacturing --> Products` to reflect the
ingredients, packaging, operations, and quality checks used by the business. Checks can be attached
to operations or performed after production.

The demonstration mixing-tank work center includes setup and cleanup time. Account for that time
when planning batches. The product's :guilabel:`Inventory` tab also provides the lot-number prefix
used for production lots.

:doc:`Shop Floor <../../applications/inventory_and_mrp/manufacturing/shop_floor/shop_floor_overview>`

.. _industries/food_distribution/replenish-ingredients-and-packaging:

Replenish ingredients and packaging
===================================

.. _industries/food_distribution/reordering-rules:

Reordering rules
----------------

Open :menuselection:`Inventory --> Operations --> Replenishment`. Review the rules for ingredients
and containers, and use the forecast chart to see the demand created by planned manufacturing
orders.

In the demonstration, vinegar and mustard need replenishment. Click :guilabel:`Order` on the vinegar
rule, then on the mustard rule. The minimum and maximum quantities determine the requested supply;
products can share a supplier request when their vendor and purchasing conditions allow it.

Use the :guilabel:`Auto Trigger` filter to view automatic rules. Set the trigger to automatic for
supplies that should replenish without a manual ordering decision, while keeping vendor lead times
and expected demand in the product configuration.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/food_distribution/supplier-orders-and-receipts:

Supplier orders and receipts
----------------------------

Open the resulting request in the **Purchase** app. Add items without reordering rules, such as salt
and sugar, or create separate requests for other vendors.

Send the request for quotation to discuss quantities, prices, and delivery dates. Confirm the
purchase order when agreed. Open the associated incoming transfer from the order's smart button.

When the goods arrive, enter the received quantities and the lot references for tracked ingredients,
then validate the receipt. The **Barcode** app can support scanning products and lots during
receiving.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/food_distribution/track-expiration-dates:

Track expiration dates
======================

Enable :guilabel:`Lots & Serial Numbers` and :guilabel:`Expiration Dates` in
:menuselection:`Inventory --> Configuration --> Settings`. On each relevant product's
:guilabel:`Inventory` tab, configure its date information and lot tracking.

Review the removal strategy for each product category or storage location. FIFO picks stock by
arrival order; FEFO prioritizes the lots with the earliest removal dates. Configure FEFO where the
picking sequence needs to follow those dates rather than receipt order.

See the :doc:`FEFO configuration documentation
<../../applications/inventory_and_mrp/inventory/shipping_receiving/removal_strategies/fefo>` for the
date settings and removal strategy.

.. _industries/food_distribution/deliver-and-invoice-orders:

Deliver and invoice orders
==========================

Open the confirmed sales order and use its delivery smart button. Record the quantities and lots
shipped, then validate the delivery.

Return to the order and create the invoice for the delivered products. Confirm the invoice and send
it to the customer. Review any remaining order quantities before considering the order complete.

.. tip::
   Use :guilabel:`Compute Price from BoM` on a product form or product list to review the cost
   derived from
   its bill of materials when working on sales margins.

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices/overview>`

.. _industries/food_distribution/trace-affected-lots:

Trace affected lots
===================

If a supplier reports an issue with an ingredient lot, use the recorded movements and production
links to identify where it was used and which finished products were delivered.

In the demonstration, the supplier alert concerns pasteurized liquid eggs, lot *PLE-001*. Open
:menuselection:`Inventory --> Products --> Lots/Serial Numbers` or :menuselection:`Manufacturing -->
Products --> Lots/Serial Numbers`, and select that lot. Use :guilabel:`Transfers` and the
traceability information to follow the ingredient into production and the affected finished lots
into customer deliveries. Use those records to identify the customers to contact.

See the :doc:`lot-tracking documentation
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/lots>` for the lot
configuration and movement records.

To record stock removed from use, open :menuselection:`Inventory --> Operations --> Scrap` and
create a scrap record. Set the product, lot, quantity, source location, and reason. Select
replenishment if replacement stock is needed, then validate the record after the stock has been
removed.

.. _industries/food_distribution/maintain-food-labels:

Maintain food labels
====================

Enable :guilabel:`Food & Drinks Labels` in the :guilabel:`Food Distribution` settings section. On a
product form, open :guilabel:`Labels` to maintain the ingredient list, nutritional information, and
notes printed on the label. Manage the nutritional-fact entries from :menuselection:`Inventory -->
Configuration`.

.. _industries/food_distribution/go-further:
.. _industries/food_distribution/additional-apps:

Additional apps
===============

Warehouse scanning, equipment servicing, and additional quality checks can support ingredient
receiving, production, and delivery:

* Use the **Barcode** app to scan products and lot references during warehouse operations.
* Use the **Maintenance** app to plan servicing for mixing tanks, packaging equipment, and work
  centers.
* Use the **Quality** app to add checks and follow quality issues across receiving and production.
* Use the **Website** app and the **CRM** app to present the product range and follow new customer
  inquiries.
* Use the **Accounting** app to manage customer payments, supplier bills, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
