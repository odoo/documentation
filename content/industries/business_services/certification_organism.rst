:industry_module: certification_organism
:knowledge_xmlid: certification_organism.welcome_article

.. _industries/certification_organism:

=======================
Audit and certification
=======================

The **Audit and Certification** industry package helps audit and certification organizations manage
customer inquiries, auditor schedules, inspection records, reports, and billing in Odoo. It connects
the website request and quotation with the on-site worksheet, customer portal, and invoice.

Teams can prepare a form for each type of certification, schedule auditors by availability and
location, and keep customer messages with the task. Completed reports remain available through the
portal, while customer ratings and project reporting help review the service. The same records
support both day-to-day interventions and a broader view of workload and profitability.

.. _industries/certification_organism/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app and the **CRM** app: Collect certification inquiries and follow customer
  opportunities.
* The **Sales** app: Prepare quotations and create certification tasks from confirmed service
  orders.
* The **Field Service** app and the **Project** app: Schedule auditors, manage interventions, and
  track task stages.
* The **Studio** app: Adapt worksheet fields and report layouts for each certification type.
* The **Invoicing** app: Bill completed services and record customer payments.
* The **Dashboards** app: Review task activity and project performance.

.. _industries/certification_organism/prepare-certification-orders:

Prepare certification orders
============================

.. _industries/certification_organism/website-inquiries:

Website inquiries
-----------------

Customers submit requests through the website's contact form.

.. image:: certification_organism/website-contact-form-for-a-charging-64ba148561.png
   :alt: Website contact form for a charging-station certification inquiry.
   :width: 760px

Submitting the form creates an opportunity in the **CRM** app with the customer's details and
request.

.. image:: certification_organism/crm-opportunity-created-from-the-d230ec3e7e.png
   :alt: CRM opportunity created from the certification inquiry.

.. _industries/certification_organism/quotations:

Quotations
----------

Open the opportunity and click :guilabel:`New Quotation`. Prepare the service lines and send the
quotation to the customer by email.

.. image:: certification_organism/quotation-for-the-residential-d6f439c1f7.png
   :alt: Quotation for the residential charging-station certification.
   :width: 839px

When the customer accepts the offer, mark the opportunity as :guilabel:`Won`.

.. image:: certification_organism/certification-opportunity-marked-as-ed629c6f70.png
   :alt: Certification opportunity marked as won.

.. _industries/certification_organism/confirm-the-service-order:

Confirm the service order
-------------------------

Return to the quotation and click :guilabel:`Confirm` to create the sales order.

.. image:: certification_organism/confirmed-sales-order-for-the-eb33e95789.png
   :alt: Confirmed sales order for the certification service.

Review the certification service product's configuration. It creates a task in the
:guilabel:`Certifications` project and applies the selected :guilabel:`Worksheet Template` to the
intervention.

.. image:: certification_organism/service-product-settings-for-task-9f936bac83.png
   :alt: Service product settings for task creation, invoicing, and the worksheet template.

The :guilabel:`Based on Delivered Quantity (Manual)` invoicing policy supports billing after the
visit. Select :guilabel:`Fixed Price/Prepaid` instead when the service must be invoiced in advance.

.. _industries/certification_organism/schedule-auditors:

Schedule auditors
=================

Open :menuselection:`Field Service --> Planning by User`. The Gantt view shows auditor availability,
including time off; Fiona is unavailable for the week in the example below. Use the plus icon to
create a task or the search icon to schedule an existing one.

.. image:: certification_organism/field-service-gantt-schedule-20e340707a.png
   :alt: Field Service Gantt schedule showing auditor availability.

Use the map view to review intervention locations and group an auditor's visits within an area.

.. image:: certification_organism/map-view-of-the-certification-task-1141d12bb2.png
   :alt: Map view of the certification task location.
   :width: 639px

Send the scheduled date to the customer from the task's chatter.

.. image:: certification_organism/customer-scheduling-message-in-the-b91163a20f.png
   :alt: Customer scheduling message in the task chatter.
   :width: 470px

.. tip::
   Select an :guilabel:`Email Template` on the project's :guilabel:`Planned` stage to send the
   scheduling message
   automatically when a task reaches that stage. The package includes a template for this message.

.. image:: certification_organism/planned-stage-settings-with-the-fbcd79eacd.png
   :alt: Planned stage settings with the scheduling email template.

.. _industries/certification_organism/complete-certification-worksheets:

Complete certification worksheets
=================================

Open the task during the visit and click :guilabel:`Worksheet`.

.. image:: certification_organism/certification-task-with-the-e7a28089b5.png
   :alt: Certification task with the Worksheet button highlighted.

The form uses the worksheet template selected on the service product and task. Open
:menuselection:`Field Service --> Configuration --> Worksheet Templates` to create templates for
different certification types.

.. image:: certification_organism/worksheet-template-form-and-design-b9d0eef953.png
   :alt: Worksheet template form and design controls.

Use the **Studio** app to add the fields and adapt the report layout required for the certification.

.. image:: certification_organism/studio-editor-with-fields-for-the-9c73ae9298.png
   :alt: Studio editor with fields for the certification worksheet.

Complete the worksheet with the intervention's findings.

.. image:: certification_organism/completed-charging-station-2554dcf6bc.png
   :alt: Completed charging-station worksheet with a photograph and signature.
   :width: 456px

