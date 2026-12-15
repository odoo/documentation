:industry_module: vineyard
:knowledge_xmlid: vineyard.welcome_article

.. _industries/vineyard:

========
Vineyard
========

The **Vineyard** industry package helps vineyards and wineries manage parcel work, grape harvests,
wine production, batch quality, customer orders, and visitor sales in Odoo. It connects seasonal
field work and cellar operations with the wines delivered to distributors, visitors, and shop
customers.

Use the package to record harvest quantities, manage recipes and their quality checks, and prepare
wine for sale. Tour bookings, cellar-door checkout, and the online catalog bring the visitor-facing
work into the same setup as production and customer follow-up.

.. _industries/vineyard/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow inquiries from distributors, restaurants, and private customers.
* The **Field Service** app: Assign pruning, spraying, harvesting, and other vineyard tasks.
* The **Inventory** app: Record grape harvests, lots, stock quantities, and deliveries.
* The **Manufacturing** app: Manage grape processing, musts, blends, and their production orders.
* The **Quality** app: Record measurements and check results for harvests and wine batches.
* The **PLM** app: Review recipe changes through engineering change orders and approvals.
* The **Appointments** app: Offer winery tours and tasting bookings.
* The **Point of Sale** app: Sell wines and other products at the cellar door.
* The **Website** app and the **eCommerce** app: Present the vineyard and sell published wines
  online.

.. _industries/vineyard/follow-distributors-and-private-customers:

Follow distributors and private customers
=========================================

Create inquiries in the **CRM** app from website forms or direct contact. Record the customer's wine
preferences, expected quantities, and budget, then assign the opportunity to the relevant
salesperson.

Move qualified opportunities through the sales pipeline. Schedule calls or tastings as activities
and retain the associated notes and attachments in the chatter. Use the opportunity to prepare a
quotation when the customer is ready to discuss an order.

