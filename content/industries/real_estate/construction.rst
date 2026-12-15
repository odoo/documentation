:industry_module: construction
:knowledge_xmlid: construction.welcome_article

.. _industries/construction:

====================
Construction builder
====================

The **Construction Builder** industry package helps construction businesses manage customer
quotations, site work, materials, project records, and invoicing in Odoo. It connects the offer and
worksite with the people and supplies needed from the first inquiry through project delivery.

Teams can prepare quotations for materials and services, organize site documents, purchase supplies,
and plan the work. Tasks and timesheets follow what has been completed, while down payments,
milestones, and delivered quantities support the agreed billing schedule.

.. _industries/construction/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow construction inquiries, customer discussions, and quotation opportunities.
* The **Sales** app: Prepare estimates, additional-work quotations, and the agreed billing schedule.
* The **Project** app: Organize construction tasks, site updates, and project profitability.
* The **Documents** app: Keep plans, permits, contracts, and site instructions with the project.
* The **Purchase** app and the **Inventory** app: Order materials, receive deliveries, and
  coordinate stock for worksites.
* The **Planning** app: Schedule employees, subcontractors, and equipment.
* The **Timesheets** app: Record work against project tasks and follow billable hours.
* The **Invoicing** app: Prepare down payments, progress invoices, and final invoices.
* The **Helpdesk** app: Follow customer issues during and after construction.

Construction Builder provides the core construction workflow described on this page. The
:doc:`Construction Developer <construction_developer>` package includes these features and adds
detailed bill-of-materials estimates, worksite replenishment, and progress reporting.

.. _industries/construction/prepare-construction-quotations:

Prepare construction quotations
===============================

Collect inquiries through email, website forms, or calls in the **CRM** app. Use the team's email
alias to create opportunities, and keep requirements, activities, and customer messages in the
chatter.

Create a quotation from the opportunity in the **Sales** app. Add the relevant products, quantities,
prices, and discounts, or select a quotation template. Templates organize the work into sections and
provide a starting point for recurring types of construction work.

Send the quotation by email with its PDF or share the online quotation for customer review and
approval. Customer replies are recorded in the chatter. Confirm the accepted quotation to create the
sales order and the associated project records.

:doc:`Create quotations from opportunities <../../applications/sales/crm/acquire_leads/send_quotes>`

:doc:`Configure quotation and section templates
<../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/construction/section-templates:

Section templates
-----------------

Use section templates to quote a combination of materials and labor as one construction activity.
For example, a template for one square meter of work can include its material quantities and labor
requirements.

1. Add a section to the draft quotation and select a template, such as **Brick Wall Partition**,
   **High End Parquet Flooring**, or **Commercial Cooking Hub**.
2. Review the products and quantities within the section.
3. Change the section's :guilabel:`Quantity` to scale its materials and labor to the required work.
4. Review the resulting quantities and prices before sending the quotation.

.. _industries/construction/quotation-calculator:

Quotation calculator
--------------------

The **Renovation Project** template includes a spreadsheet calculator for estimating labor, project
follow-up, and purchasing costs.

1. Open the calculator from the quotation's smart button.
2. Enter the labor requirements for the relevant products.
3. Review the calculated labor, project follow-up, and purchasing amounts.
4. Save the calculator to update the **Labour & Project Follow-up** quotation line.

Adapt the spreadsheet calculator to the company's estimation method when required.

`Quotation calculator presentation <https://www.odoo.com/blog/business-hacks-1/
odoos-quote-calculator-1643>`__

.. _industries/construction/additional-work:

Additional work
---------------

Open :guilabel:`Sales Orders` from the project and create a quotation for agreed extras. Confirm it
and associate the order with the existing project so the additional scope remains with the site
work.

.. important::
   For an order linked to an existing project, avoid a service product configured to create a
   new project on confirmation. Review the service product's project settings before confirming.

.. _industries/construction/tax-treatment:

Tax treatment
-------------

Use a fiscal position when the project qualifies for a different tax treatment under the applicable
rules. Configure the mapping with the accountant before applying it to customer orders.

1. Open :menuselection:`Invoicing --> Configuration --> Fiscal Positions` and create the fiscal
   position for the relevant country.
2. Create or select the replacement taxes with the appropriate localization and amounts.
3. Add the tax mappings, selecting the original taxes in :guilabel:`Replaces`.
4. Review the label, country, and tax group in :guilabel:`Advanced Options`.
5. Assign the fiscal position in the customer's :guilabel:`Sales & Purchase` tab in the **Contacts**
   app.

:doc:`Fiscal positions <../../applications/finance/accounting/taxes/fiscal_positions>`

.. _industries/construction/organize-project-work-and-records:

Organize project work and records
=================================

A service such as :guilabel:`Project Management` creates a project from its configured template when
the order is confirmed. The template includes tasks such as architect coordination, the down
payment, planning, and work receipt. Other service products can create additional tasks.

Review the created tasks, adapt their dates and assignments, and add work specific to the site. Use
the project's overview and shortcuts to follow tasks, timesheets, planning, and documents. Record
project updates to share progress with the team.

:doc:`Prepare project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/construction/project-documents:

Project documents
-----------------

Store blueprints, contracts, permits, instructions, and subcontractor agreements in the
**Documents** app. The project template can provide a folder structure for new projects. Use the
chatter for the discussions that accompany those records.

Request missing files, update document versions, and limit access to the people who need each
folder. Keep the site team informed when instructions or plans change.

