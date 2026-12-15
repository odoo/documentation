:industry_module: candy_shop
:knowledge_xmlid: candy_shop.welcome_article

.. _industries/candy_shop:

===========
Candy store
===========

The **Candy Store** industry package helps candy stores manage packaged sweets, pick-and-mix sales,
online orders, purchasing, and stock in Odoo. Staff can follow the same products from supplier
delivery to the counter or website.

Brands, candy types, and product attributes organize the range, while the **Point of Sale** app
supports weight-based pricing and electronic scales. The online store offers delivery or collection,
with stock shared across both channels. Supplier orders, lot tracking, and expiration dates provide
tools for replenishing popular sweets and following products through the store.

.. _industries/candy_shop/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell packaged and loose candy, using weight-based pricing where
  required.
* The **Website** app and the **eCommerce** app: Present the candy range and accept online orders
  for delivery or collection.
* The **Inventory** app: Track candy stock, lots, expiration dates, and product categories.
* The **Purchase** app: Order sweets and supplies from vendors and manage replenishment.

.. _industries/candy_shop/create-and-manage-candy-products:

Create and manage candy products
================================

Create products in the **Inventory** app and organize them by brand and type, such as gummies,
chocolate, or hard candy. Product attributes and categories help customers find the range in the
store and online.

For loose candy, configure the appropriate unit of measure, such as grams or kilograms, and check
the sales price used for that unit. Create bundles or candy boxes for products sold together.

.. _industries/candy_shop/purchase-candy-and-supplies:

Purchase candy and supplies
===========================

Maintain vendor lists for the brands and candy types sold in the store. Create purchase orders in
the **Purchase** app, review the quantities and supplier lead times, and confirm the orders.

When a delivery arrives, open its receipt in the **Inventory** app, check the received quantities,
and validate it. Use reordering rules to replenish products as stock falls below the configured
level.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/candy_shop/lots-and-expiration-dates:

Lots and expiration dates
-------------------------

Use lot tracking and expiration dates to follow candy batches. Lot records can help identify the
stock involved in a product recall. The demonstration data includes a sample lot for this flow.

For larger warehouses, review removal strategies such as first in, first out (FIFO) and first
expired, first out (FEFO) when organizing how stock is picked.

:doc:`Lot Numbers
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/lots>`

:doc:`Removal Strategies
<../../applications/inventory_and_mrp/inventory/shipping_receiving/removal_strategies>`

.. _industries/candy_shop/sell-candy:

Sell candy
==========

.. _industries/candy_shop/counter-sales:

Counter sales
-------------

Open the store's register in the **Point of Sale** app. Add packaged products by searching or
scanning them, and weigh loose candy to apply the price for the measured quantity.

To use the configured electronic scale:

1. Connect the scale to the IoT system and connect that system to Odoo.
2. Go to :menuselection:`Point of Sale --> Configuration --> Settings`.
3. In :guilabel:`Connected Devices`, select the scale in :guilabel:`Electronic Scale`, then save.
4. Configure the candy product for weighing and confirm that its unit of measure and sales price
   match the scale configuration.

.. image:: candy_shop/electronic-scale-settings-7bf25745c0.png
   :alt: Point-of-sale IoT settings with Electronic Scale enabled.

The scale records the weight used to calculate the candy's price. Complete the order with the
configured cash, card, or mobile payment method and provide a receipt.

:doc:`Connect and configure a point-of-sale scale
<../../applications/sales/point_of_sale/hardware_network/scale>`

`IoT Box <https://www.odoo.com/app/iot>`__

.. _industries/candy_shop/online-sales:

Online sales
------------

Use the website builder in the **Website** app to present candy with pictures and descriptions.
Configure brand attributes and eCommerce categories to organize the catalog. The demonstration store
includes :guilabel:`Brand` and :guilabel:`Condition` filters.

Review the payment providers and delivery methods, including collection in the store. Customers can
pay through the configured card or digital wallet provider. Online orders appear in the **Sales**
app for fulfillment, with stock connected to the in-store catalog.

:doc:`Payment Providers <../../applications/websites/ecommerce/payments>`

:doc:`Delivery Methods <../../applications/websites/ecommerce/shipping>`

.. _industries/candy_shop/promotions-and-seasonal-prices:

Promotions and seasonal prices
------------------------------

Configure discount and loyalty programs for offers and repeat purchases. Use price lists to prepare
seasonal promotions and special pricing for candy boxes or bundles.

.. note::
   Review the database's fiscal localization and product taxes before recording live sales. Use
   the relevant tax reports when checking the store's setup.

:doc:`Fiscal localization documentation <../../applications/finance/fiscal_localizations>`

.. _industries/candy_shop/go-further:
.. _industries/candy_shop/additional-apps:

Additional apps
===============

Seasonal candy campaigns, recurring boxes, and payment reconciliation can complement everyday sales:

* Use the **Marketing Automation** app to organize customer campaigns for holidays and special
  occasions.
* Use the **Email Marketing** app and the **Social Marketing** app to promote new candy ranges and
  seasonal boxes.
* Use the **Subscriptions** app to manage recurring orders for monthly candy boxes.
* Use the **Accounting** app to reconcile store payments and review financial records.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
