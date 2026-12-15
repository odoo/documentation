:industry_module: toy_store
:knowledge_xmlid: toy_store.welcome_article

.. _industries/toy_store:

=========
Toy store
=========

The **Toy Store** industry package helps toy retailers manage product catalogs, counter and online
sales, loyalty rewards, purchasing, and seasonal stock in Odoo. It connects supplier orders and
inventory with the age, brand, and player information helping customers choose a toy.

Use the package to describe products by age, brand, and number of players, reward returning
customers, and prepare for seasonal demand. Reordering rules and inventory counts help the team
decide which games to buy and which quantities are ready to sell.

.. _industries/toy_store/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell toys at the counter, process returns, and apply loyalty rewards.
* The **Inventory** app: Follow toy quantities, locations, receipts, and replenishment needs.
* The **Barcode** app: Scan products during stock operations and physical inventory counts.
* The **Purchase** app: Request supplier quotations and order toys for the store.
* The **Website** app and the **eCommerce** app: Publish the catalog and accept online orders.
* The **CRM** app: Follow customer inquiries and requests for particular toys or games.
* The **Invoicing** app: Issue customer invoices and record their payment.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/toy_store/prepare-the-toy-catalog:

Prepare the toy catalog
=======================

Create product records with names, prices, barcodes, and the units used for sales and purchases.
Organize the online catalog into categories and add descriptions that help customers choose by age,
brand, or type of play.

.. _industries/toy_store/product-variants:

Product variants
----------------

Use attributes when a choice represents a separate product variant, such as the color of the sample
**Micro scooter**. Add the relevant attribute values to the product and maintain the prices and
stock records for the resulting variants.

`Product variants tutorial <https://www.odoo.com/slides/slide/2723?fullscreen=1>`__

:doc:`Product variants documentation
<../../applications/websites/ecommerce/configuration/categories_variants>`

.. _industries/toy_store/informative-characteristics:

Informative characteristics
---------------------------

Brand, minimum age, and number of players can describe a toy without creating separate stock items.
Before using an informative attribute on a product, set its variant-creation setting to
:guilabel:`Never`. This setting cannot be changed while the attribute is already used on products.

Add the applicable values for each characteristic in the product's attribute lines. In the package's
example, a characteristic with several values uses a separate attribute line for each displayed
value. Include all supported player counts when a game accommodates several group sizes, and explain
the intended age range and play options in the product description.

.. image:: toy_store/informative-toy-attributes-and-a1267b9987.png
   :alt: Informative toy attributes and values on the product form.

.. _industries/toy_store/sell-in-store:

Sell in store
=============

In the **Point of Sale** app, open the :guilabel:`Shop` register. Select an existing customer or
create a customer record, then add the toys and their quantities to the order. Scan product barcodes
when the products and scanner are configured for the counter.

Click :guilabel:`Payment`, select an enabled payment method, and complete checkout. For the
cash-sale example, select :guilabel:`Cash` and enable :guilabel:`Invoice` beside the total before
finalizing. Open the resulting PDF invoice when the customer needs a copy.

Use the original order when processing a return or exchange so the returned quantities and refund
remain connected to the sale.

`Point of Sale tutorials <https://www.odoo.com/slides/point-of-sale-28>`__

:doc:`Point of Sale documentation <../../applications/sales/point_of_sale>`

.. _industries/toy_store/apply-a-loyalty-reward:

Apply a loyalty reward
----------------------

Configure the :guilabel:`Discount & Loyalty` feature for the relevant sales channels. Define how
customers earn points and which rewards those points can purchase, such as a free product, a
discount, or free shipping.

The sample loyalty-card program awards points based on purchases. To use its free-product reward:

1. Open :guilabel:`Shop` in Point of Sale and select a customer.
2. Add products totaling at least $50, according to the sample program's rules.
3. Click :guilabel:`Reward` and select :guilabel:`Free Product - 12 coloring pencils` when the order
   qualifies.
4. Review the reward line, click :guilabel:`Payment`, and complete checkout.

`Loyalty program tutorial <https://www.odoo.com/slides/slide/4524?fullscreen=1>`__