.. _industries/certification_organism/send-certification-reports:

Send certification reports
==========================

After completing the worksheet, click :guilabel:`Send Report` to send the certification to the
customer.

.. image:: certification_organism/certification-task-with-the-send-72abc499fd.png
   :alt: Certification task with the Send Report button highlighted.

The report remains available in the customer portal for download and printing. Click
:guilabel:`Customer Preview` to review how it appears to the customer.

.. _industries/certification_organism/invoice-completed-services:

Invoice completed services
==========================

Mark the task as done after completing the certification and sending the report.

.. image:: certification_organism/certification-task-with-the-mark-as-9b5d9baaa7.png
   :alt: Certification task with the Mark as done button highlighted.

Create the invoice from the task, review it, and confirm it.

.. image:: certification_organism/completed-certification-task-with-e916e61dda.png
   :alt: Completed certification task with the Create Invoice button highlighted.

.. image:: certification_organism/draft-certification-invoice-with-833198c817.png
   :alt: Draft certification invoice with the Confirm button highlighted.

Send the invoice to the customer. It is also available in the customer portal.

.. image:: certification_organism/posted-certification-invoice-with-47d8df1f14.png
   :alt: Posted certification invoice with the Send & Print button highlighted.

Register the payment when received. Customers can also pay directly from their portal.

.. image:: certification_organism/invoice-payment-controls-and-the-53b100b38c.png
   :alt: Invoice payment controls and the customer portal invoice view.

.. _industries/certification_organism/review-service-performance:

Review service performance
==========================

.. _industries/certification_organism/customer-ratings:

Customer ratings
----------------

Enable :guilabel:`Customer Ratings` in the **Project** app's settings. Open :menuselection:`Project
--> Configuration --> Stages` and select a :guilabel:`Rating Email Template` on the :guilabel:`Done`
stage, or another stage that should trigger the request. Reaching the stage sends a rating request
to the customer.

.. image:: certification_organism/done-stage-settings-with-a-rating-ea474ba965.png
   :alt: Done stage settings with a rating email template.

Review responses in :menuselection:`Field Service --> Reporting --> Customer Ratings`.

.. image:: certification_organism/customer-ratings-view-with-a-e8eb1c1744.png
   :alt: Customer Ratings view with a certification service response.

.. _industries/certification_organism/task-and-worksheet-analysis:

Task and worksheet analysis
---------------------------

Open :menuselection:`Field Service --> Reporting --> Tasks Analysis` to review task statistics and
compare project activity.

.. image:: certification_organism/task-analysis-chart-for-f12c8e4964.png
   :alt: Task Analysis chart for certification work.

To analyze the fields recorded during interventions, open :menuselection:`Field Service -->
Configuration --> Worksheet Templates`, select a template, and click :guilabel:`Analysis`. Review
recurring findings across completed worksheets.

.. image:: certification_organism/worksheet-template-form-with-the-a12f986d59.png
   :alt: Worksheet template form with the Analysis button highlighted.

.. _industries/certification_organism/project-dashboards-and-profitability:

Project dashboards and profitability
------------------------------------

Open :menuselection:`Dashboards --> Projects` for an overview of tasks. Use the predefined
dashboards or build reports with the reporting tools, and share useful filters with the team.

.. image:: certification_organism/project-dashboard-summarizing-tasks-55302209c2.png
   :alt: Project dashboard summarizing tasks and activity.

Use project updates to review service profitability. Install the **Accounting** app and enable
:guilabel:`Analytic Accounting` to include the financial analysis.

.. image:: certification_organism/project-profitability-view-with-a3bc067f80.png
   :alt: Project profitability view with revenue and cost breakdowns.
   :width: 336px

.. seealso::
   - :doc:`Create quotations from opportunities
     <../../applications/sales/crm/acquire_leads/send_quotes>`
   - :doc:`Configure field-service interventions and worksheets
     <../../applications/services/planning/field_service>`
   - :doc:`Review project dashboards
     <../../applications/services/project/project_management/project_dashboard>`

.. _industries/certification_organism/go-further:
.. _industries/certification_organism/additional-apps:

Additional apps
===============

Auditor administration, customer campaigns, and financial analysis can support the certification
service:

* Use the **Accounting** app to manage financial records and analytic reporting for certification
  projects.
* Use the **Recruitment** app and the **Appraisals** app to follow hiring and staff reviews as the
  auditor team grows.
* Use the **Expenses** app, the **Fleet** app, and the **Approvals** app to organize travel costs,
  vehicles, and internal approval requests.
* Use the **Email Marketing** app and the **Social Marketing** app to communicate certification
  services to customer groups.
* Use the **SMS Marketing** app and the **Marketing Automation** app to organize targeted customer
  campaigns.

Examples of Accounting, staff administration, and marketing apps:

.. image:: certification_organism/accounting-app-fcca07d61a.png
   :alt: Accounting app card.
   :width: 461px

.. image:: certification_organism/app-cards-for-expenses-recruitment-1d9092ff09.png
   :alt: App cards for Expenses, Recruitment, Appraisals, Fleet, and Approvals.
   :width: 677px

.. image:: certification_organism/app-cards-for-email-marketing-f49c0947f3.png
   :alt: App cards for Email Marketing, Social Marketing, Marketing Automation, and SMS Marketing.
   :width: 680px

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
