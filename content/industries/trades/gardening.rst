:industry_module: gardening
:knowledge_xmlid: gardening.welcome_article

.. _industries/gardening:

=========
Gardening
=========

The **Gardening** industry package helps gardening and landscaping businesses manage customer
requests, quotations, site work, materials, labor time, and project billing in Odoo. It supports
garden design and installation projects as well as smaller mowing, pruning, and maintenance visits.

Use the package for garden design and installation projects as well as smaller maintenance visits.
Tasks, schedules, and costs stay linked to the work, giving the team a shared view of what is ready
and what still needs attention.

.. _industries/gardening/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app and the **Contacts** app: Follow customer requests and maintain customer and
  vendor information.
* The **Sales** app: Quote materials, labor, travel, and other gardening services.
* The **Project** app: Organize project tasks and follow progress and profitability.
* The **Inventory** app and the **Purchase** app: Check materials, arrange deliveries, and order
  supplies.
* The **Planning** app: Schedule on-site interventions and assign the gardening team.
* The **Timesheets** app: Record labor and travel time against the work.
* The **Invoicing** app: Create down-payment, progress, and final invoices.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/gardening/collect-gardening-requests:

Collect gardening requests
==========================

Create an opportunity in the **CRM** app when a prospective customer calls or discusses a job.
Configure the CRM email address for incoming requests; the source example uses
`info@my-gardening-business.com <mailto:info@my-gardening-business.com>`__.

When the **Website** app is configured, set its contact form to create CRM opportunities. Schedule
follow-up activities and create the customer's record in the **Contacts** app when preparing an
offer.

:doc:`Record incoming gardening requests <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/gardening/prepare-the-quotation:

Prepare the quotation
=====================

Create a quotation from the opportunity. Include the materials, labor hours, travel, and other
services with their prices, discounts, units, and taxes. Create frequently used products in advance
to reuse them in later quotations.

Use the quotation calculator when an order line needs a spreadsheet-based calculation, such as a
combined material and labor estimate. Keep the customer-facing quotation at the appropriate level of
detail.

Email the quotation with its PDF and online acceptance link. Customer replies stay in the chatter
alongside revisions and other discussions. Confirm the accepted quotation as a sales order.

:doc:`Create and send quotations <../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/gardening/organize-the-project:

Organize the project
====================

For products configured to create a project, confirming the quotation creates a project from the
associated template. The demonstration template includes **Architect**, **Down Payment**,
**Planification**, **Work**, and :guilabel:`Receipt` tasks.

Adapt the template to the gardening business's workflow. Assign tasks and use the Kanban stages to
follow design, preparation, installation, and completion.

Use the sliders icon to configure the project overview. Depending on the installed apps, the
overview can include tasks, the dashboard, timesheets, planning, sales orders, invoices, purchases,
warehouse deliveries and returns, bills of materials, manufacturing orders, and analytic items. Add
filtered views when a particular part of the project needs regular follow-up.

:doc:`Prepare gardening project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/gardening/arrange-materials:

Arrange materials
=================

Check the required goods and their available quantities in the **Inventory** app. Sales-order routes
determine which deliveries or replenishment records are created.

If more materials are needed, create a supplier request in the **Purchase** app. Maintain vendor
details in the **Contacts** app and add warnings for constraints such as a minimum order for free
transport.

Set the analytic distribution on purchased materials to the relevant project so the cost is included
in its financial information. Confirm the purchase and process the receipt when the materials
arrive.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/gardening/schedule-and-record-on-site-work:

Schedule and record on-site work
================================

Use field-service shifts in the **Planning** app to organize site visits and assign the gardening
team. Set when and where each employee works, then review conflicts, workload, leave, and
replacements.

Record time on the project in the **Timesheets** app. Set the employee's hourly cost on the employee
form so time entries contribute to project-cost reporting.

For smaller jobs, such as mowing or pruning, create a field-service shift directly in the
**Planning** app. Assign the customer and employees, link the relevant sales order, and publish the
shift. Record the materials used and time spent, then bill those items according to their product
configuration and invoicing policy. Keep any associated project tasks for preparation and follow-up.

:doc:`Timesheets <../../applications/services/timesheets>`

:doc:`Field Service <../../applications/services/planning/field_service>`

.. _industries/gardening/invoice-progress-and-completion:

Invoice progress and completion
===============================

Create a down-payment invoice from the sales order when an advance payment is part of the agreement.
Schedule :guilabel:`Invoicing Schedule` activities for the planned intermediate invoices.

Before a progress invoice, record the project status in the **Project** app. Review time spent,
purchased materials, sold materials, and the resulting profitability information.

Create the invoice according to each product's invoicing policy. For products invoiced on delivered
quantities, update the relevant delivery or service records before invoicing. Deduct previous down
payments when creating the final invoice.

:doc:`Activities <../../applications/essentials/activities>`

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/gardening/go-further:
.. _industries/gardening/additional-apps:

Additional apps
===============

Recurring garden care, tool servicing, and employee skills can support the team between larger
installation projects:

* Use the **Subscriptions** app to manage recurring gardening services and their renewals.
* Use the **Employees** app to record skills and choose staff for specialist gardening work.
* Use the **Maintenance** app to follow servicing for gardening tools and equipment.
* Use the **Website** app to present completed gardens and collect new project inquiries.
* Use the **Accounting** app to manage payment reminders, vendor bills, bank synchronization, and
  reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Subscriptions <../../applications/sales/subscriptions>`

:doc:`Employees <../../applications/hr/employees>`

:doc:`Create equipment maintenance requests
<../../applications/inventory_and_mrp/maintenance/maintenance_requests>`

:doc:`Collect gardening requests through website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

:doc:`Accounting <../../applications/finance/accounting>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
