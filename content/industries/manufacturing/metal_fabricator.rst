:industry_module: metal_fabricator
:knowledge_xmlid: metal_fabricator.welcome_article

.. _industries/metal_fabricator:

================
Metal fabricator
================

The **Metal Fabricator** industry package helps metal fabrication workshops manage customer
drawings, quotations, materials, workshop operations, subcontracting, and delivery in Odoo. It
connects bespoke estimates and manufacturing orders, with project coordination for larger jobs.

Use the package to estimate custom pieces, prepare manufacturing orders, and coordinate
subcontractors. Larger jobs can also be organized as projects, with tasks and purchasing records
kept alongside the production work.

.. _industries/metal_fabricator/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow customer inquiries and the requirements of each fabrication job.
* The **Sales** app: Prepare quotations with the Quote Calculator and follow confirmed orders.
* The **Manufacturing** app: Define components, plan production, and follow manufacturing orders.
* The **Shop Floor** app: Record workshop operations and follow their instructions.
* The **Project** app: Coordinate tasks and related records for larger jobs.
* The **Purchase** app: Order materials, components, and subcontracted services.
* The **Inventory** app: Follow receipts, deliveries, and available materials.
* The **Website** app: Present the workshop and collect customer inquiries.
* The **Invoicing** app: Invoice fabrication jobs and agreed down payments.

.. note::
   The Odoo mobile app provides access to the database from a phone.

Create CAD drawings in the drawing software used by the workshop, then attach the files to the
relevant Odoo records.

.. _industries/metal_fabricator/prepare-a-fabrication-quotation:

Prepare a fabrication quotation
===============================

Record the inquiry in the **CRM** app and use the chatter to discuss dimensions, materials,
drawings, and delivery requirements with the customer. Click :guilabel:`New Quotation` once the
scope is ready to price. Select the customer and the quotation template suited to the job.

:doc:`Create quotations from opportunities <../../applications/sales/crm/acquire_leads/send_quotes>`

.. _industries/metal_fabricator/estimate-the-job:

Estimate the job
----------------

Add the required products and any :guilabel:`Extra Services` to the quotation. Use the
:guilabel:`Quote Calculator` to estimate custom work, using the predefined calculation products or
the generic products for bespoke pieces. The calculator tabs follow the order of the quotation
lines.

For a complex job, include the :guilabel:`Project Management` service when coordination is part of
the agreed offer. Add subcontracted services when needed; use the template's section settings to
control how those details appear in the customer-facing quotation.

Set the delivery date, attach the drawings and plans, and send the quotation to the customer.
Confirm the order after acceptance.

`Quotation calculator presentation
<https://www.odoo.com/event/odoo-experience-2024-4662/track/revolutionizing-sales-quotations-unleashing-the-power-of-the-quote-calculator-6627>`__

.. _industries/metal_fabricator/coordinate-larger-jobs:

Coordinate larger jobs
----------------------

Use the **Project** app to group tasks and the related production, purchasing, and planning work for
a larger job. Assign responsibilities and deadlines, then follow progress from the project. Smaller
orders can use the sales and manufacturing records directly when a separate project is unnecessary.

.. _industries/metal_fabricator/configure-products-and-production:

Configure products and production
=================================

.. _industries/metal_fabricator/set-purchasing-and-manufacturing-routes:

Set purchasing and manufacturing routes
---------------------------------------

On each product, configure the routes that match its supply process:

* Use :guilabel:`Buy` for purchased components and add the vendor information required for
  purchasing.
* Use :guilabel:`Manufacture` for products made in the workshop and prepare a bill of materials.
* Combine the relevant route with :guilabel:`Replenish on Order (MTO)` when demand should trigger a
  purchase request or manufacturing order.

For a bespoke manufactured item, the package can start with an empty bill of materials. Add the
job's actual components before validating the manufacturing order.

The demonstration products use untracked inventory. Enable the required inventory tracking when
stock counts and detailed material availability are needed for the business.

