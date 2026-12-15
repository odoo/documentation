:industry_module: bakery
:knowledge_xmlid: bakery.welcome_article

.. _industries/bakery:

======
Bakery
======

The **Bakery** industry package helps bakeries manage product catalogs, ingredient purchasing, and
counter and online sales in Odoo. It also supports business quotations and online orders with an
in-store pickup option.

Teams can organize breads and pastries for the shop and website, keep product quantities up to date,
and manage the materials needed for baking. Customers can buy at the counter or online, while
business customers can use agreed prices and quotations for specific orders. Promotions and loyalty
programs provide additional ways to work with returning customers.

With products, purchasing, and sales connected, the bakery can follow its different ordering
channels from the same system.

.. _industries/bakery/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Point of Sale** app: Handle counter purchases, payments, receipts, promotions, and loyalty
  programs.

* The **Sales** app: Prepare quotations and orders for business customers and specific requests.

* The **Purchase** app: Manage supplier orders for ingredients and other baking materials.

* The **eCommerce** app: Sell bakery products online and offer the configured delivery or pickup
  methods.

* The **Website** app: Present the bakery, its products, and the information customers need to place
  an order.

The Odoo mobile app provides access to the workflow from a phone. Demo data includes sample
contacts; to import it after installation, go to :menuselection:`Apps --> Industries`, upgrade the
Bakery package, and select the demo-data checkbox. Adapt the sample records and settings to the
bakery.

.. _industries/bakery/create-and-manage-products:

Create and manage products
==========================

Create products from the :guilabel:`Products` tab and complete their details. Use the categories for
their distinct purposes:

* :guilabel:`Product Category`: internal tracking and reporting.
* :guilabel:`E-commerce Category`: navigation in the online store.
* :guilabel:`Point of Sale Category`: organization at the register.

Update inventoried quantities and decide whether to allow sales of out-of-stock products. When using
attributes for online product selection in this configuration, assign a single value per attribute
to avoid creating separate stock entities.

.. tip::
   The initial setup uses basic product counts. The **Inventory** app adds barcode scanning, storage
   locations, and serial-number tracking, with additional configuration and maintenance.

.. _industries/bakery/purchase-ingredients:

Purchase ingredients
====================

Use the **Purchase** app to select a vendor and create an order for the materials needed for breads
and pastries. Compare vendor offers for the required ingredients.

.. _industries/bakery/sell-products:

Sell products
=============

The bakery can sell at the counter, accept online orders, or prepare quotations for business
customers. Keep the ordering, pricing, and invoicing choices appropriate to each route.

.. _industries/bakery/point-of-sale:

Point of Sale
-------------

Use the **Point of Sale** app to accept the configured cash, card, or mobile payment methods and
provide printed or digital receipts.

.. _industries/bakery/online-store:

Online store
------------

.. _industries/bakery/publish-products:

Publish products
~~~~~~~~~~~~~~~~

Publish each product individually. Set its core details on the product form and adjust its
presentation with the website editor.

.. _industries/bakery/review-ordering-policies:

Review ordering policies
~~~~~~~~~~~~~~~~~~~~~~~~

In :guilabel:`Website Settings`, review the e-commerce policies before accepting orders. Check when
invoices are generated and whether customers must sign in before ordering.

.. _industries/bakery/configure-payment-and-delivery:

Configure payment and delivery
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. Go to :menuselection:`Website --> Configuration --> Payment Providers` and install the providers
   and payment methods needed for the bakery, such as card processing or PayPal.
2. Go to :menuselection:`Website --> Configuration --> Delivery Methods` and define the available
   methods and costs.
3. For external carriers, check whether an Odoo shipping connector is available.
4. For in-store pickup, activate :guilabel:`Click & Collect` in :guilabel:`Website Settings`.

See :doc:`Configure online delivery and pickup <../../applications/websites/ecommerce/shipping>`.

.. _industries/bakery/business-customers:

Business customers
------------------

1. Assign a dedicated pricelist to each B2B contact and activate it on the website. Signed-in
   customers then see their agreed prices.
2. For a request requiring a quotation, create it in the **Sales** app. The customer can confirm and
   sign it online.
3. Once accepted, process delivery as for an e-commerce order.

Invoicing can take place before or after delivery, according to the configured policy. A down
payment can also be required, with the remainder invoiced later.

.. _industries/bakery/pricing-discounts-and-loyalty:

Pricing, discounts, and loyalty
-------------------------------

Configure separate pricelists for B2B and retail sales or customer-specific agreements. Use
discounts and promotions for sales events or manual reductions, and loyalty cards for returning
customers.

See :doc:`Pricelist documentation <../../applications/sales/sales/products_prices/prices/pricing>`.

.. _industries/bakery/website:

Website
=======

Publish the information needed by prospective customers and update it as the products and services
change. See :doc:`Create website pages <../../applications/websites/website/structure/pages>` and
:doc:`SEO documentation <../../applications/websites/website/structure/seo>`.

.. tip::
   **Tips for success**

   * Keep product quantities and online availability up to date.
   * Review pickup, payment, and invoicing policies for the online store.
   * Use customer pricelists and quotations for agreed business orders.

.. _industries/bakery/go-further:
.. _industries/bakery/additional-apps:

Additional apps
===============

Manage bakery production, ingredient stock, staff shifts, and table service alongside daily sales:

* Use the **Accounting** app for payment records, session closing, and tax reports.
* Use the **Payroll** app for salaries and review the employee time-off workflow.
* Use the **Inventory** app to track stock across locations, automate replenishment, and monitor
  ingredient expiration dates.
* Use the **Manufacturing** app to create production orders from demand and link ingredients to
  products.
* Use restaurant mode in the **Point of Sale** app for tables, orders, and payments during eat-in
  service.
* Use the **Planning** app for employee shifts, busy periods, and specific orders.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
