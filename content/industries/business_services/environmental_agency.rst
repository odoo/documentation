:industry_module: environmental_agency
:knowledge_xmlid: environmental_agency.welcome_article

.. _industries/environmental_agency:

====================
Environmental agency
====================

The **Environmental Agency** industry package helps environmental consultancies manage client
inquiries, specialist projects, consulting time, reports, and billing in Odoo. It supports services
such as environmental strategy, carbon assessment, and ESG reporting.

Teams can organize client tasks and documents, record consulting time, and offer appointment
booking. The ESG tools also provide a way to follow the agency's own emissions and workforce
indicators, connecting operational records with the initiatives chosen to address them.

.. _industries/environmental_agency/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow organizations interested in environmental consulting and record their
  requirements.
* The **Sales** app: Quote strategy, carbon-assessment, and ESG-reporting services.
* The **Project** app: Organize client engagements, tasks, deadlines, and assigned specialists.
* The **Documents** app: Keep client reports, working files, and reference material with the
  project.
* The **Timesheets** app: Record consulting work and prepare time-based billing.
* The **Website** app and the **Appointments** app: Present services and offer discovery calls or
  consultation bookings.
* The **ESG** app: Follow the agency's environmental and social indicators and its improvement
  initiatives.

.. _industries/environmental_agency/follow-consulting-inquiries:

Follow consulting inquiries
===========================

Create an opportunity in the **CRM** app for the prospective organization and assign it to the
responsible consultant. Record requirements from calls, meetings, and emails, then schedule the next
activity.

The demonstration pipeline uses stages such as :guilabel:`New`, :guilabel:`Internal Analysis`,
:guilabel:`Qualified`, :guilabel:`Proposal`, and :guilabel:`Won`. Move the opportunity as
discussions progress and prepare a quotation for services such as strategy, carbon assessment, or
ESG reporting in the **Sales** app.

Confirm the agreed offer and review the project records created by its configured service products.

.. _industries/environmental_agency/organize-a-client-engagement:

Organize a client engagement
============================

Create a project in the **Project** app, such as **Client X – ESG Reporting**, or open the project
created from the sales order. Add the required tasks, assign the specialists, and set deadlines.

Use stages such as :guilabel:`To Do`, :guilabel:`In Progress`, and :guilabel:`Done` to follow the
work. A carbon-footprint analysis can include tasks to collect emissions data, evaluate resource
consumption, and prepare the initial report. Group the tasks around agreed milestones when useful
for delivery.

Open the project's :guilabel:`Documents` shortcut to maintain its working folder. Keep client
reports, supporting data, and regulatory reference material with the engagement, and share the
appropriate files with the customer.

.. _industries/environmental_agency/record-and-invoice-consulting-time:

Record and invoice consulting time
==================================

Use the task's timer or enter time manually in the **Timesheets** app. Select the correct project
and task so the work is associated with the client engagement.

Review entries from the project's timesheet smart button. For time-based services, associate the
timesheets with the relevant sales-order line and prepare the invoice for the billable work. Review
the invoice, then send it to the customer.

Use reporting categories or tasks to distinguish work such as strategy development and carbon
calculations when reviewing consulting costs and workload.

.. _industries/environmental_agency/offer-consultation-bookings:

Offer consultation bookings
===========================

Configure appointment types such as **Discovery Call** or **Advanced ESG Strategy Demo** in The
**Appointments** app. Set the consultants' availability and the available slots, then share the
booking link or add it to the website.

Configure confirmation and reminder messages, and review booked consultations in the team's calendar
before the meetings.

.. _industries/environmental_agency/follow-the-agency-s-esg-indicators:

Follow the agency's ESG indicators
==================================

The **ESG** app connects the company's operational data with environmental and workforce indicators.
Use these records for the agency's own reporting, alongside the client consulting projects.

.. _industries/environmental_agency/emissions-and-source-data:

Emissions and source data
-------------------------

1. Open :menuselection:`ESG --> Configuration --> Source Databases` and import a suitable source,
   such as ADEME.
2. Review the emission factors needed for the agency's activities.
3. Assign factors to the relevant vendor bill lines and other recorded activity data.
4. Review the reporting period and the resulting carbon-footprint report.

The calculation produces emissions estimates from the activity data and factors selected. Review
missing factors and the units used by the source records before interpreting the results.

.. _industries/environmental_agency/emission-factor-assignment:

Emission-factor assignment
--------------------------

Open :menuselection:`ESG --> Configuration --> Emission Factors`, select the factor, and add a rule
in :guilabel:`Assignations` for the relevant product, partner, or account. All criteria entered on a
rule must match the transaction for that rule to apply.

For example, an assignment for the **Wooden Chair** product can apply the appropriate office-chair
factor to its purchases. Review the factor and product units before relying on the resulting
estimate.

.. _industries/environmental_agency/workforce-indicators:

Workforce indicators
--------------------

Maintain the relevant employee information, including gender, department, leadership level,
location, and contract information. Pay-gap calculations also use wages from Payroll contracts.

Open :menuselection:`ESG --> Measure --> Sex Parity / Pay Gap` and group the data by the relevant
workforce dimensions to review the company's indicators.

.. _industries/environmental_agency/improvement-initiatives:

Improvement initiatives
-----------------------

Use :menuselection:`ESG --> Act --> Initiatives` to organize the selected actions as projects and
tasks. Assign responsible people, set deadlines, and follow progress. The effect on reported
emissions appears when the changes are reflected in the operational data.

See the :doc:`ESG documentation <../../applications/finance/esg>` for the detailed setup.

.. seealso::
   :doc:`Configure consultation types and availability
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/environmental_agency/go-further:
.. _industries/environmental_agency/additional-apps:

Additional apps
===============

Stakeholder data collection, training events, signed agreements, and consulting finances can support
the agency:

* Use the **Surveys** app to collect structured information from clients, suppliers, and other
  partners.
* Use the **Events** app to organize sustainability workshops, conferences, and training sessions.
* Use the **Sign** app to obtain signatures on consulting agreements and commitments.
* Use the **Accounting** app to reconcile consulting fees and follow expenses and financial reports.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
