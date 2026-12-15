:industry_module: custom_furniture
:knowledge_xmlid: custom_furniture.welcome_article

.. _industries/custom_furniture:

===========================
Custom furniture production
===========================

The **Custom Furniture** industry package helps furniture makers manage customer designs, material
purchases, workshop production, installation, and project billing in Odoo. It connects drawings and
job records so designers, purchasers, makers, and installers can work from the same customer order.

Teams can quote design services and furniture, request work from subcontractors, and follow
materials through the workshop. Project tasks hold the plans and customer discussions, while
manufacturing instructions and installation worksheets carry the job through production and
delivery. Recorded time and purchases provide a view of the work's cost and progress.

.. _industries/custom_furniture/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Collect furniture inquiries and follow customer requirements and quotations.
* The **Sales** app: Quote furniture, design services, and installation work.
* The **Project** app: Organize design tasks and the work associated with each customer order.
* The **Purchase** app: Order materials, resale products, and subcontracted services.
* The **Inventory** app: Follow components, stock availability, receipts, and deliveries.
* The **Manufacturing** app and the **Shop Floor** app: Produce custom furniture and provide
  workshop instructions.
* The **Quality** app: Record production checks and required photographs.
* The **Field Service** app: Organize delivery, installation, and customer sign-off.
* The **Planning** app: Schedule design staff, workshop resources, and installation teams.
* The **Timesheets** app: Record time and follow labor costs and billable work.
* The **Invoicing** app: Prepare down payments, progress invoices, and final billing.

.. _industries/custom_furniture/collect-customer-requirements:

Collect customer requirements
=============================

Create an opportunity in the **CRM** app for a phone inquiry or receive requests through the
configured inquiry email address and website contact form. Complete the customer record, attach the
plans or reference files, and record the required furniture, budget, and timing in the chatter.

Follow the opportunity with activities and prepare the quotation from the customer requirements.