:doc:`Inventory tracking
<../../applications/inventory_and_mrp/inventory/product_management/configure/type>`

.. _industries/metal_fabricator/define-workshop-operations:

Define workshop operations
--------------------------

Add operations and work centers to the bill of materials when the job needs work-order tracking.
Include the instructions operators need for each step. Use the **Shop Floor** app to follow and
record those operations during production.

:doc:`Work orders <../../applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration>`

.. _industries/metal_fabricator/manage-manufacturing-orders:

Manage manufacturing orders
===========================

With the appropriate manufacturing and MTO routes configured, confirming a sales order creates the
required manufacturing order. Open it from the sales order's smart button. A manufacturing order can
also be created directly in the **Manufacturing** app for a job started in the workshop.

1. Select the product, quantity, and bill of materials.
2. Use :guilabel:`Catalog` to add the job's components. Configure their supply routes when a
   purchase or subassembly is required; lines without a supply route still describe the material and
   its cost.
3. Set the scheduled start and production deadline in line with the sales delivery date.
4. Click :guilabel:`Validate`. The configured routes determine which purchase requests and
   subassembly orders are generated.
5. Receive purchased components and complete the necessary subassemblies before starting the
   dependent production work.

Use the package's :guilabel:`MO Pending` and :guilabel:`MO Ready` filters to follow orders waiting
for components and those ready for production. Complete the operations and record the finished
quantity on the manufacturing order.

:doc:`Configure manufacturing bills of materials
<../../applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration>`

.. _industries/metal_fabricator/purchase-materials-and-subcontracted-work:

Purchase materials and subcontracted work
=========================================

Maintain vendor prices and purchasing information on the product's :guilabel:`Purchase` tab. Goods
follow the receipt process in Inventory; subcontracted service lines do not create a goods receipt.

Demand for a product configured with :guilabel:`Buy` and :guilabel:`Replenish on Order (MTO)`
creates a request for quotation. Review the request before confirming the purchase order. For other
purchases, create a request directly in the **Purchase** app, choose the vendor, and add the goods
or services.

Merge compatible draft requests for the same vendor when they should be ordered together. Confirm
prices and expected arrival dates, then confirm the purchase order.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/metal_fabricator/receive-and-deliver-products:

Receive and deliver products
============================

Use the **Inventory** app overview to follow expected receipts and customer deliveries. Review late
transfers and contact the vendor or customer when the schedule changes.

On receipt, record the quantity actually received and validate the transfer. For a partial receipt,
create a backorder when prompted if the remaining quantity is still expected.

Open the customer delivery when the fabricated products are ready, record the delivered quantities,
and validate the transfer. Keep its date aligned with the commitment on the sales order.

:doc:`Inventory <../../applications/inventory_and_mrp/inventory>`

.. _industries/metal_fabricator/invoice-the-job:

Invoice the job
===============

From the sales order, click :guilabel:`Create Invoice` to invoice the eligible quantities or request
an agreed down payment. Review the lines and payment terms, then confirm and send the invoice.
Follow payment status in the **Invoicing** app.

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/metal_fabricator/collect-inquiries-through-the-website:

Collect inquiries through the website
=====================================

Use the **Website** app to present the workshop's services and examples of completed work. Configure
the contact form to create CRM inquiries so requests enter the same quotation workflow.

:doc:`Collect requests through website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

.. _industries/metal_fabricator/go-further:
.. _industries/metal_fabricator/additional-apps:

Additional apps
===============

Installation work, detailed material tracking, and financial reporting can be added around the
workshop's production workflow:

* Use field-service shifts in the **Planning** app to schedule installation visits and record work
  completed at the customer site.
* Use the **Barcode** app to scan materials and finished products when inventory tracking is
  configured.
* Use the **Planning** app to organize workshop and installation shifts.
* Use the **Accounting** app to follow vendor bills, customer payments, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
