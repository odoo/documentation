:industry_module: cosmetics_store
:knowledge_xmlid: cosmetics_store.welcome_article

.. _industries/cosmetics_store:

===============
Cosmetics store
===============

The **Cosmetics Store** industry package helps cosmetics retailers manage counter sales, online
catalogs, wholesale quotations, supplier orders, and customer billing in Odoo. It supports skincare,
makeup, and beauty tools across these sales channels.

Staff can select shades, sizes, and scents at the register, suggest complementary products, and
apply gift cards or loyalty rewards. Online descriptions help customers explore the range, while
reseller price lists support bulk orders. Purchasing and product counts provide a view of supply
needs, with further inventory and production tools available as the business grows.

.. _industries/cosmetics_store/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell cosmetics in the store by scanning products or using the register
  catalog.
* The **Website** app and the **eCommerce** app: Present the brand and accept online cosmetic
  orders.
* The **Sales** app: Prepare wholesale and customer quotations and apply reseller prices.
* The **Purchase** app: Order finished products, ingredients, and packaging from suppliers.
* The **Invoicing** app: Manage customer invoices, payments, refunds, and credit notes.

.. _industries/cosmetics_store/sell-cosmetic-products:

Sell cosmetic products
======================

.. _industries/cosmetics_store/counter-sales:

Counter sales
-------------

1. Open the **Point of Sale** app and start a session from the register.
2. Scan or search for the products and select the required shade, size, or scent.
3. Select the customer so customer rewards and loyalty points are applied to the right account.
4. Collect payment through the configured cash, card, or customer account method.
5. Validate the sale to update the product quantities.

Configure optional products to suggest complementary items, such as body cream with a scrub.

.. _industries/cosmetics_store/gift-cards-and-loyalty:

Gift cards and loyalty
----------------------

Use :guilabel:`Gift Cards & eWallet` to create gift cards, such as a €50 card redeemable against
products. Configure rewards in :guilabel:`Discount & Loyalty`. An example program gives one point
per €1 spent and a €5 discount after 100 points.

.. _industries/cosmetics_store/online-sales:

Online sales
------------

1. Use the **Website** app to present the brand, product origins, and store information.
2. Organize the catalog into categories such as skincare, makeup, and body care.
3. Complete each product's eCommerce description with ingredients and usage information.
4. Configure the payment and delivery methods offered at checkout.

Display alternative products below the product page's main item, such as conditioner alongside
shampoo. Add collection in the store when the corresponding inventory workflow is configured.

.. _industries/cosmetics_store/wholesale-prices:

Wholesale prices
----------------

Open :menuselection:`Sales --> Configuration --> Pricelists` and create a reseller price list. Add
quantity rules, such as a 10% discount for 20 or more units, and assign the price list to the
reseller contacts. The configured prices apply to their sales orders.

.. _industries/cosmetics_store/purchase-and-replenish-products:

Purchase and replenish products
===============================

1. Create a request for quotation in the **Purchase** app for the cosmetics or packaging required.
2. Compare supplier prices, lead times, and delivery conditions.
3. Send the request and confirm the agreed purchase order.
4. On delivery, open :guilabel:`Receipt`, review the quantities, and validate the receipt.
5. Review the product's stock and the quantity remaining after reservations.

Set vendor lead times on products, such as seven days for imported skincare items, to account for
supplier delays when ordering.

.. note::
   The initial setup uses basic product counts. Add the **Inventory** app when the business needs
   locations, barcode scanning, automated replenishment, serial tracking, or the Click & Collect
   workflow.

.. _industries/cosmetics_store/example-sell-and-replenish-a-serum:

Example: sell and replenish a serum
===================================

1. Sell a serum in the **Point of Sale** app, selecting its variant and any complementary products.
2. Present the same range online with product and ingredient information.
3. Review demand and create a supplier order for popular products.
4. Receive the shipment and validate its quantities.

.. seealso::
   - :doc:`Configure discount and loyalty programs
     <../../applications/sales/sales/products_prices/loyalty_discount>`
   - :doc:`Publish and configure online products
     <../../applications/websites/ecommerce/configuration/products>`
   - :doc:`Create and confirm supplier orders
     <../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/cosmetics_store/go-further:
.. _industries/cosmetics_store/additional-apps:

Additional apps
===============

Batch production, store staffing, beauty events, and stock tracking can complement cosmetic sales:

* Use the **Inventory** app to manage locations, barcode operations, replenishment, serial numbers,
  and store collection.
* Use the **Manufacturing** app and the **Quality** app to follow ingredients, mixing, filling,
  labeling, and production checks.
* Use the **Planning** app to organize retail staff, laboratory shifts, and promotional work.
* Use the **Events** app to manage makeup demonstrations, beauty workshops, and store gatherings.
* Use the **ESG** app to follow environmental and social indicators associated with the business.
* Use the **Accounting** app to reconcile payments and review the store's financial records.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
