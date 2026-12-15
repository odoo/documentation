:industry_module: catering
:knowledge_xmlid: catering.welcome_article

.. _industries/catering:

========
Catering
========

The **Catering** industry package helps catering businesses manage event quotations, preparation
projects, supplies, staff shifts, and invoicing in Odoo. It connects the customer's plans with the
work needed to deliver a coordinated service on the event day.

Teams can discuss menus and tastings with customers, prepare quotations from reusable templates, and
turn approved orders into event projects. Purchasing and delivery records organize supplies for the
workshop or venue, while the **Planning** app assigns staff to the roles needed for each event.
Customer discussions, preparation tasks, and costs stay connected, giving the team a shared view
from the first inquiry through the final invoice.

.. _industries/catering/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow event inquiries, customer discussions, and tasting appointments.
* The **Sales** app: Prepare menu quotations, optional products, and confirmed catering orders.
* The **Project** app: Create event projects from templates and follow preparation tasks and
  profitability.
* The **Purchase** app: Order food, supplies, and services for the workshop or event venue.
* The **Inventory** app: Follow workshop receipts and deliveries to the venue.
* The **Planning** app: Assign event shifts to staff by role and availability.
* The **Invoicing** app: Prepare full invoices, down payments, and other agreed billing stages.
* The **Website** app: Present catering services and collect inquiries through a contact form.

.. _industries/catering/prepare-catering-quotations:

Prepare catering quotations
===========================

Website quotation requests create opportunities in the **CRM** app. Inquiries received through a
contact's email can also create opportunities. Use the chatter to discuss the customer's
requirements and organize preparation steps such as menu tastings.

Quotation templates and the :guilabel:`Catalog` help prepare the offer and add products to its
sections. After approval, the confirmed order creates a project for the event.

.. _industries/catering/example-sarah-davis-s-event:

Example: Sarah Davis's event
----------------------------

1. Open Sarah Davis's opportunity in the demonstration data. Create it manually if the inquiry has
   not already generated one.
2. Discuss the event in the chatter. Use an email template when sharing the catalog.
3. Schedule a food-tasting meeting. Meeting templates can supply the location and email reminders.
4. Create the quotation from a template. Use section settings to hide detailed prices or item
   composition when appropriate.
5. Mark optional products in the sections so the customer can choose them from the live quotation
   before signing.
6. Send the quotation and confirm it when the customer approves it online.

.. note::
   Configure the quotation's products as services when confirmation should not create automatic
   deliveries. Use the PDF quotation builder to prepare the customer-facing offer.

:doc:`Create quotations from opportunities <../../applications/sales/crm/acquire_leads/send_quotes>`

:doc:`Configure quotation templates <../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/catering/plan-event-projects:

Plan event projects
===================

Use project templates to include the preparation tasks needed for each type of event.

.. _industries/catering/create-a-project-template:

Create a project template
-------------------------

1. Create a project in the **Project** app and set its :guilabel:`Plan Date`, for example December
   1–31.
2. Define the stages and standard tasks.
3. Set each task's :guilabel:`Plan Date`, for example December 1–2 for an early preparation task.
4. Open the project's gear menu and select :guilabel:`Convert to Template`.
5. Use :guilabel:`Edit Properties` from a project or task's gear menu to add the text, image, and
   document fields needed for the event.

The template dates establish relative deadlines. In this example, a task planned for December 1–2
falls approximately one month before the template's end date. Projects created from the template use
that relative timing to schedule the task against the new event date.

.. _industries/catering/create-projects-from-sales-orders:

Create projects from sales orders
---------------------------------

The demonstration **1 Day Wedding** service creates a project from the **1 Day B2C Project**
template when the order is confirmed. The order's delivery date matches the last date of the
generated project so the task dates stay aligned.

Services such as **Custom Menu Design** use :guilabel:`Create Task` to add a corresponding task to
the project. Open Sarah Davis's sales order to review this setup.

The project's top bar gives access to invoices, purchases, time tracking, and planning. Use its
dashboard to review profitability alongside event preparation.

:doc:`Create and reuse project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/catering/purchase-and-deliver-event-supplies:

