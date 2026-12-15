:industry_module: thrift_store
:knowledge_xmlid: thrift_store.welcome_article

.. _industries/thrift_store:

============
Thrift store
============

The **Thrift Store** industry package helps thrift stores manage secondhand sales, product pricing,
checkout, and staff and volunteer shifts in Odoo. It supports individually priced items, price-band
products, and goods sold by weight.

Use the package to configure the checkout around the store's pricing method and follow sales by
product or category. Employee records and Planning provide a shared place for weekly coverage and
the roles needed on busy donation and shopping days.

.. _industries/thrift_store/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell individual goods, price-band products, or products priced by
  weight.
* The **Employees** app: Maintain staff and volunteer records and their roles.
* The **Planning** app: Assign sorting, shop-floor, and counter shifts.

.. _industries/thrift_store/configure-the-counter-and-pricing:

Configure the counter and pricing
=================================

Create Point of Sale categories for the store's product groups, such as clothing, books, and
household goods. The demonstration categories identify the different pricing examples.

Configure employee login and the rights needed to operate the register. Train counter staff and
volunteers on the pricing method used for each category. Prepare promotions, such as a **Fill a
bag** offer, with the relevant discount rules.

Open the thrift-store register in the **Point of Sale** app and enter the opening cash balance.

:doc:`Point of Sale <../../applications/sales/point_of_sale>`

.. _industries/thrift_store/sell-secondhand-goods:

Sell secondhand goods
=====================

.. _industries/thrift_store/individual-products:

Individual products
-------------------

Select the relevant product, such as the demonstration's **Tshirts**, and enter the number of items.
Adjust the unit price when the selected item uses an individually agreed price.

Proceed to payment, select an enabled method, and complete the order. Product-level sales records
provide the quantities and revenue for that item or product group.

Use the configured product barcode for counter selection. Add inventory tracking when unique
secondhand pieces need separate stock records.

.. _industries/thrift_store/price-bands:

Price bands
-----------

Select the product representing the item's price band. The demonstration includes a price-band
product named **10**. Set its quantity to the number of pieces in the basket at that price.

Add other price bands as separate lines, then collect payment and issue the receipt. This records
the basket by price band without assigning an individual record to every item.

.. _industries/thrift_store/products-sold-by-weight:

Products sold by weight
-----------------------

Select the demonstration's :guilabel:`By Weight` product and enter the measured weight in the
product's configured unit. The order price follows that quantity and the price per unit of weight.

A compatible connected scale can provide the measured quantity when the scale integration is
configured. Otherwise, enter it manually before completing payment.

.. _industries/thrift_store/schedule-staff-and-volunteers:

Schedule staff and volunteers
=============================

Assign the relevant roles in each employee record. One person can hold several roles, such as
sorting and counter service.

In the **Planning** app, create shifts with their dates, times, and required roles. Use shift
templates or copy the previous week's plan when the coverage pattern repeats.

Click :guilabel:`Auto Plan` beside :guilabel:`Publish` to assign eligible people according to roles
and availability. Review coverage for weekends, donation drives, and other busy periods, then
publish the schedule so the team receives its assignments.

:doc:`Planning <../../applications/services/planning>`

:doc:`Employees <../../applications/hr/employees>`

.. _industries/thrift_store/go-further:
.. _industries/thrift_store/additional-apps:

Additional apps
===============

Donor contacts, donated stock, and selected online sales can support the store beyond its counter
and shift planning:

* Use the **Website** app to present the store’s mission, donation information, and events.
* Use the **Inventory** app and the **Barcode** app to follow donated or unique-item stock and scan
  inventory operations.
* Use the **Time Off** app to manage staff leave alongside the shop schedule.
* Use the **Contacts** app to maintain donors, community partners, and customers.
* Use the **Purchase** app to order bags, hangers, cleaning products, and other store supplies.
* Use the **Accounting** app to follow sales, costs, and financial reporting.
* Use the **eCommerce** app to sell selected secondhand pieces online.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
