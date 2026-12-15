:industry_module: handyman
:knowledge_xmlid: handyman.welcome_article

.. _industries/handyman:

=================
Handyman services
=================

The **Handyman Services** industry package helps handyman businesses manage service requests,
estimates, technician schedules, materials, job records, and billing in Odoo. It connects short
maintenance visits and larger jobs with the customer’s requirements, site work, and costs.

Use the package to organize technician schedules, keep job notes and photos, and follow time and
material costs. The same records support customer follow-up and billing when the work is finished.

.. _industries/handyman/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Collect service requests and follow quotations and customer relationships.
* The **Sales** app: Prepare estimates for labor, materials, and common services.
* The **Appointments** app: Offer online booking times for service visits.
* The **Project** app and the **Planning** app: Organize job tasks, field-service interventions, and
  technician schedules.
* The **Inventory** app and the **Purchase** app: Follow tools and materials and order supplies.
* The **Timesheets** app: Record service and travel time for billing and cost analysis.

Use a separate `Odoo trial database <http://Odoo.com/trial>`__ to explore example jobs.

.. _industries/handyman/follow-service-requests:

Follow service requests
=======================

Record and qualify incoming requests in the **CRM** app. Keep the customer's requirements, history,
and preferences on the opportunity or contact. Schedule activities for estimate follow-up and later
maintenance reminders, and use the pipeline to follow the open work.

:doc:`Record incoming service requests <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/handyman/prepare-estimates:

Prepare estimates
=================

In the **Sales** app, create the quotation with the required labor, materials, and other charges.
Use standard products and prices for common services and a detailed estimate for larger jobs.

The quotation calculator can calculate the material cost behind an offer without showing every
component on the customer-facing quotation. Send the estimate and follow its acceptance through the
sales records and reports.

:doc:`Create and send service quotations
<../../applications/sales/sales/sales_quotations/create_quotations>`

`Quotation calculator presentation
<https://www.odoo.com/fr_FR/event/odoo-experience-2024-4662/track/revolutionizing-sales-quotations-unleashing-the-power-of-the-quote-calculator-6627>`__

.. _industries/handyman/schedule-visits:

Schedule visits
===============

Create appointment types for the services offered in the **Appointments** app. Set working hours and
availability, publish the booking options, and configure confirmation and reminder messages.

Use the **Planning** app to create the job shifts and assign technicians. Consider their skills,
location, and availability when assigning work. Group nearby jobs where practical and leave
appropriate travel and contingency time between visits.

:doc:`Planning <../../applications/services/planning>`

.. _industries/handyman/complete-on-site-work:

Complete on-site work
=====================

Use tasks in the **Project** app to record job instructions, assignments, materials, and completion.
Use field-service shifts in the **Planning** app for the on-site intervention, linked to the
customer and sales order. Create templates and checklists for recurring services, and keep standard
procedures available to the technicians.

Add detailed notes and before-and-after photos. Record the parts used and prepare the work order or
completion report. Keep customer messages, warranty information, and any required follow-up with the
job.

The package provides a :guilabel:`Vendor Bills` button on sales-linked project tasks for job-related
costs. Record material purchases against the work so they contribute to its budget information.
Review those costs alongside timesheets and the task's client rating.

.. _industries/handyman/manage-tools-and-supplies:

Manage tools and supplies
=========================

In the **Inventory** app, follow tools, materials, and their recorded movements. Use locations or
transfer records to follow equipment issued to technicians. Process receipts and returns as goods
move.

Add vendors and reordering rules for common supplies, then review the resulting requests in The
**Purchase** app. Confirm the orders and record the received quantities.

:doc:`Configure storage locations
<../../applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/use_locations>`

.. _industries/handyman/record-time-and-follow-completion:

Record time and follow completion
=================================

Use the **Timesheets** app to log service and travel time against the job. Review technician time
and costs when assessing productivity and profitability.

For services billed by time, link the timesheets to the appropriate sales-order item and invoice the
recorded quantities according to its invoicing policy. After completion, schedule any maintenance
follow-up and request a customer rating or review.

:doc:`Timesheets <../../applications/services/timesheets>`

.. seealso::
   :doc:`Record field-service work and customer reports
   <../../applications/services/planning/field_service>`

.. _industries/handyman/go-further:
.. _industries/handyman/additional-apps:

Additional apps
===============

Publishing the service range, following up after visits, and keeping warranty documents can support
the business between jobs:

* Use the **Website** app to present services and link to online booking.
* Use the **SMS Marketing** app to send messages to selected customers about service follow-up.
* Use the **Documents** app to store warranties, equipment manuals, and customer documents.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