Purchase and deliver event supplies
===================================

Record the supplies moving from vendors to the workshop, directly to the event, or from the workshop
to the venue. The related operations provide a checklist of receipts and deliveries for the event
project.

.. _industries/catering/supplier-to-workshop:

Supplier to workshop
--------------------

1. Create a purchase order from the project.
2. Add the products needed for preparation or storage at the workshop.
3. Confirm the order to generate the workshop receipt.
4. Review and validate the receipt when the products arrive.

.. _industries/catering/supplier-to-event-venue:

Supplier to event venue
-----------------------

For beverages or rented equipment delivered directly to the venue:

1. Create the venue as a contact with its delivery address.
2. Create a purchase order from the project and add the products.
3. Select :guilabel:`Dropship Delivery` and the venue address.
4. Confirm the order and follow the dropship operation to the venue.

.. _industries/catering/workshop-to-event-venue:

Workshop to event venue
-----------------------

1. Click :guilabel:`From WH` in the project's top bar to create a delivery.
2. Select the event venue as the destination.
3. Add the food, equipment, and other products to be delivered.
4. Mark the delivery as :guilabel:`To Do` and follow its completion.

.. note::
   The example uses goods without inventory tracking as a checklist. Enable product tracking
   when the business needs stock quantities, and review the Inventory documentation for that
   configuration.

:doc:`Configure products and inventory tracking
<../../applications/inventory_and_mrp/inventory/product_management/configure/type>`

.. _industries/catering/schedule-event-staff:

Schedule event staff
====================

Prepare the resources and roles in the **Planning** app before assigning event shifts.

.. _industries/catering/staff-and-role-configuration:

Staff and role configuration
----------------------------

* Create employee resources for planning. An employee record and an Odoo user account are separate
  records.
* Set each employee's hourly cost when tracking labor costs.
* Define roles such as waiter, maître d'hôtel, and kitchen porter, then assign the relevant roles to
  employees.
* Create shift templates for common assignments.

.. _industries/catering/event-shifts:

Event shifts
------------

1. Open the **Planning** app from the project's top bar.
2. Select the event dates and create the required shifts.
3. Assign employees and review overlapping shifts across simultaneous events.
4. Publish and send the schedule so employees receive their shift details by email.

.. tip::
   In the demonstration data, extend the displayed range by 40 days to see existing and unassigned
   shifts. Hold **Ctrl** while dragging a shift to duplicate it.

For more detailed scheduling, configure service products to generate shifts, use :guilabel:`Auto
Plan` to assign available resources, and include material resources in the event plan.

:doc:`Planning <../../applications/services/planning>`

.. _industries/catering/invoice-catering-events:

Invoice catering events
=======================

Set the customer's payment terms on the sales order. Create the invoice from the order according to
the agreed billing stage, such as a down payment, partial invoice, or final invoice.

Review and manage the resulting invoices in the **Invoicing** app.

:doc:`Invoicing <../../applications/finance/accounting/customer_invoices>`

.. _industries/catering/present-catering-services-online:

Present catering services online
================================

Use the **Website** app to present menus and services and provide the information needed for an
inquiry. Configure the contact form to create an opportunity in the **CRM** app when a customer
submits a request.

:doc:`Collect inquiries with website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

.. _industries/catering/go-further:
.. _industries/catering/additional-apps:

Additional apps
===============

Event feedback, signed agreements, and kitchen production can complement catering projects:

* Use the **Accounting** app to reconcile event payments and review costs and financial records.
* Use the **Surveys** app to collect customer feedback after an event.
* Use the **Documents** app and the **Sign** app to organize event agreements and obtain signatures.
* Use the **Manufacturing** app to organize recipes and raw-material stock for kitchen production.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

Related resources:

* :doc:`Accounting <../../applications/finance/accounting>`
* :doc:`Survey <../../applications/marketing/surveys>`
* :doc:`Document <../../applications/productivity/documents>`
* :doc:`Sign <../../applications/productivity/sign>`
* :doc:`Manufacturing <../../applications/inventory_and_mrp/manufacturing>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
