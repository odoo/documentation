:industry_module: hardware_shop
:knowledge_xmlid: hardware_shop.welcome_article

.. _industries/hardware_shop:

==============
Hardware store
==============

The **Hardware Store** industry package helps hardware stores manage counter sales, business
quotations, purchasing, and stock. Staff can apply customer prices, arrange later shipments, and
follow products from supplier receipt to customer delivery.

.. _industries/hardware_shop/basics:

Basics
======

The following apps support the shop's daily work:

* The **Point of Sale** app: Handle counter sales, customer prices, and orders shipped later.
* The **Sales** app: Prepare business quotations and confirmed orders.
* The **Purchase** app: Manage supplier quotations and purchase orders.
* The **Inventory** app: Follow stock, receipts, deliveries, and returns.
* The **Barcode** app: Scan products while processing warehouse operations.

Before selling, review product prices, taxes, customer details, and payment methods for the shop.
The Odoo mobile app also provides access to the database from a phone.

.. _industries/hardware_shop/sell-hardware:

Sell hardware
=============

.. _industries/hardware_shop/counter-sales-and-customer-prices:

Counter sales and customer prices
---------------------------------

#. Open the **Point of Sale** app and start a new session for the *Hardware Shop* register.
#. Select *Ace Hardware* as the customer and add two units of *Aqua Double Soap Dish*.
#. Review the customer price, select the payment method, and complete the sale.

The *Pricelist For Local Customer* uses the regular product prices. Ace Hardware uses the
*Pricelist For Special Customer*, which applies a 5% discount. Both lists are available in the
register. Manage them under :menuselection:`Sales --> Products --> Pricelists` and assign the
appropriate list on each customer.

The optional demo also contains a completed cash sale of two units of *JK Wall Putty Fine* in a
closed Point of Sale session.

.. _industries/hardware_shop/orders-shipped-later:

Orders shipped later
--------------------

#. Start a new order for *Ferrous Hardware* and add five units of *Asian. Water Proofing Hydroloc*.
#. Check the customer's delivery address. Add the *POS delivery* service if a delivery charge is
   needed; its configured price is 5.00 before taxes, in the company currency.
#. On the payment screen, click :guilabel:`Ship Later`, choose the expected shipment date, and
   complete the payment.

This creates a delivery to process in the **Inventory** app. Hydroloc starts without stock in the
demo, so receive the required products before shipping them.

.. _industries/hardware_shop/business-quotations:

Business quotations
-------------------

Open the **Sales** app and select Aubuchon Hardware's quotation for ten units of JK Wall Putty
Fine. Review the lines and customer details, then click :guilabel:`Confirm` when the customer
agrees. The confirmed order links to its delivery.

For a separate replenishment example, create a quotation for 30 units of Hydroloc for Ace Hardware
and confirm it. Confirmed demand affects the forecast stock used by reordering rules.

.. _industries/hardware_shop/purchase-missing-products:

Purchase missing products
=========================

#. Open the **Purchase** app and review Ferrous Hardware's existing request for quotation for
   Hydroloc. Check the quantity and expected receipt date against customer demand before ordering.
#. Click :guilabel:`Confirm Order` when the supplier agrees to the order.
#. Open the linked receipt when the goods arrive, record the quantities received, and click
   :guilabel:`Validate`. The **Barcode** app can also support scanning during receipt.

Hydroloc's reordering rule has a minimum of 10 units and a maximum of 100 units. Replenishment
depends on forecast stock, including confirmed demand and incoming goods. The suggested purchase
quantity can therefore differ from the 100 units in the starting demo request. Review existing
requests before placing an additional order.

For an example of a completed receipt, review the receipt for 20 units of *JK Wall Putty Fine*
from Ferrous Hardware.

For more information, see :doc:`Requests for quotation
</applications/inventory_and_mrp/purchase/manage_deals/rfq>` and :doc:`Reordering rules
</applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`.

.. _industries/hardware_shop/deliver-customer-orders:

Deliver customer orders
=======================

#. Open the **Inventory** app and select the deliveries to process.
#. Open Ace Hardware's pending delivery, or the delivery created by a new sales or Point of Sale
   order. Prepare the available products and record the quantities shipped.
#. Click :guilabel:`Validate`. If products remain outstanding, create a backorder when prompted.

.. _industries/hardware_shop/return-products-to-stock:

Return products to stock
------------------------

Aubuchon Hardware's completed delivery has a linked return for one Aqua Double Soap Dish. Open
the delivery and use :guilabel:`Returns` to review the product received back into stock.

For a new return, open a completed delivery and click :guilabel:`Return`. Keep only the products
being returned and enter their quantities. Validate the return when the products arrive at the shop.

.. _industries/hardware_shop/go-further:
.. _industries/hardware_shop/additional-apps:

Additional apps
===============

* Use the **Website** app and the **eCommerce** app to present the product range and accept online
  orders.
* Use the **Email Marketing** app, the **SMS Marketing** app, the **Social Marketing** app, and the
  **Marketing Automation** app for customer campaigns.
* Use the **Manufacturing** app for workshop work such as panel cutting and assemblies.

Explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__ for further training.