:doc:`Discount and loyalty documentation
<../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/toy_store/sell-online:

Sell online
===========

Publish the products intended for online sale and organize their website categories. Add product
photos, descriptions, and available choices, then configure the payment providers and delivery or
pickup methods used by the store.

Online checkout creates an order that the team can follow through payment and delivery. Prepare the
shipment from its delivery order, record the actual quantities, and add the required packaging and
labels before dispatch.

.. note::
   The **Demo** payment provider is intended for a test database. In the example checkout,
   add products to the cart, select :guilabel:`Demo`, and set :guilabel:`Payment Status` to
   :guilabel:`Successful`.
   Use a configured live payment provider for customer payments.

`Website tutorials <https://www.odoo.com/slides/website-25>`__

:doc:`Build the toy-store website <../../applications/websites/website/web_design/building_blocks>`

`eCommerce tutorials <https://www.odoo.com/slides/ecommerce-26>`__

:doc:`Configure online products <../../applications/websites/ecommerce/configuration/products>`

.. _industries/toy_store/set-up-invoices-and-payments:

Set up invoices and payments
============================

Configure the company's fiscal settings, product taxes, and payment methods for the store's
location. Use the appropriate customer invoice workflow for counter and online orders. Review the
invoice and its payment status before following up on an unpaid balance.

`Invoicing tutorials <https://www.odoo.com/slides/accounting-and-invoicing-19>`__

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/toy_store/purchase-and-replenish-toys:

Purchase and replenish toys
===========================

Maintain supplier prices and expected delivery times on the products. Create requests for quotation
in the **Purchase** app, review quantities and vendor terms, and confirm the selected order. Follow
receipts and supplier delivery performance when planning the next seasonal purchase.

`Purchase tutorials <https://www.odoo.com/slides/purchase-23>`__

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/toy_store/automate-replenishment:

Automate replenishment
----------------------

Reordering rules compare forecast stock with the configured minimum and maximum quantities. For
products using a purchase route and a supplier, automatic replenishment can generate a draft request
for quotation. Review that request before confirming the purchase order.

For the sample **Pandemic** game:

1. Open :menuselection:`Inventory --> Operations --> Replenishment`.
2. Open its reordering rule and set :guilabel:`Min` to 5 and :guilabel:`Max` to 15.
3. Confirm the purchase route and supplier, then click :guilabel:`Automate`.
4. When the forecast falls below the minimum, review the generated draft quotation, including any
   quantities already expected from incoming orders.

`Replenishment tutorial <https://www.odoo.com/slides/slide/5378?fullscreen=1>`__

:doc:`Reordering rules documentation
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/toy_store/receive-supplier-orders:

Receive supplier orders
-----------------------

Open the sample order **P00001** in the **Purchase** app and click :guilabel:`Receive Products`.
Record the quantities actually received, then click :guilabel:`Validate`. Follow any remaining
quantities on the backorder when the delivery is incomplete.

`Receiving products tutorial <https://www.odoo.com/slides/slide/5316?fullscreen=1>`__

:doc:`Receipts and deliveries documentation
<../../applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/receipts_delivery_one_step>`

.. _industries/toy_store/count-seasonal-stock:

Count seasonal stock
====================

Use :guilabel:`Physical Inventory` in Inventory, or the inventory-count workflow in the **Barcode**
app, to record the quantities on the shelves and in storage. Compare counted quantities with the
recorded stock, investigate differences, and apply the approved inventory adjustment.

For a larger count, assign different products or locations to several staff members. The Barcode app
can scan products with a mobile device's camera when camera scanning is available and permitted on
that device. Keep assignments clear so the same stock is not counted twice.

`Inventory tutorials <https://www.odoo.com/slides/inventory-24>`__

:doc:`Count products and apply inventory adjustments
<../../applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products>`

`Barcode tutorial <https://www.odoo.com/slides/slide/695>`__

:doc:`Inventory documentation
<../../applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products>`

:doc:`Barcode documentation <../../applications/inventory_and_mrp/barcode/operations/adjustments>`

.. _industries/toy_store/go-further:
.. _industries/toy_store/additional-apps:

Additional apps
===============

Special orders, family newsletters, and financial reporting can support the toy shop alongside its
counter sales and seasonal stock work:

* Use the **Sales** app to prepare quotations for school orders, party supplies, or requested toys.
* Use the **Email Marketing** app to share new arrivals, store events, and seasonal gift selections.
* Use the **Accounting** app to follow supplier bills, customer payments, and the store’s financial
  reports.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Apps installation documentation <../../applications/general/apps_modules>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
