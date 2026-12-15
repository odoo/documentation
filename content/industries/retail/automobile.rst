:industry_module: automobile
:knowledge_xmlid: automobile.welcome_article

.. _industries/automobile:

======================
Automobile spare parts
======================

The **Automobile Spare Parts** industry package helps automotive parts retailers manage purchasing,
stock, and business and counter sales in Odoo. It supports parts for different vehicle brands, from
engine components and maintenance items to accessories, using the industry's part numbers and codes.

Supplier orders and receipts keep incoming parts organized. Sales teams can prepare quotations for
garages and fleet customers, while the shop counter handles retail purchases and payments. Separate
business and retail pricelists support these routes, and lot or serial tracking keeps warranty dates
associated with the relevant parts.

The product catalog connects purchasing and sales, helping staff follow the same part from its
arrival in stock to its delivery to a customer.

.. _industries/automobile/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Point of Sale** app: Handle counter sales and payments for parts and accessories.

* The **Inventory** app: Track the parts catalog, incoming stock, deliveries, and lot or serial
  numbers.

* The **Sales** app: Prepare quotations and B2B orders for garages and fleet customers.

* The **Purchase** app: Order parts from vendors and follow replenishment and receipts.

* The **eCommerce** app: Present parts online with filters for vehicle compatibility.

* The **Planning** app: Organize shop and warehouse shifts and resource allocation.

.. _industries/automobile/create-and-manage-products:

Create and manage products
==========================

The package uses industry-specific product fields:

* :guilabel:`EAN/UPC Code` replaces the :guilabel:`Barcode` label. Enter the product's standard
  global EAN or UPC.
* :guilabel:`Part Number` replaces :guilabel:`Internal Reference`.
* :guilabel:`OEM No` identifies parts made by the manufacturer that supplies the same part for
  vehicle production.
* :guilabel:`Brands` records the vehicle brands for which a part is used.

.. _industries/automobile/configure-warranties:

Configure warranties
--------------------

For products that require warranties:

1. Enable :guilabel:`Lot & Serial Numbers` and :guilabel:`Expiration Dates` in the settings.
2. Enable lot or serial tracking on the product form.
3. Set the warranty period in days in :guilabel:`Expiration Date` on the product form.

When the product is delivered, the warranty period is applied from the delivery date and stored as
the lot or serial number's expiration date. This configuration applies to both sales flows.

.. _industries/automobile/purchase-products:

Purchase products
=================

1. Create a request for quotation (RFQ), select the vendor and products, and email the request.
2. Once terms are agreed, enter the product prices and confirm the RFQ as a purchase order.
3. Open the receipt created from the order. Enter received amounts in :guilabel:`Quantity` and
   provide any required lot or serial numbers.
4. Validate the receipt to record the received stock.

.. _industries/automobile/sell-products:

Sell products
=============

Use the **Sales** app for business quotations and deliveries, and the **Point of Sale** app for
customers visiting the shop. Separate B2B and B2C pricelists support these sales routes.

.. _industries/automobile/business-customers:

Business customers
------------------

1. Create a quotation with the required parts and use the B2B pricelist where applicable.
2. Send the quotation, then confirm the agreed quantities and prices after negotiation.
3. Open the generated delivery and enter the quantities being sent in :guilabel:`Quantities`.
4. Validate the delivery to complete it. Warranty dates are applied to tracked products according to
   the warranty configuration.

.. _industries/automobile/point-of-sale:

Point of Sale
-------------

Use the **Point of Sale** app to select the parts and record payment for customers visiting the
shop. Apply the B2C pricelist where applicable. The same warranty configuration applies to tracked
products sold through this flow.

.. tip::
   **Tips for success**

   * Maintain the standard EAN or UPC, part number, OEM information, and relevant brands.
   * Configure lot or serial tracking before applying warranty periods.
   * Select the business or retail pricelist appropriate to each sale.

.. seealso::
   - :doc:`Create and confirm supplier orders
     <../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`
   - :doc:`Make sales at the register <../../applications/sales/point_of_sale/use>`

.. _industries/automobile/go-further:
.. _industries/automobile/additional-apps:

Additional apps
===============

Make the parts catalog available online and organize staff across the shop floor and warehouse:

* Use the **eCommerce** app to present the parts catalog online with vehicle-compatibility filters.
* Use the **Planning** app to organize staffing and resources for the shop floor and warehouse.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