:doc:`Documents <../../applications/productivity/documents>`

.. _industries/construction/follow-costs-and-margin:

Follow costs and margin
-----------------------

Use the project's margin information to compare recorded costs and revenue. Review the related
purchases and recorded time when following the construction work's financial progress.

.. _industries/construction/purchase-and-supply-materials:

Purchase and supply materials
=============================

Use the **Inventory** app to review available stock, reservations, replenishment needs, and
transfers. Create requests for quotation in the **Purchase** app, compare supplier prices, and
confirm the agreed orders. Set the project's analytic distribution on purchases to associate their
costs with the construction work.

:doc:`Configure reordering rules
<../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/construction/warehouse-replenishment:

Warehouse replenishment
-----------------------

The warehouse manager can review the forecast from :guilabel:`Replenishment` to see material
consumption over the coming months. Select the required quantities and click :guilabel:`Order` to
create or update supplier requests. Group requirements across worksites when arranging bulk
purchases.

.. _industries/construction/schedule-and-record-site-work:

Schedule and record site work
=============================

Use the **Planning** app to schedule employees, subcontractors, and equipment. Set resource roles
and availability, use automatic assignment where configured, and review overlaps before sharing the
schedule. Notify the assigned people of their shifts and subsequent changes.

:doc:`Planning <../../applications/services/planning>`

.. _industries/construction/timesheets:

Timesheets
----------

1. Open :menuselection:`Timesheets --> My Timesheets`.
2. Add a line for the project and task.
3. Record the time worked in the daily grid.
4. Submit the entries for review when timesheet approval is part of the workflow.

Managers can enter work for an employee from :guilabel:`All Timesheets`, selecting the employee,
project, and task and filling in the weekly grid. Review reports by employee, project, task, or
billing type to compare the recorded time with the planned work.

For a timesheet-based sales line, compare its ordered :guilabel:`Quantity` with the time recorded as
:guilabel:`Delivered`. The project's shortcuts provide access to its related timesheets.

:doc:`Timesheets <../../applications/services/timesheets>`

.. _industries/construction/invoice-construction-work:

Invoice construction work
=========================

Open the sales order to invoice completed work, reached milestones, or other amounts due under the
agreement. Use :guilabel:`Invoicing Schedule` to follow down payments and progress invoices.

:ref:`Invoice sales orders <accounting/invoice/invoice-from-sales>`

.. _industries/construction/fixed-price-services:

Fixed-price services
--------------------

Invoice the agreed down payment or progress amounts, then invoice the remaining balance when the
work is complete. Include the payment terms in the invoice footer. Create tasks when planning and
cost tracking are needed for the service.

The demonstration order **S00001 - Martinez / Wall Masonry** illustrates this approach.

.. _industries/construction/services-billed-from-timesheets:

Services billed from timesheets
-------------------------------

These service products create tasks and use recorded time for billing. Review the task timesheets
and prepare the invoice from the sales order. The demonstration order **S00002 - Davis / Guest House
Renovation** provides an example.

To require manager approval before billing, open :menuselection:`Timesheets --> Configuration -->
Settings` and select :guilabel:`Validated timesheets only` under :guilabel:`Billing` for the
:guilabel:`Invoicing Policy` setting. Otherwise, the configured workflow can invoice recorded time
before validation.

.. _industries/construction/milestone-based-services:

Milestone-based services
------------------------

1. Enable :guilabel:`Milestones` in the project's settings.
2. Open :guilabel:`Milestones` from the project and create the agreed milestones.
3. Display the :guilabel:`Milestone` column in the task list.
4. Assign tasks to a milestone, selecting several tasks together when needed.
5. Mark the milestone as reached when its work is complete.
6. Invoice the corresponding delivered sales-order lines.

Enable milestones on project templates when the same billing structure is reused.

.. _industries/construction/services-with-manual-delivery-quantities:

Services with manual delivery quantities
----------------------------------------

Update the sales-order line's delivered quantity to reflect the agreed progress, such as the work
completed during the month. Prepare the invoice from that delivered quantity.

.. _industries/construction/consolidated-invoices:

Consolidated invoices
---------------------

From the project's :guilabel:`Sales Orders`, select the orders to bill together and click
:guilabel:`Create Invoices`. Keep the consolidated-invoice option selected to combine compatible
orders in a draft invoice. Review the draft before posting and sending it.

.. _industries/construction/follow-customer-issues:

Follow customer issues
======================

Use the **Helpdesk** app to collect and assign customer requests during or after construction. An
email alias, such as ``help@company-domain.example``, can create tickets from incoming messages. Use
ticket priorities, activities, and the customer portal to follow the response and resolution.

.. tip::
   Keep quotation and project templates current, review material availability and task dates,
   and record time as work progresses. Project documents and cost dashboards help the team use
   the same plans and follow the financial effect of changes.

:doc:`Helpdesk <../../applications/services/helpdesk>`

.. _industries/construction/go-further:
.. _industries/construction/additional-apps:

Additional apps
===============

Staff qualifications, equipment upkeep, signed agreements, and financial reporting can support site
work:

* Use the **Employees** app to maintain staff skills and certification records.
* Use the **Fleet** app to follow company vehicles, equipment records, and maintenance costs.
* Use the **Website** app to present completed projects, describe construction services, and collect
  inquiries.
* Use the **Accounting** app to reconcile customer payments and supplier bills and review financial
  reports.
* Use the **Sign** app to obtain signatures on construction contracts and related agreements.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
