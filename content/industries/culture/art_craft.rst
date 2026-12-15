:industry_module: art_craft
:knowledge_xmlid: art_craft.welcome_article

.. _industries/art_craft:

=====================
Arts and crafts store
=====================

The **Arts and Crafts Store** industry package helps arts and crafts shops manage creative supplies,
in-store and online sales, and customer activities in Odoo. The product catalog supports different
colors, materials, and variants across the shop counter and online store.

Store teams can manage customer offers, membership cards, supplier orders, and stock quantities. The
website provides a place to present products, publish a blog, and receive custom requests, while
events and email campaigns help the shop share workshops and other activities with its community.

Products, purchases, customer relationships, and events remain connected, supporting the retail
business around the shop's creative work.

.. _industries/art_craft/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Contacts** app: Maintain customer profiles, eligible rewards, and membership-card barcodes.

* The **Sales** app: Manage loyalty programs and promotions and prepare quotations for custom
  requests.

* The **Point of Sale** app: Sell products at the counter, apply customer coupons, and record
  payments.

* The **Purchase** app: Manage supplier orders and product receipts.

* The **eCommerce** app: Publish the catalog and accept orders through the online store.

* The **Website** app: Present products, publish a blog, and provide contact and event-registration
  pages.

* The **CRM** app: Follow business leads and custom requests received through the website.

* The **Events** app: Set up workshops and other events with tickets, capacity, and registration
  options.

* The **Email Marketing** app: Send campaigns to mailing lists and link readers to event
  registrations.

.. _industries/art_craft/create-and-manage-products:

Create and manage products
==========================

Create products from the :guilabel:`Products` tab and complete their details. Use the categories for
their distinct purposes:

* :guilabel:`Product Category`: internal tracking and reporting.
* :guilabel:`E-commerce Category`: navigation in the online store.
* :guilabel:`Point of Sale Category`: organization at the register.

Update inventoried quantities and decide whether to allow sales of out-of-stock products.

.. tip::
   The initial setup uses basic product counts. The **Inventory** app adds barcode scanning, storage
   locations, and serial-number tracking, with additional configuration and maintenance.

.. _industries/art_craft/purchase-products:

Purchase products
=================

Manage supplier orders in the **Purchase** app. Confirming a receipt updates stock quantities. For
automated reordering, add the **Inventory** app and configure its replenishment settings.

.. _industries/art_craft/sell-products:

Sell products
=============

Use the **Point of Sale** app for shop purchases and the **eCommerce** app for online orders.
Customer offers and membership cards connect these sales with the shop's loyalty programs.

.. _industries/art_craft/point-of-sale:

Point of Sale
-------------

1. Open a **Point of Sale** app session and scan or select the products.
2. Select the customer to apply the appropriate coupons.
3. Accept payment using the configured cash, card, or mobile payment method.
4. Provide a printed or digital receipt.

.. _industries/art_craft/online-store:

Online store
------------

.. _industries/art_craft/publish-products:

Publish products
~~~~~~~~~~~~~~~~

Publish each product individually. Set its core details on the product form and adjust its
presentation with the website editor.

.. _industries/art_craft/review-ordering-policies:

Review ordering policies
~~~~~~~~~~~~~~~~~~~~~~~~

In :guilabel:`Website Settings`, review the e-commerce policies before accepting orders. Check when
invoices are generated and whether customers must sign in before ordering.

.. _industries/art_craft/configure-payment-and-delivery:

Configure payment and delivery
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. Go to :menuselection:`Website --> Configuration --> Payment Providers` and install the providers
   and payment methods needed for the store, such as card processing or PayPal.
2. Go to :menuselection:`Website --> Configuration --> Delivery Methods` and define the available
   methods and costs.
3. For external carriers, check whether an Odoo shipping connector is available.
4. For in-store pickup, activate :guilabel:`Click & Collect` in :guilabel:`Website Settings`.

See :doc:`Configure online delivery and pickup <../../applications/websites/ecommerce/shipping>`.

.. _industries/art_craft/discounts-and-loyalty:

Discounts and loyalty
---------------------

Open a customer profile in the **Contacts** app to review eligible rewards and promotional programs.
Assign a unique barcode to a digital or physical membership card for scanning at the register.

Use the **Sales** app to create and manage loyalty campaigns and promotions. Use membership features
and pricelists for member-specific prices.

.. _industries/art_craft/marketing:

Marketing
=========

The website, events, and mailing lists provide ways to share the shop's products and activities and
follow up on customer requests.

.. _industries/art_craft/website-and-customer-inquiries:

Website and customer inquiries
------------------------------

Use the **Website** app to publish products and policies and adapt the contact form. A blog can
provide industry information and support search visibility; use the website editor to adjust its
layout.

Submissions through :guilabel:`Contact Us` create opportunities in the **CRM** app. Keep customer
correspondence on the opportunity and use the **Sales** app to prepare quotations for B2B leads or
custom requests.

See :doc:`Create website pages <../../applications/websites/website/structure/pages>`.

.. _industries/art_craft/events-and-email-campaigns:

Events and email campaigns
--------------------------

In the **Events** app, define ticket prices, event times, capacity, and registration options.
Publish the event page on the website.

In the **Email Marketing** app, select the relevant mailing lists and create campaigns with links or
call-to-action buttons to the event registration page. The **SMS Marketing** app, the **Social
Marketing** app, and the **Marketing Automation** app provide additional channels and campaign
workflows.

.. tip::
   **Tips for success**

   * Keep the product quantities and out-of-stock sales policy up to date.
   * Select the customer at checkout to apply the appropriate coupons.
   * Link event campaigns directly to the registration page.

.. seealso::
   - :doc:`Configure discount and loyalty programs
     <../../applications/sales/sales/products_prices/loyalty_discount>`
   - :ref:`Create an email campaign <email_marketing/create-mailing>`

.. _industries/art_craft/go-further:
.. _industries/art_craft/additional-apps:

Additional apps
===============

Handle staff payroll and financial reporting alongside the craft store's sales:

* Use the **Accounting** app for payment records, session closing, and tax reports.
* Use the **Payroll** app for salaries and review the employee time-off workflow.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
