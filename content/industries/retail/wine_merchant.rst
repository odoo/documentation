:industry_module: wine_merchant
:knowledge_xmlid: wine_merchant.welcome_article

.. _industries/wine_merchant:

=========
Wine shop
=========

The **Wine Shop** industry package helps wine retailers manage wine catalogs, counter sales, online
orders, supplier purchases, stock, and tastings in Odoo. It connects estates, vintages, bottle
formats, and case orders with the shop’s cellar and customer records.

Use the package to prepare a case order for a customer, publish the online selection, or sell a
bottle at the counter. Tasting registrations and optional excise and deposit tools support the
events and packaging arrangements that accompany the shop's wine sales.

.. _industries/wine_merchant/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow wine inquiries, private orders, and larger customer opportunities.
* The **Sales** app: Prepare quotations and confirm orders for bottles, cases, and other selections.
* The **Point of Sale** app: Sell wines at the counter and collect the configured payment methods.
* The **Website** app and the **eCommerce** app: Present the shop and sell published wines online.
* The **Events** app: Manage tickets and registrations for tastings, classes, and release events.
* The **Inventory** app: Follow bottle quantities, vintages, storage locations, and deliveries.
* The **Purchase** app: Order wines from suppliers and follow expected receipts.

.. _industries/wine_merchant/organize-wines-and-packaging:

Organize wines and packaging
============================

Create products from the **Sales** app or the **Inventory** app. Use a consistent naming convention,
such as the wine name, estate, and vintage, so staff can distinguish similar bottles in the catalog.

Add the attributes and values used to classify the selection, then enter each product's sales price
and unit of measure. Use bottle as the sale unit where appropriate and configure case packaging with
its actual number of bottles.

Use variant-producing attributes only for choices that represent distinct product variants. For
descriptive characteristics that should not create variants, set the attribute's variant-creation
setting to :guilabel:`Never` before adding it to a product.

The demonstration includes sample attributes and values. Adapt those classifications to the shop's
selection and use online categories and attribute filters to help customers browse.

:doc:`Configure product packaging
<../../applications/inventory_and_mrp/inventory/product_management/configure/packaging>`

.. _industries/wine_merchant/prepare-quotations-for-larger-orders:

Prepare quotations for larger orders
====================================

1. Create a lead or opportunity in the **CRM** app for the customer requesting a larger wine
   selection. Assign it to the team member responsible for the order.
2. Record calls, meetings, and emails, then move the opportunity through the configured stages, such
   as :guilabel:`New`, :guilabel:`Qualified`, :guilabel:`Proposition`, and :guilabel:`Won`.
3. Create a quotation in the **Sales** app, add the requested wines and quantities, and review the
   prices.
4. Send the quotation to the customer. Use a quotation template when the offer follows a recurring
   format.
5. Confirm the quotation once it is accepted, then follow the resulting order and delivery.

:doc:`Configure quotation templates <../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/wine_merchant/sell-through-the-counter-and-online-shop:

Sell through the counter and online shop
========================================

.. _industries/wine_merchant/online-orders:

Online orders
-------------

Use the **Website** app to present the shop, its wine selection, and upcoming events. Publish the
products intended for online sale so they appear in the shop. Organize eCommerce categories and
enable the relevant attribute filters for the catalog.

Configure payment providers and delivery methods before accepting online orders. Customers can then
add published products to the cart and choose among the methods available for their order. Follow
its payment and delivery status in the associated order records.

:doc:`Configure payment providers <../../applications/websites/ecommerce/payments>`

:doc:`Configure online delivery methods <../../applications/websites/ecommerce/shipping>`

.. _industries/wine_merchant/counter-sales:

Counter sales
-------------

Open the register in the **Point of Sale** app, select the customer, and add the wines to the
basket. Use product barcodes when configured, and enter quantities using the product's sale unit.
When selling a case, use the configured packaging or product selection and review the bottle
quantity represented by it.

Use Point of Sale categories to organize the counter catalog. Review the order, click
:guilabel:`Payment`, select an enabled method, and complete checkout with the appropriate receipt or
invoice.

.. _industries/wine_merchant/organize-tastings-and-wine-classes:

Organize tastings and wine classes
==================================

Create an event in the **Events** app for a tasting, wine class, or release party. Set its date,
location, ticket types, prices, and registration capacity. Add a description that explains the wines
or activity included in the ticket.

Configure the event's communications and publish its website page. Customers can register or buy
available tickets online according to the event setup. Follow participants in Events and use the
registration workflow for arrival check-in.

.. _industries/wine_merchant/order-wines-and-follow-cellar-stock:

Order wines and follow cellar stock
===================================

Record supplier requests and purchases in the **Purchase** app, including the agreed prices,
quantities, and expected delivery dates. Confirm the order once the terms are agreed so incoming
quantities can be followed in the stock forecast.

When the wines arrive, record the actual receipt quantities and store them in the appropriate shop
or warehouse locations. Validate the receipt with the required tracking information, and follow any
outstanding quantities separately.

Use the replenishment strategies that match the shop's selection. Configure the relevant routes,
suppliers, and minimum or maximum quantities, and review forecast stock and pending orders before
confirming additional purchases.

:doc:`Replenishment strategies
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment>`

.. _industries/wine_merchant/use-excise-and-deposit-tools:

Use excise and deposit tools
============================

.. _industries/wine_merchant/excise-records:

Excise records
--------------

The optional :guilabel:`Excise Management` module provides records for a fiscal-deposit workflow.
Configure excise categories, reporting units, and the products associated with each category.
Designate the relevant warehouses as fiscal deposits so their incoming and outgoing stock movements
are included in the configured workflow.

Configure fiscal positions for the customer arrangements that include or exclude excise taxes.
Review how commercial discounts and excise amounts are calculated on the documents. Generate the
module's weekly reports by license and follow the associated document statuses. The responsible
person must establish the applicable rates and reporting requirements for the shop's location.

`Excise Module <https://apps.odoo.com/apps/modules/19.0/excise_management>`__

.. _industries/wine_merchant/returnable-packaging:

Returnable packaging
--------------------

The optional :guilabel:`Deposit Management` module links deposit products and their taxes to the
sellable items. Configure the bottle or crate charge and review its presentation on the sales order,
counter order, and invoice.

Record returned packaging through the configured delivery or Point of Sale return workflow. Review
the returned quantities and corresponding credit before completing the transaction. Keep the
physical packaging movement consistent with the financial deposit record.

For bulk products that need to be broken into individual bottles and empty packaging, configure the
module's bill-of-materials breakdown and replenishment rules. Review the resulting component stock
when using bulk stock to supply individual sales. Dedicated tax groups can distinguish deposit
totals on customer documents.

.. note::
   These optional modules use Studio and custom logic. Review their installation,
   subscription, and hosting requirements before adding them to the database. Refer to
   `Odoo pricing <https://www.odoo.com/pricing>`__ for the relevant plan information.

`Deposit Module <https://apps.odoo.com/apps/modules/19.0/deposit_management>`__

.. _industries/wine_merchant/go-further:
.. _industries/wine_merchant/additional-apps:

Additional apps
===============

Wine-club orders, tasting invitations, and financial reporting can support the shop alongside its
catalog, counter, and cellar work:

* Use the **Accounting** app to follow supplier bills, customer payments, and financial reports for
  the shop.
* Use the **Email Marketing** app to send tasting invitations and announce new vintages to selected
  customer groups.
* Use the **Subscriptions** app to manage recurring wine-club orders or agreed selection plans.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
