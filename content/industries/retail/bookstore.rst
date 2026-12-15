:industry_module: bookstore
:knowledge_xmlid: bookstore.welcome_article

.. _industries/bookstore:

=========
Bookstore
=========

The **Bookstore** industry package helps bookstores manage book catalogs, customer orders, supplier
purchases, and stock in Odoo. It supports everyday counter sales, special requests, new releases,
and orders for schools or libraries.

ISBN scanning helps identify books at the register and during deliveries. Customer records, loyalty
rewards, and gift cards support ongoing relationships, while sales quotations organize books ordered
on request or in larger quantities. Online ordering and replenishment tools keep the shelves and
website connected, with reporting to review sales, stock, and supplier activity.

.. _industries/bookstore/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell books using ISBN scanning, gift cards, and loyalty rewards.
* The **Sales** app: Prepare special orders and quotations for institutions.
* The **Inventory** app: Track titles, genres, storage locations, and replenishment needs.
* The **Purchase** app: Order books from distributors and manage supplier replenishment.
* The **Website** app and the **eCommerce** app: Offer books online with shipping or collection in
  the store.
* The **Invoicing** app: Follow invoices and supplier billing associated with bookstore operations.
* The **Barcode** app: Scan incoming books and count stock.

.. _industries/bookstore/purchase-and-manage-book-stock:

Purchase and manage book stock
==============================

.. _industries/bookstore/weekly-replenishment:

Weekly replenishment
--------------------

1. Open :menuselection:`Inventory --> Operations --> Replenishment`.
2. Select the :guilabel:`Last 7 days` filter to review titles sold during the week and their
   remaining quantities.
3. Enter the required quantities in :guilabel:`To Order` and click :guilabel:`Order` to generate
   supplier orders.
4. Open the **Purchase** app, review the orders created for each distributor, and click
   :guilabel:`Send by Email`.

Use reordering rules to automate replenishment of frequently sold titles.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/bookstore/receive-new-releases:

Receive new releases
--------------------

1. Open :menuselection:`Barcode --> Operations --> Receipts` and select the distributor's receipt.
2. Check the delivered books manually or scan their ISBNs.
3. If a scanned product is missing from the database, Barcode Lookup can provide its picture, title,
   and price through the configured lookup flow.
4. Validate the receipt and create a backorder for undelivered quantities when needed.

.. note::
   The Odoo mobile app can use the phone's camera for scanning. Consignment stock is also
   supported; review the owned-stock documentation when receiving books that remain the
   distributor's property.

:doc:`Configure Barcode Lookup <../../applications/inventory_and_mrp/barcode/setup/barcodelookup>`

:doc:`Consignment stock documentation
<../../applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/owned_stock>`

.. _industries/bookstore/return-unsold-books:

Return unsold books
-------------------

1. Open the **Purchase** app and create a request for quotation for the distributor.
2. Add the books being returned and enter negative quantities to create the reversed purchase.
3. Confirm the order, open the delivery smart button, and validate the outgoing books.
4. Print the delivery slip for the return shipment.

.. _industries/bookstore/sell-books:

Sell books
==========

.. _industries/bookstore/counter-sales:

Counter sales
-------------

Use the following example in the demonstration database:

1. Open the register in the **Point of Sale** app.
2. Add **The Da Vinci Code** for Elise and a €50 gift card.
3. Click :guilabel:`Customer` and select Elise's customer account.
4. Review the loyalty reward and register payment.
5. Select :guilabel:`Backend` from the top-right menu to return to the dashboard.

The example loyalty program gives a 5% discount for every €200 spent. Manage promotions and loyalty
programs from :menuselection:`Point of Sale --> Products`.

Open Elise's record in the **Contacts** app and use the smart buttons to review the customer
history. With the relevant website features configured, this history is also available to the
customer through the website account.

.. _industries/bookstore/customer-orders:

Customer orders
---------------

The next example follows Hanna Liseuse's request for **Media Burn: Ant Farm and the Making of an
Image**, which is not currently in stock.

1. Find the title in the book database and create a product in the **Sales** app with ISBN
   ``9781941753354``.
2. Open the product's :guilabel:`Purchase` tab and select the distributor. Use **My Book
   Distributor** for this example.
3. Create a quotation and enter Hanna Liseuse in :guilabel:`Customer` to create the contact.
4. Use the internal link button beside the customer field to open the contact and add an email
   address. Return to the quotation using the breadcrumb.
5. Find the product by ISBN, add it to the quotation, and click :guilabel:`Confirm`.

.. tip::
   To collect a down payment at the counter, open the **Point of Sale** app and use
   :guilabel:`Quotation/Order`
   to retrieve the sales order.

.. _industries/bookstore/institutional-orders:

Institutional orders
--------------------

Prepare an example order for **The Great Library**:

1. Open the **Sales** app and click :guilabel:`New` to create a quotation.
2. Add three copies each of **Harry Potter and the Philosopher's Stone**, **The Hidden Life of
   Trees**, and **Sapiens: A Brief History of Humankind**.
3. Send the quotation by email and confirm it when approved.
4. Review the delivery smart button. The books need to be available in stock before shipment.
5. Open :menuselection:`Inventory --> Operations --> Replenishment`, select the required products,
   and click :guilabel:`Order` to create the purchase orders.
6. Send the orders to the distributor and confirm them.
7. When the books arrive, open the **Inventory** app, review the receipt, and validate the
   quantities.
8. Return to the sales order and open :guilabel:`Delivery` to process the customer's shipment.

.. _industries/bookstore/monitor-sales-and-stock:

Monitor sales and stock
=======================

Review these reports when following bookstore activity:

* :menuselection:`Sales --> Reporting --> Sales` for sales orders.
* :menuselection:`Point of Sale --> Reporting` for counter sales.
* :menuselection:`Purchase --> Reporting --> Purchase` for supplier orders.
* :menuselection:`Inventory --> Reporting --> Stock` for current stock quantities.

.. _industries/bookstore/go-further:
.. _industries/bookstore/additional-apps:

Additional apps
===============

Author events, reading recommendations, and financial follow-up can support the bookstore beyond
daily sales:

* Use the **Accounting** app to reconcile payments and review the bookstore's financial records.
* Use the **Email Marketing** app and the **Social Marketing** app to share new releases and reading
  recommendations.
* Use the **SMS Marketing** app and the **Marketing Automation** app to organize customer campaigns
  and follow-up.
* Use the **Events** app to manage author readings, book signings, and other bookstore gatherings.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