:doc:`Record distributor and customer inquiries
<../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/vineyard/schedule-vineyard-work:

Schedule vineyard work
======================

Create the **Field Service** app tasks for pruning, spraying, harvesting, and other work in the
parcels. Add the location, planned date, description, and assigned worker. Give contractors the
appropriate access when they need to use the task records.

Review the tasks in the scheduling view and adjust assignments to the season's workload. Record the
time, materials, and relevant photos, then mark the task complete when the work is finished. Keep
actual work records current so later harvest and cost reviews have context.

:doc:`Field Service documentation <../../applications/services/planning/field_service>`

.. _industries/vineyard/record-a-grape-harvest:

Record a grape harvest
======================

1. Open :guilabel:`Harvests` in the **Inventory** app and create a harvest record.
2. Select the parcel and add the corresponding grape product with its expected quantity.
3. Mark the harvest :guilabel:`To Do` to schedule it.
4. After the field work, open the product-line details and enter the actual harvested quantity.
   Assign a new lot or serial number according to the product's tracking configuration.
5. Complete the quality checks required before validation. Configure those checks through the
   relevant control points in the **Quality** app.
6. Validate the harvest once the quantities, tracking details, and required checks are complete. The
   operation records the grapes in stock.

Use harvest reporting to compare actual quantities with expectations and review parcel yields across
seasons. Consistent parcel, product, and quantity records make those comparisons useful.

:doc:`Track harvests and wine by lot
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/lots>`

.. _industries/vineyard/produce-musts-and-wine-blends:

Produce musts and wine blends
=============================

Prepare bills of materials for grape processing and blends, including the components and quantities
needed. Create manufacturing orders and follow the production steps, such as pressing, fermentation,
and blending.

Record actual output, scrap, and the lots used and produced. Those records connect the finished
batch with its components and provide the quantities needed for yield reviews.

In the demonstration, open the manufacturing order already in progress and use its quality checks
smart button. Record the microbiological result from the available measurement or report and set the
outcome accordingly. Return to the manufacturing order using the breadcrumb.

Once its required checks and production records are complete, click :guilabel:`Produce All`. The
resulting Malbec must is then available for the configured blend recipes.

:doc:`Configure recipe bills of materials
<../../applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration>`

.. _industries/vineyard/record-quality-measurements:

Record quality measurements
===========================

Define quality control points for the relevant operations and measures, such as acidity, sugar
content, or clarity. Associate the checks with the appropriate harvest or manufacturing steps, and
record the actual results for each batch.

For an additional check in the **Quality** app, create a quality check and select the product and
lot for the must or blend being evaluated. For a recipe variation, select the related recipe
iteration or engineering change order. Choose the control point and save the check.

When the result is available, enter the measurement or outcome. Follow up on failed checks through
the relevant quality alerts and review the check history from the batch or engineering change
order's smart button.

:doc:`Configure quality control points
<../../applications/inventory_and_mrp/quality/quality_management/quality_control_points>`

.. _industries/vineyard/approve-recipe-changes:

Approve recipe changes
======================

Use the **PLM** app to create engineering change orders for blend variations. Record the proposed
component changes and associate the relevant quality checks with the iteration. Configure approval
stages for the people responsible for releasing a recipe.

The example **Trial 2** builds on the component changes considered in Trial 1:

1. Open the recipe's engineering change order under the bill-of-materials updates in PLM.
2. Open its checks through the smart button and record the sensory evaluation outcome.
3. If the outcome does not support approval, record the failure and prepare a further iteration. Add
   any additional checks needed to evaluate the proposed recipe.
4. Return to the engineering change order once the required checks and approvals are complete.
5. Click :guilabel:`Set Effective` to apply the approved changes to the recipe.

The approved bill of materials is then used for the example **structured & bold assemblage**. Review
recipe changes at defined intervals and retain the results supporting each approval.

:doc:`Manage engineering change orders
<../../applications/inventory_and_mrp/plm/manage_changes/engineering_change_orders>`

.. _industries/vineyard/book-winery-tours-and-tastings:

Book winery tours and tastings
==============================

In the **Appointments** app, create booking types for tours and tastings, including private visits.
Set the duration, available days and times, staff or resources, and capacity for each offer. Publish
their booking links on the vineyard website.

Configure confirmation emails and booking notifications. Review guest notes before the visit so the
team can prepare the selected tasting and any arrangements agreed with the customer.

:doc:`Configure tours and tasting bookings
<../../applications/productivity/appointments/appointment_types>`

.. _industries/vineyard/sell-at-the-cellar-door:

Sell at the cellar door
=======================

Add the wines and visitor-shop products to the **Point of Sale** app catalog. Open the register,
select the customer's products and quantities, and accept an enabled payment method, such as cash or
a configured card terminal.

Complete checkout and print or email the receipt. Use the sales reports to review cellar-door
activity by product and period alongside the vineyard's other sales channels.

:doc:`Point of Sale documentation <../../applications/sales/point_of_sale>`

.. _industries/vineyard/sell-wines-online:

Sell wines online
=================

Publish product pages with tasting notes, vintage information, photos, and the bottle or case
options offered for sale. Configure prices, availability, payment providers, and delivery methods
for the customers and locations the vineyard serves.

Use banners and newsletters to announce selected wines and offers. Follow online orders through
payment and delivery, and configure the applicable invoicing workflow before relying on automatic
invoice creation.

:doc:`Build vineyard website pages <../../applications/websites/website/web_design/building_blocks>`

:doc:`Configure online wine products <../../applications/websites/ecommerce/configuration/products>`

.. _industries/vineyard/configure-excise-records:

Configure excise records
========================

When the :guilabel:`Excise Management` module is installed, configure the relevant product
categories, rates, fiscal positions, and warehouses for the vineyard's excise workflow. Review the
tax calculation on sales and invoices with the person responsible for the reporting setup.

Generate the configured excise reports for the relevant period and retain the associated stock and
transaction history. The records support the reporting process; the applicable rates and reporting
obligations still need to be established for the vineyard's location.

`Excise Management module <https://apps.odoo.com/apps/modules/19.0/excise_management>`__

.. _industries/vineyard/go-further:
.. _industries/vineyard/additional-apps:

Additional apps
===============

Wine launches, financial reporting, and seasonal performance reviews can support the vineyard
alongside its harvest and cellar workflows:

* Use the **Accounting** app to follow wine sales, production-related costs, supplier bills, and
  financial reports.
* Use the **Events** app to organize wine festivals, launch tastings, and other registered visitor
  events.
* Use the **Dashboards** app to compare harvest yields, production measures, and sales across
  seasons.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
