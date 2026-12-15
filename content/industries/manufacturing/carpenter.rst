:industry_module: carpenter
:knowledge_xmlid: carpenter.welcome_article

.. _industries/carpenter:

=========
Carpenter
=========

The **Carpenter** industry package helps carpentry businesses manage customer requirements,
quotations, material purchases, workshop production, site deliveries, and project billing in Odoo.
It keeps drawings and job records connected from the first inquiry through delivery.

The quotation calculator helps prepare estimates, while confirmed orders organize project tasks and
related purchases. Teams can keep plans and agreements with the project, record time, and follow
subcontracted work or materials delivered directly to the site. Manufacturing and stock tools
support workshop production, and project reporting brings the associated costs and sales together
when reviewing each job.

.. _industries/carpenter/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app and the **Sales** app: Follow customer inquiries, calculate quotations, and
  confirm carpentry orders.
* The **Project** app: Organize job tasks, documents, purchases, and project profitability.
* The **Purchase** app: Order materials and subcontracted services, including direct delivery to a
  site.
* The **Inventory** app: Track components, finished products, and site deliveries.
* The **Manufacturing** app: Define bills of materials and produce finished carpentry items.
* The **Timesheets** app: Record work against project tasks.
* The **Documents** app and the **Sign** app: Organize plans and contracts and obtain required
  signatures.
* The **Invoicing** app: Prepare down payments and progress or final invoices.

.. _industries/carpenter/prepare-quotations-and-customer-orders:

Prepare quotations and customer orders
======================================

Use the **CRM** app to follow customer inquiries and prepare quotations based on each project's
requirements. Keep the discussion and attachments with the opportunity and quotation.

.. _industries/carpenter/create-a-quotation-from-an-opportunity:

Create a quotation from an opportunity
--------------------------------------

1. Create an opportunity in the **CRM** app and select an existing customer or create a contact.
2. Use the chatter to discuss the required work and clarify the customer's specifications.
3. Create a quotation from the opportunity.
4. Select a quotation template and add the products and services. Use the quotation calculator to
   price items from the specifications. Its product tabs follow the order of the sales lines.
5. Add the **Carpentry project** service to create a dedicated project for the work.
6. Set the delivery date and review the quotation.
7. Send it to the customer with the plans prepared in the drawing software.

.. tip::
   Redirect inquiries sent to `the inquiry email address <mailto:info@your-business.com>`__ to CRM,
   or collect them through a website contact form. Use the PDF quotation builder to prepare the
   presentation. Keep quotation changes and customer discussions in the chatter for later review.

:doc:`Configure quotation templates and calculations
<../../applications/sales/sales/sales_quotations/quote_template>`

:doc:`Create quotations from opportunities <../../applications/sales/crm/acquire_leads/send_quotes>`

.. _industries/carpenter/manage-carpentry-projects:

Manage carpentry projects
=========================

Confirming the quotation creates a project with default tasks. Adapt project templates when
different types of carpentry jobs need different task sets.

The project's top bar provides access to purchase orders, manufacturing orders, and invoices. Click
:guilabel:`Purchase` to create an order linked to the project and included in its profitability.

Move tasks between stages as work progresses and record time on the relevant task, such as
**External Help**. Once timesheet, production, and purchasing costs are configured, review the
profitability dashboard to compare project costs and revenue.

.. warning::
   Review how external work and component purchases are linked to the project to prevent costs
   being counted twice:

   * When manually invoicing timesheet hours from an external resource, do not also link the same
     hours as another project cost.
   * For components of a manufactured product, create the purchase order without linking it
     directly to the project, then link the receipt to the project for the cost record.

.. _industries/carpenter/project-documents-and-signatures:

Project documents and signatures
--------------------------------

Attach contracts, building plans, instructions, and subcontracting agreements in the chatter. The
files are centralized in the **Documents** app alongside the project information.

Use the **Sign** app to request signatures. The signed documents are also stored in the
**Documents** app.

:doc:`Sign <../../applications/productivity/sign>`

:doc:`Document <../../applications/productivity/documents>`

.. _industries/carpenter/purchase-materials-and-site-services:

Purchase materials and site services
====================================

Click :guilabel:`Purchase` from the project to order materials for the workshop or goods delivered
directly to the customer's site. Add service products for subcontracted activities.

1. Select the vendor and expected delivery date.
2. Add the required products or services.
3. For a direct site delivery, select the dropship option and the customer's delivery address.
4. Confirm the order and follow the generated receipt or dropship operation.
5. Confirm the received quantities when the supplier delivers.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/carpenter/manufacture-and-deliver-products:

Manufacture and deliver products
================================

Use the **Manufacturing** app and the **Inventory** app to follow workshop production, raw
materials, and finished products. If the business needs cost records without stock quantities, clear
inventory tracking on the relevant products.

.. _industries/carpenter/product-configuration:

Product configuration
---------------------

* Define a bill of materials for each finished product.
* Select the :guilabel:`Manufacture` route on manufactured products.
* For custom finished items, use a generic product and lots to distinguish individual pieces.

.. _industries/carpenter/production-and-delivery:

Production and delivery
-----------------------

1. Create a manufacturing order from the project and add the required components, including stock
   materials and newly purchased items.
2. Complete production and validate the manufacturing order.
3. Return to the project and click :guilabel:`From WH` to create the delivery operation.
4. Add the finished products being taken from the warehouse to the customer's site.
5. Validate the operation to record the stock leaving the warehouse.

.. tip::
   Define product lead times and use the replenishment dashboard to review upcoming purchases.
   Reordering rules can replenish frequently used materials. Record manufacturing by-products
   to track leftover material that can be reused after production.

:doc:`Configure manufactured products
<../../applications/inventory_and_mrp/manufacturing/basic_setup/configure_manufacturing_product>`

:doc:`Configure products and inventory tracking
<../../applications/inventory_and_mrp/inventory/product_management/configure/type>`

.. _industries/carpenter/invoice-project-milestones:

Invoice project milestones
==========================

Create a down payment from the sales order to generate the initial invoice in the **Invoicing** app.
Schedule :guilabel:`Invoicing Schedule` activities on the order for subsequent progress invoices.

Before preparing a progress invoice, capture the project's status in the **Project** app. Review the
time spent, materials purchased, and materials sold to assess progress and profitability alongside
the agreed billing milestones.

.. _industries/carpenter/go-further:
.. _industries/carpenter/additional-apps:

Additional apps
===============

Workshop staffing, production checks, and financial follow-up can support larger carpentry projects:

* Use the **Planning** app to schedule staff shifts, compare workloads, and account for leave or
  overlapping assignments.
* Use the **Website** app to collect carpentry inquiries through a form connected to CRM.
* Use the **Accounting** app to follow vendor bills, bank transactions, payment reminders, and
  financial reports.
* Use the **Quality** app to record checks during production and before delivery.
* Use the **Shop Floor** app to share workshop instructions and follow production progress and team
  activity.
* Use the **Manufacturing** app to organize product variants, such as wood types, with reusable
  bills of materials.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

Related resources:

* :doc:`Planning <../../applications/services/planning>`
* :doc:`Collect inquiries with website forms
  <../../applications/websites/website/web_design/building_blocks/forms>`
* :doc:`Accounting <../../applications/finance/accounting>`
* :doc:`Quality <../../applications/inventory_and_mrp/quality>`
* :doc:`Shop Floor documentation
  <../../applications/inventory_and_mrp/manufacturing/shop_floor/shop_floor_overview>`
* :doc:`Variants <../../applications/sales/sales/products_prices/products/variants>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
