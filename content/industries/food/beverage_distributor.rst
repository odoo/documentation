:industry_module: beverage_distributor
:knowledge_xmlid: beverage_distributor.welcome_article

.. _industries/beverage_distributor:

====================
Beverage distributor
====================

The **Beverage Distributor** industry package helps beverage distributors manage customer orders,
warehouse stock, returnable containers, and excise charges in Odoo. It connects bottles and crates
moving from suppliers to shops, restaurants, and individual customers.

This package brings those operations together, from bulk purchasing and barcode picking to counter
sales and online ordering. It supports deposits on returnable containers, separate excise charges,
and warehouse reporting, while customer records and price lists help organize ongoing business
relationships. Teams can follow an order from replenishment to delivery and keep the associated
stock movements and charges in the same system.

.. _industries/beverage_distributor/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Inventory** app: Track bottles, crates, batches, and consignment stock across warehouses.
* The **Sales** app: Prepare customer orders and apply prices for customer segments and packaging
  units.
* The **Point of Sale** app: Sell beverages at the counter and process returns and container
  deposits.
* The **Purchase** app: Order beverages from suppliers and replenish stock for seasonal demand.
* The **Barcode** app: Scan receipts, picking operations, deliveries, and stock counts.
* The **Website** app and the **eCommerce** app: Provide an online catalog and ordering portal for
  business customers.
* The **Manufacturing** app: Split bulk packs into individual units through bills of materials.
* The **CRM** app: Follow leads, customer opportunities, and sales activities.

.. _industries/beverage_distributor/manage-warehouse-stock:

Manage warehouse stock
======================

Use the **Inventory** app to follow stock across warehouses, manage consignment beverages sold in
crates, and process receipts and deliveries. Set reordering rules for frequently sold products to
support replenishment.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/beverage_distributor/barcode-operations:

Barcode operations
------------------

Use the **Barcode** app to scan products during stock counts, picking, and packing. The scanning
workflow keeps warehouse operations connected to the recorded stock movements.

:doc:`Configure barcode operations and commands
<../../applications/inventory_and_mrp/barcode/setup/operation_types>`

.. _industries/beverage_distributor/manage-container-deposits:

Manage container deposits
=========================

Configure deposit products for returnable containers and record the containers returned by customers
alongside their beverage orders.

.. _industries/beverage_distributor/assign-deposits:

Assign deposits
---------------

1. Create a deposit product for each type of returnable container.
2. Assign each deposit product to a category with :guilabel:`Is a deposit category` enabled, such as
   the demonstration **Deposit** category.
3. Select the deposit product on the beverage product so the associated deposit tax is applied when
   the beverage is sold.

.. _industries/beverage_distributor/return-containers:

Return containers
-----------------

When validating a delivery, use :guilabel:`Return` to record the number of containers of each type
returned by the customer. The quantities are reflected on the customer's invoice or a credit note.

At the counter, select the appropriate deposit product in the **Point of Sale** app and enter a
negative quantity for the containers returned.

.. _industries/beverage_distributor/branches-and-warehouses:

Branches and warehouses
-----------------------

Deposits also support company branches. Configure their warehouses before creating pack products:

1. Open the **Settings** app and find :guilabel:`Companies` under :guilabel:`General Settings` and
   add the branches in the :guilabel:`Branches` tab.
2. Switch to each branch using the company selector in the top bar.
3. Open :menuselection:`Inventory --> Configuration --> Warehouses` and create its warehouse.

.. warning::
   The automatic bills of materials and replenishment rules used to split packs into individual
   units depend on the branch and warehouse configuration. Set up the branches and warehouses
   before configuring the products. When adding a branch later, replicate the bills of materials
   and replenishment rules for existing pack products.

Refer to the Deposit Management module documentation for the warehouse setup.

`Deposit Management <https://apps.odoo.com/apps/modules/19.0/deposit_management>`__

:ref:`Branches <general/companies/branches>`

.. _industries/beverage_distributor/manage-excise-charges-and-reporting:

Manage excise charges and reporting
===================================

The package provides product excise categories and a report of goods entering or leaving fiscal
deposit warehouses. Configure the categories and reporting units according to the rules applicable
to the distributor's products.

