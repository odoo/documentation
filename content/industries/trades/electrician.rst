:industry_module: electrician
:knowledge_xmlid: electrician.welcome_article

.. _industries/electrician:

===========
Electrician
===========

The **Electrician** industry package helps electrical contractors manage customer inquiries,
quotations, and on-site work in Odoo. Customer requests, site visits, materials, and working time
stay connected as the team prepares an offer, schedules the work, and completes each job.

Electricians can keep site information, photographs, and job notes with an on-site intervention or
project task. Quotations describe the agreed work, inventory follows materials and tools, and
timesheets record labor and travel time. Customer discussions and service history provide context
for future visits and maintenance requests.

.. _industries/electrician/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Planning** app: Assign electricians and follow on-site work, worksheets, and service
  reports.
* The **Project** app: Organize job tasks and retain the related work and cost records.
* The **CRM** app: Follow new inquiries, customer requirements, and maintenance opportunities.
* The **Sales** app: Prepare quotations for electrical services, labor, and materials.
* The **Appointments** app: Offer service bookings according to the configured availability.
* The **Inventory** and **Purchase** apps: Follow supplies and tools, replenish materials, and
  record supplier costs.
* The **Timesheets** app: Record time against jobs and review billable work and labor costs.

.. _industries/electrician/follow-inquiries-and-quote-work:

Follow inquiries and quote work
===============================

Record incoming requests in the **CRM** app and qualify the required service, location, and timing.
Keep customer preferences and previous discussions with the opportunity, and schedule follow-up
activities for quotations or maintenance work.

Prepare a quotation in the **Sales** app with the relevant labor and materials. Use templates and
standard product prices for recurring jobs, and review acceptance activity to follow the offers.

The PDF quotation builder can present the customer-facing scope while a quotation calculator
supports the internal estimate of materials and labor. Use that calculation when detailed
component costs do not need to appear as separate customer lines.

.. seealso::
   - :doc:`Create quotations from opportunities
     <../../applications/sales/crm/acquire_leads/send_quotes>`
   - :doc:`Prepare PDF quotation layouts
     <../../applications/sales/sales/sales_quotations/pdf_quote_builder>`
   - :doc:`Configure quotation templates and calculations
     <../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/electrician/book-and-prepare-a-site-visit:

Book and prepare a site visit
=============================

Configure the service types, working hours, and resource availability in the **Appointments** app.
Provide the booking options to customers and configure the confirmation and reminder messages.

Create a field-service shift in the **Planning** app. Select the customer, assign an electrician,
and set the planned date. Check that the customer's contact has a valid address so the visit
appears on the map. Select a worksheet for the required checks, then publish the shift so the
electrician can sign in to the intervention.

Keep the job's instructions and required parts with its project task when task-based follow-up
is needed.

.. seealso::
   - :doc:`Configure appointment types
     <../../applications/productivity/appointments/appointment_types>`
   - :ref:`Plan an on-site intervention <planning/field-service/shifts>`

.. _industries/electrician/manage-materials-and-tools:

Manage materials and tools
==========================

Review material availability in the **Inventory** app before the job. Follow tool assignments,
receive supplier deliveries, and record returns after the visit. Use reordering rules for commonly
used materials when replenishment is configured.

The package adds a :guilabel:`Vendor Bills` button to project tasks linked to a sales order.
Use it to access the bills related to the work, and keep material costs associated with the
relevant job when reviewing profitability.

.. seealso::
   :doc:`Configure material replenishment
   <../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/electrician/complete-the-electrical-job:

Complete the electrical job
===========================

1. Open the assigned intervention in the **Planning** app and review the site instructions.
2. Click :guilabel:`Sign In` to start the intervention.
3. Add photographs and notes, and complete the required worksheet or checklist.
4. Record the materials used if the field-service :guilabel:`Products` feature is enabled.
5. Click :guilabel:`Complete`. When customer reports are enabled, review the generated report and
   collect the customer's signature.

Starting and completing the intervention updates its recorded duration. For time-based billing,
assign an employee and link the shift to a billable project with timesheets enabled. Record any
additional job or travel time tracked on project tasks in the **Timesheets** app, following the
configured service invoicing policy.

Customer ratings on project tasks, recorded timesheets, and material costs provide complementary
information when reviewing service performance and job profitability.

.. seealso::
   - :doc:`Record and bill on-site interventions
     <../../applications/services/planning/field_service>`
   - :doc:`Record and review timesheets <../../applications/services/timesheets>`

.. _industries/electrician/organize-follow-up-and-recurring-work:

Organize follow-up and recurring work
=====================================

Keep customer communication in the chatter so later visits can refer to the service history.
Follow warranty information, post-service requests, and maintenance opportunities with activities
and reminders.

.. tip::
   Use project task templates for recurring jobs and include the required checklists. Group visits by
   location, leave room for emergency work, and keep the calendar current. Before-and-after
   photographs and clear job notes help the team prepare subsequent visits.

.. _industries/electrician/go-further:
.. _industries/electrician/additional-apps:

Additional apps
===============

Online inquiries, appointment messages, and technical records can complement electrical services:

* Use the **Website** app to present electrical services and collect customer requests.
* Use the **SMS Marketing** app to send configured service and promotional messages.
* Use the **Documents** app to organize manuals, warranties, and service records.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