:doc:`Record customer inquiries <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/custom_furniture/prepare-the-product-catalog:

Prepare the product catalog
===========================

Open :menuselection:`Sales --> Products` and remove the :guilabel:`Sales` filter when reviewing the
full catalog. The package combines service products, purchased goods, and manufactured furniture.

.. _industries/custom_furniture/service-products:

Service products
----------------

Review the invoicing, project, purchase, and planning settings on each service before quoting it:

* Fixed-price services, such as :guilabel:`Initial Design Consultation` and **Final Inspection**,
  can use payment in advance.
* Time-based design services, such as **Concept Development** and **3D Renderings**, create tasks in
  the project selected by their configuration.
* Subcontracted design services, such as presentations and revisions, can create supplier orders as
  well as project tasks.
* Delivery, installation, and electrical or lighting services can create the **Field Service** app
  work.

The :guilabel:`Create on Order` settings determine whether a service creates a new customer project
or a task in a selected project, such as **3D Renderings**. Review those settings when adapting the
demonstration products; the product name alone does not determine the resulting records.

.. _industries/custom_furniture/furniture-and-materials:

Furniture and materials
-----------------------

Use manufactured products with bills of materials for workshop production. Purchased resale products
can include chairs or rugs. Components include panels and table legs, while consumables such as
bolts, finish, paint, and sandpaper can use the appropriate untracked product settings.

Configure vendor information and procurement routes for each product so order requirements create
the intended purchase or manufacturing work.

.. _industries/custom_furniture/quote-and-confirm-a-furniture-order:

Quote and confirm a furniture order
===================================

1. Create a quotation in the **Sales** app, select the customer, and add the furniture and services.
2. Select a quotation template when one matches the job.
3. Organize the quotation into sections. Use the section controls to hide component details or
   prices when the customer-facing offer should present the finished furniture as a whole.
4. Review quantities, prices, service settings, and the required dates.
5. Send the quotation and confirm the accepted order.

The **David Patel** demonstration order illustrates a complete furniture project. Its
:guilabel:`Customer Project Management` service creates a project from the configured template.
Design service lines create their configured tasks, and a service configured for subcontracting
creates the associated supplier order.

The template offsets task dates from the project's planned end. For a December 31 deadline,
:guilabel:`Review Customer Technical Information` is scheduled around December 1–2, about one month
before completion. Adapt the project dates and review the resulting task dates before assigning the
work.

Use :guilabel:`Plan Services` on the order to create shifts for services with planning roles. Review
the resulting project, tasks, purchase orders, and delivery before work begins.

.. _industries/custom_furniture/purchase-and-receive-materials:

Purchase and receive materials
==============================

If the delivery is waiting for products, open :menuselection:`Inventory --> Operations -->
Replenishment`. Select the required products and click :guilabel:`Order` to create procurement
through their configured purchase or manufacturing routes.

The demonstration order uses suppliers such as:

* **Jane Design** for subcontracted design work.
* **My Chairs Vendor** for conference chairs.
* **My Rug Vendor** for rugs ordered by area.
* **My Metal Vendor** for table legs.
* **My Wood Vendor** for oak panels.

Send the requests for quotation, confirm the agreed supplier orders, and validate the receipts when
the goods arrive. Review the delivery's availability after receiving the required products.

Use reordering rules to replenish stocked materials at the configured minimum quantities. Locations
and barcode operations can support a more detailed warehouse workflow when enabled.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

:doc:`Configure products and inventory tracking
<../../applications/inventory_and_mrp/inventory/product_management/configure/type>`

.. _industries/custom_furniture/organize-design-and-subcontracted-work:

Organize design and subcontracted work
======================================

Open the customer project and review task assignments, deadlines, and stages. Use activities and the
chatter to follow design discussions and approvals. Adapt project templates when recurring jobs
require the same design and review tasks.

Use the project's :guilabel:`Purchase` shortcut to review linked supplier orders. Open subcontracted
service orders, send them to the supplier, and confirm the agreed work. Keep the service's project
task current as the subcontractor delivers the design work.

:doc:`Prepare reusable project templates
<../../applications/services/project/project_management/project_templates>`

:doc:`Activities <../../applications/essentials/activities>`

.. _industries/custom_furniture/manufacture-the-furniture:

Manufacture the furniture
=========================

1. Open the manufacturing orders created for the customer order, or create an order for the required
   custom product.
2. Review its bill of materials, component quantities, and operations. Adapt them to the design.
3. Confirm the manufacturing order and click :guilabel:`Plan`.
4. Use :guilabel:`Allocation` to associate the production with the relevant sales order.
5. Review component availability and the production schedule before starting work.

:doc:`Manufacturing <../../applications/inventory_and_mrp/manufacturing>`

.. _industries/custom_furniture/workshop-instructions:

Workshop instructions
---------------------

Use the :guilabel:`Notes` field on the :guilabel:`Miscellaneous` tab to provide formatted production
instructions. Include the measurements, photographs, supporting documents, or Knowledge links needed
by the workshop. These instructions are available to operators in the **Shop Floor** app.

Review production in the manufacturing planning view. Adjust the schedule, assign operators, and
resolve missing components before the planned work.

:doc:`Shop Floor documentation
<../../applications/inventory_and_mrp/manufacturing/shop_floor/shop_floor_overview>`

.. _industries/custom_furniture/production-and-quality-checks:

Production and quality checks
-----------------------------

Operators use the **Shop Floor** app to follow work-center instructions and complete each operation.
Record the required checks before completing production.

The demonstration configuration includes a quality control point requesting a photograph for each
product. Add the required product photograph to the check and follow the remaining instructions. Use
an example photograph when exploring this workflow in the demonstration database.

:doc:`Configure production quality checks
<../../applications/inventory_and_mrp/quality/quality_management/quality_control_points>`

.. _industries/custom_furniture/deliver-and-install-the-furniture:

Deliver and install the furniture
=================================

Open the delivery in the **Inventory** app to review the products and quantities being sent to the
customer. Delivery and installation service products can also create the **Field Service** app
tasks.

For an installation task:

1. Review the customer, location, assigned team, and planned date.
2. Open the picking smart button for the products required by the task.
3. Review and validate the relevant transfer.
4. Carry out the installation and complete the worksheet.
5. Obtain the customer's signature and complete the task.

Use the inventory delivery workflow for orders that do not require a field-service installation.

.. _industries/custom_furniture/plan-staff-and-record-time:

Plan staff and record time
==========================

Use the **Planning** app to schedule project and field-service resources. Review workloads,
overlaps, and leave when assigning the work. Move shifts or assign a replacement when availability
changes.

Record design and installation time in the **Timesheets** app against the relevant task. Set the
employee's hourly cost on the employee record when labor costs need to appear in project
profitability. Review billable hours against the corresponding service lines.

:doc:`Timesheets <../../applications/services/timesheets>`

.. _industries/custom_furniture/invoice-and-review-the-project:

Invoice and review the project
==============================

Use the sales order's :guilabel:`Invoicing Schedule` to follow down payments and progress billing.
Prepare the remaining invoice according to the products' invoicing policies and the completed work.

The project overview brings together recorded time, purchases, sales, and profitability. Review that
information and the project status when deciding whether the job is ready for final billing or
whether tasks, supplier costs, or delivery work remain outstanding.

:doc:`Invoicing <../../applications/finance/accounting/customer_invoices>`

.. _industries/custom_furniture/go-further:
.. _industries/custom_furniture/additional-apps:

Additional apps
===============

Online orders, staff records, equipment servicing, and customer follow-up can support furniture
production:

* Use the **Website** app and the **eCommerce** app to present the furniture range and accept
  suitable products or requests online.
* Use the **Employees** app to maintain staff information and workshop skills.
* Use the **Helpdesk** app to follow customer questions and service requests after delivery.
* Use the **Maintenance** app to plan servicing for workshop machines and equipment.
* Use the **Accounting** app to reconcile payments and follow the financial results of furniture
  orders.
* Use the **Email Marketing** app, the **Social Marketing** app, the **SMS Marketing** app, and the
  **Marketing Automation** app to organize customer campaigns and follow-up.
* Use the **Events** app to manage showroom events and product presentations.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