.. warning::
   Installation marks all fiscal positions as :guilabel:`Fiscal Deposit`. Review those fiscal
   positions
   and adjust the ones that should exclude excise taxes from orders.

.. _industries/beverage_distributor/product-excise-categories:

Product excise categories
-------------------------

1. Open :menuselection:`Inventory --> Configuration --> Excise Categories`.
2. Create or update a category with its name, description, and reporting unit.
3. Open the beverage product and complete its required fields.
4. Select the :guilabel:`Excise Category` and enter the :guilabel:`Excise Amount` and
   :guilabel:`Excise Quantity` in the reporting unit, then save.

On sales orders, excise is recorded as a separate tax and summarized in the totals. Product
discounts can therefore be applied separately from the excise charge.

.. _industries/beverage_distributor/excise-reports:

Excise reports
--------------

A weekly report summarizes quantities by excise category entering and leaving the fiscal deposit
warehouses. A dedicated activity supports the reporting follow-up; select its assignee in the
**Inventory** app's settings.

Open :menuselection:`Inventory --> Reporting --> Excise Reports` to review these movement
categories:

* :guilabel:`Entry from FD`: Goods received from a supplier's fiscal deposit. Set the supplier's
  fiscal position to handle the associated excise treatment.
* :guilabel:`Exit to FD`: Goods delivered to a customer's fiscal deposit. Set the customer's fiscal
  position accordingly.
* :guilabel:`Exit`: Goods leaving the fiscal deposit for another warehouse or a customer without a
  fiscal deposit warehouse.
* :guilabel:`Entry`: Purchases or returns received from outside a fiscal deposit. These quantities
  support reviewing excise credits in the declaration.
* :guilabel:`Transfer`: Movements between the business's fiscal deposit warehouses.

.. warning::
   Receipts and deliveries involving a partner without a fiscal position use the product's taxes.
   The report includes only movements to or from fiscal deposit warehouses. A sale from a front
   store warehouse outside the fiscal deposit is therefore excluded.

`Excise Management <https://apps.odoo.com/apps/modules/19.0/excise_management>`__

.. _industries/beverage_distributor/purchase-beverages:

Purchase beverages
==================

Use the **Purchase** app to create supplier orders, maintain vendor relationships, and follow
incoming shipments. Review stock demand and supplier lead times when preparing replenishment.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/beverage_distributor/sell-beverages:

Sell beverages
==============

.. _industries/beverage_distributor/business-customer-orders:

Business customer orders
------------------------

Use the **Sales** app to maintain the catalog, prepare customer orders, and follow their progress.
Configure prices for different customer segments and packaging units, such as bottles and crates.

:doc:`Prepare customer quotations <../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/beverage_distributor/counter-sales:

Counter sales
-------------

Use the **Point of Sale** app for direct sales at the distribution center. Process returns and
container deposits from the register, with stock updated as transactions are recorded.

:doc:`Make sales and process returns <../../applications/sales/point_of_sale/use>`

.. _industries/beverage_distributor/online-orders:

Online orders
-------------

The business customer eCommerce portal provides access to the catalog at any time. Customers can
place orders, review their order history, reorder products, and see their configured prices.

:doc:`Configure business customer access and prices
<../../applications/websites/ecommerce/configuration/b2b_b2c>`

.. _industries/beverage_distributor/follow-customer-opportunities:

Follow customer opportunities
=============================

Use the **CRM** app to record leads and opportunities, organize the sales pipeline, and schedule
follow-up with prospective customers.

.. tip::
   **Tips for success**

   * Use barcode scanning for warehouse movements and train staff on the receiving and picking
     flows.
   * Keep the online catalog current and encourage business customers to use their ordering portal.
   * Review stock and sales reports when adjusting replenishment and seasonal product ranges.

:doc:`Record inquiries by email or manually <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/beverage_distributor/go-further:
.. _industries/beverage_distributor/additional-apps:

Additional apps
===============

Delivery routes, product checks, and repeat orders often need attention alongside beverage sales:

* Use the **Quality** app to record checks when receiving beverages or preparing shipments.
* Use the **Fleet** app to follow delivery vehicles and their maintenance.
* Use the **Marketing Automation** app to organize follow-up campaigns for restaurant and retail
  customers.
* Use the **Surveys** app to collect feedback about deliveries and the product range.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
