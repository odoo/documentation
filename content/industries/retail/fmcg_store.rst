:industry_module: fmcg_store
:knowledge_xmlid: fmcg_store.welcome_article

.. _industries/fmcg_store:

============
Grocery shop
============

The **Grocery Shop** industry package helps grocery stores manage checkout, bulk orders, promotional
offers, supplier purchases, and stock movements in Odoo. It connects sales to everyday shoppers and
business customers with the products and packaging behind each order.

Use the package for everyday shoppers and business customers. Orders can be paid at the counter,
charged to a customer account, or scheduled for later delivery, with separate barcodes for
individual products and larger packs.

.. _industries/fmcg_store/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Handle checkout, rewards, customer accounts, and later deliveries.
* The **Sales** app: Prepare quotations and orders for business customers.
* The **Purchase** app: Order groceries and household products from suppliers.
* The **Inventory** app: Receive goods and follow product and packaging quantities.
* The **Accounting** app: Follow invoices, customer balances, and store revenue.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/fmcg_store/purchase-and-receive-products:

Purchase and receive products
=============================

1. Open the **Purchase** app and create a request for quotation for the demonstration vendor
   *Grocery outlet*, or select the store's supplier.
2. Add the products and quantities, such as toothpaste.
3. Confirm the agreed quotation as a purchase order.
4. Open the receipt, enter the quantities received, and validate it. If the entire order arrived,
   receive all quantities together.

.. _industries/fmcg_store/sell-groceries:

Sell groceries
==============

.. _industries/fmcg_store/checkout-and-rewards:

Checkout and rewards
--------------------

Open a **Point of Sale** app session and add the shopper's products. The demonstration includes
*Daawat Traditional Basmati Rice* and *Colgate Maxfresh with cooling crystals Toothpaste – 600g –
Pack of 4*.

For an eligible buy-one-get-one offer, click :guilabel:`Reward` and apply the free-product reward.
In the demonstration, the reward adds *Toothbrush Ultrasoft [Pack of 4]*. Review the cart and
collect the payment.

.. _industries/fmcg_store/customer-accounts:

Customer accounts
-----------------

Configure a customer-account payment method to allow account purchases. Select the customer, add the
groceries, and choose :guilabel:`Customer Account` on the payment screen. Create an invoice to
follow the amount due, then validate the purchase.

The demonstration products include *Maggie Mega Pack – 70g – Pack of 4* and *Sunfeast Dark Fantasy
Choco Fills Cream – 600g – Pack of 4*. An account purchase records an amount owed; it does not
record money received from the customer.

When the customer returns to pay, open the customer menu and select :guilabel:`Settle orders` or
:guilabel:`Settle invoices`. Select the records to settle and register the payment.

See the :doc:`customer-account documentation
<../../applications/sales/point_of_sale/payment_methods/customer_credit>` for account setup, deposits,
and balance settlement.

.. _industries/fmcg_store/bulk-purchases-and-later-delivery:

Bulk purchases and later delivery
---------------------------------

Add the bulk products, such as *Almonds (American)* and *Cadbury Oreo Biscuit Vanilla Flavour
Cream*. Apply the demonstration 10% global discount if the order qualifies for that offer.

Select the customer and check the delivery address. On the payment screen, create the invoice and
select :guilabel:`Ship Later`, then collect payment. Follow the resulting delivery in The
**Inventory** app.

.. _industries/fmcg_store/business-quotations-collected-in-the-shop:

Business quotations collected in the shop
-----------------------------------------

Create a quotation in the **Sales** app for a business customer who orders by phone or requests an
offer. Send it by email. The quotation can remain a draft until the customer collects the products,
or be confirmed earlier.

At collection, open the register and click :guilabel:`Quotation / Order`. Load the quotation or
sales order, select :guilabel:`Settle the order`, and complete the payment before handing over the
goods.

.. _industries/fmcg_store/sell-individual-units-and-packs:

Sell individual units and packs
===============================

Configure a barcode for the individual product and a separate barcode and quantity for each
packaging. Scan the pack barcode to add its configured number of units, or scan the individual
barcode when the shopper buys a single item.

For example, a five-bottle pack of *Monster Energy* must add five bottles; a ten-bottle pack must
add ten. Set the packaging quantities to match the packs actually sold so checkout and stock
movements use the same unit counts.

.. _industries/fmcg_store/go-further:
.. _industries/fmcg_store/additional-apps:

Additional apps
===============

Online ordering, repeat-customer offers, and warehouse scanning can support the shop as its product
range and order volume grow:

* Use the **Website** app and the **eCommerce** app to offer online grocery orders and pickup
  options.
* Use the **Barcode** app to scan incoming goods and perform stock counts.
* Use the **Email Marketing** app and the **SMS Marketing** app to share promotions with selected
  customer groups.
* Use the **Dashboards** app to compare sales, purchases, and stock indicators.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
