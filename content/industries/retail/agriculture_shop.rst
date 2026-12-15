:industry_module: agriculture_shop
:knowledge_xmlid: agriculture_shop.welcome_article

.. _industries/agriculture_shop:

==================
Agricultural store
==================

The **Agricultural Store** industry package helps agricultural retailers manage counter sales,
online orders, and business quotations in Odoo. Its shared catalog covers seeds, crop-care supplies,
nutrition products, and equipment across these sales channels.

Store teams can organize products, record stock quantities, manage supplier orders, and take
payments at the counter. Online customers can browse the catalog and choose the available payment
and delivery options. For larger farming clients, customer pricelists and quotations support agreed
prices and specific requests.

Sales, purchasing, and customer information stay connected, whether an order starts in the shop, on
the website, or through a conversation with the sales team.

.. _industries/agriculture_shop/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Point of Sale** app: Sell seeds, tools, and supplies at the counter and record customer
  payments.

* The **Sales** app: Prepare B2B quotations and orders with customer-specific prices.

* The **Purchase** app: Manage supplier orders, procurement costs, and lead times for farming
  products.

* The **eCommerce** app: Sell the product catalog online with the configured payment and delivery
  options.

* The **Website** app: Present the store's products, services, and contact information.

* The **CRM** app: Follow website inquiries and prepare quotations from qualified opportunities.

.. _industries/agriculture_shop/create-and-manage-products:

Create and manage products
==========================

Create products from the :guilabel:`Products` tab and complete their details. Use the three category
types for their distinct purposes:

* :guilabel:`Product Category`: internal tracking and reporting.
* :guilabel:`E-commerce Category`: product navigation in the online store.
* :guilabel:`Point of Sale Category`: product organization at the register.

Update inventoried quantities and decide whether to allow sales of out-of-stock products. When using
attributes for online product selection in this configuration, assign a single value per attribute
to avoid creating separate stock entities.

.. tip::
   The initial setup uses basic product counts. The **Inventory** app adds barcode scanning, storage
   locations, and serial-number tracking, with additional configuration and maintenance.

.. _industries/agriculture_shop/purchase-products:

Purchase products
=================

Use the **Purchase** app to manage supplier orders for seeds, crop-care products, equipment, and
other store supplies. Record the procurement costs and lead times that affect product availability,
and keep the product quantities up to date in the catalog.

The initial configuration uses basic product counts. For additional warehouse tracking, review the
**Inventory** app options described in the product setup section.

.. _industries/agriculture_shop/sell-products:

Sell products
=============

The store can sell at the counter, through its online catalog, or by quotation to business
customers. These routes share the products but can use different ordering and pricing policies.

.. _industries/agriculture_shop/point-of-sale:

Point of Sale
-------------

1. Open a **Point of Sale** app session and scan or select the products.
2. For products sold by weight, enter the weight when prompted. The price is calculated from the
   product's unit of measure, such as grams or kilograms.
3. Accept the payment using the configured cash, card, or mobile payment method.
4. Provide a printed or digital receipt.

To automate weight entry, configure a compatible electronic scale and connect it through a supported
USB or IoT connection. See :doc:`Connect a point-of-sale scale
<../../applications/sales/point_of_sale/hardware_network/scale>`.

.. _industries/agriculture_shop/online-store:

Online store
------------

.. _industries/agriculture_shop/publish-products:

Publish products
~~~~~~~~~~~~~~~~

Publish each product individually. Set its core details on the product form and adjust its
presentation with the website editor.

.. _industries/agriculture_shop/review-ordering-policies:

Review ordering policies
~~~~~~~~~~~~~~~~~~~~~~~~

In :guilabel:`Website Settings`, review the e-commerce policies before accepting orders. In
particular, check when invoices are generated and whether customers must sign in before ordering.

.. _industries/agriculture_shop/configure-payment-and-delivery:

Configure payment and delivery
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. Go to :menuselection:`Website --> Configuration --> Payment Providers` and install the providers
   and payment methods needed for the store, such as card processing or PayPal.
2. Go to :menuselection:`Website --> Configuration --> Delivery Methods` and define the available
   methods and costs.
3. For external carriers, check whether an Odoo shipping connector is available.
4. For in-store pickup, activate :guilabel:`Click & Collect` in :guilabel:`Website Settings`.

See :doc:`Configure online delivery and pickup <../../applications/websites/ecommerce/shipping>`.

.. _industries/agriculture_shop/business-customers:

Business customers
------------------

1. Assign a dedicated pricelist to each B2B contact. Activate it on the website so that signed-in
   customers see their agreed prices.
2. Review opportunities created by submissions through the :guilabel:`Contact Us` page.
3. Qualify the request in the **CRM** app, whether it concerns a product, a supplier inquiry, or
   general information.
4. When pricing is required, create a quotation from the opportunity. The customer can confirm and
   sign it online.
5. Once the quotation is accepted, process delivery as for an e-commerce order.

Invoicing can take place before or after delivery, according to the configured policy. A down
payment can also be required, with the remainder invoiced later.

See :doc:`Prepare quotations from business inquiries
<../../applications/sales/crm/acquire_leads/send_quotes>`.

.. _industries/agriculture_shop/pricing-discounts-and-loyalty:

Pricing, discounts, and loyalty
-------------------------------

Use pricelists for B2B and retail pricing or customer-specific agreements. Apply discounts and
promotions for sales events or manual reductions at the register, and use loyalty cards for
returning customers.

See :doc:`Pricelist documentation <../../applications/sales/sales/products_prices/prices/pricing>`.

.. _industries/agriculture_shop/website:

Website
=======

Publish the information needed by prospective customers and adapt it as the catalog and services
change. Use the :doc:`Create website pages <../../applications/websites/website/structure/pages>` and
:doc:`SEO features <../../applications/websites/website/structure/seo>` for website configuration and
search visibility.

.. tip::
   **Tips for success**

   * Use each category type for its purpose: reporting, online navigation, or the register.
   * Review payment, pickup, and invoicing policies before accepting online orders.
   * Activate the appropriate website pricelist for each business customer.

.. _industries/agriculture_shop/go-further:
.. _industries/agriculture_shop/additional-apps:

Additional apps
===============

Add payroll, financial reporting, and on-site repair services to the agricultural store's daily
operations:

* Use the **Accounting** app for payment records, session closing, and tax reports.
* Use the **Payroll** app for salaries and review the employee time-off workflow.
* Use the field-service features in the **Planning** app for on-site repair or maintenance services.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
