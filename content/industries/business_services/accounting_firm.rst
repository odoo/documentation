:industry_module: accounting_firm
:knowledge_xmlid: accounting_firm.welcome_article

.. _industries/accounting_firm:

===============
Accounting firm
===============

The **Accounting Firm** industry package helps accounting firms manage client engagements,
documents, recorded work, and billing in Odoo. It covers the first inquiry and service agreement,
client onboarding, recurring tasks, and customer invoicing.

Teams can organize each client's work in a project, request the files needed to complete it, and
keep correspondence alongside the engagement. Connected customer databases provide access to client
metrics, while contact records hold identity, ownership, and anti-money-laundering information.

Project progress, billable work, and profitability remain connected, helping the firm follow both
the services delivered to clients and the work still to be done.

.. _industries/accounting_firm/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **CRM** app: Record prospective clients, qualify inquiries, and keep correspondence with each
  opportunity.

* The **Sales** app: Prepare service quotations and create the orders behind client engagements.

* The **Contacts** app: Maintain client details, identity documents, and assessment information.

* The **Sign** app: Send engagement documents for electronic signature.

* The **Project** app: Organize onboarding, recurring work, deadlines, and responsibilities for each
  engagement.

* The **Timesheets** app: Record work against projects and tasks and make billable time available
  for invoicing.

* The **Accounting** app: Manage customer invoices, payments, and the firm's own financial records.

* The **Equity** app: Request and record ultimate beneficial owner information and ownership
  structures.

* The **Databases** app: Connect client Odoo databases and review their metrics from one place.

* The **Documents** app: Request, collect, and organize the files needed for each client project.

The Accounting Firm package does not include customizations.

.. _industries/accounting_firm/manage-client-engagements:

Manage client engagements
=========================

An engagement connects the initial inquiry and service agreement with the customer project. Use the
project to organize onboarding and the recurring work that follows.

.. _industries/accounting_firm/prospective-clients:

Prospective clients
-------------------

Record an inquiry about rates and services in the **CRM** app so that correspondence stays with the
lead.

1. Open the **CRM** app and create a lead with the customer's name.
2. Use :guilabel:`Create and Edit` to complete the contact and add an email address.
3. Record the expected revenue and any relevant notes.
4. Reply through the opportunity's chatter.

Use email templates for recurring questions and service descriptions.

.. note::
   By default, messages sent to
   `info@yourcompanyname.example.com <mailto:info@yourcompanyname.example.com>`__ create leads in
   the pipeline. Check the alias in :menuselection:`CRM --> Configuration --> Sales Teams` on the
   relevant team.

See :doc:`Create leads by email or manually <../../applications/sales/crm/acquire_leads/email_manual>`.

.. _industries/accounting_firm/service-agreements:

Service agreements
------------------

1. From the opportunity in the **CRM** app, click :guilabel:`New quotation`. For an engagement
   without an opportunity, create the quotation in the **Sales** app.
2. Select the service products or a quotation template, such as **Monthly VAT - Package**.
3. Preview the quotation, then email it to the customer to confirm the engagement and fees.

Customer confirmation turns the quotation into a sales order and creates the associated project and
tasks.

Rather than sending a quotation, send **engagement letters** to be digitally signed and directly
confirming the quotation.

#. Create engagement letter sign templates from the **Sign** app.

#. From a quotation, create a new sign request activity from the chatter.

#. Select the engagement letter suitable for this opportunity and send it.



.. tip::
   Leverage quotation and section templates for usual work and contracts.


See :doc:`Create quotations from opportunities
<../../applications/sales/crm/acquire_leads/send_quotes>`.

.. _industries/accounting_firm/client-onboarding:

Client onboarding
-----------------

.. _industries/accounting_firm/request-identity-documents:

Request identity documents
~~~~~~~~~~~~~~~~~~~~~~~~~~

1. Open the customer's record in the **Contacts** app.
2. Request an identity document from the gear menu in the breadcrumb. The request creates a
   follow-up activity.
3. Once the document is available, complete the details in the :guilabel:`ID` tab, including its
   expiration date.

.. tip::
   Use the Expired IDs filter to find records that need updating. A daily automation requests
   expiring and expired identity documents; review the open requests in the Documents app.



See :doc:`Contacts documentation <../../applications/essentials/contacts>`.

.. _industries/accounting_firm/new-subsection:

Manage mandates
~~~~~~~~~~~~~~~

#. Open a contact form from the **Contacts** app and navigate to the Mandates tab.

#. Add **Mandate** lines as needed.

#. Save and hit the Send request button to sollicite action from customer.

#. Follow up on customer mandates from the Configuration menu.

Typically managed mandates are configured from the Configuration menu, where email templates
and sign templates can be selected.







.. _industries/accounting_firm/set-up-the-project:

Set up the project
~~~~~~~~~~~~~~~~~~

1. Open the engagement project in the **Project** app, or use the sales order's :guilabel:`Tasks`
   smart button.
2. Review the **Customer onboarding** task. Set deadlines on the project tasks and recurrence on
   recurring tasks that do not come from the project template.
3. Open the project settings from the three-dot menu on its tile. Assign the :guilabel:`Project
   Manager`, **Assistant**, and :guilabel:`Reviewer`.
4. Assign task owners or multiple employees where junior and senior staff work together.

To adapt future engagements, edit the template project linked to the sold service product:

1. Open the project linked to the **Customer onboarding** product.
2. Display the :guilabel:`Documents` shortcut if it is not already visible, then use it to edit the
   folder structure.
3. Edit the action list and required-document list in the template's **Customer onboarding** task.

See :doc:`Configure project templates
<../../applications/services/project/project_management/project_templates>`.

.. _industries/accounting_firm/connect-the-customer-database:

Connect the customer database
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1. Open the customer project's settings.
2. In the :guilabel:`Database` tab, select the hosting option and complete the required fields,
   including API credentials provided by the customer.
3. Open the **Databases** app to review the customer database's metrics.

The **Databases** app also provides tools for managing tasks and access rights.

.. image:: accounting_firm/customer-database-metrics-accessed-58a0c74dde.jpg
   :alt: Customer database metrics accessed from an accounting engagement project.

.. _industries/accounting_firm/record-ownership-and-aml-information:

Record ownership and AML information
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To request ultimate beneficial owner (UBO) information:

1. Open the relevant contact.
2. Select :guilabel:`Request UBO` from the gear menu.
3. Review the email and send it.

The contact receives portal access to record the UBO list. The follow-up activity closes when the
list is submitted. The **Equity** app also records ownership transactions and valuations.

To record an anti-money-laundering (AML) assessment, open the company contact, such as **Second
Company**, and review the :guilabel:`AML` tab. Update the information and the last-update date.

.. note::
   AML information in this tab is informational. It does not trigger or interact with other
   application features.

.. _industries/accounting_firm/manage-client-documents:

Manage client documents
=======================

The **Documents** app creates a dedicated space for each project to keep customer files separate.
Where possible, manage customer-owned files in the customer's Odoo database.

Attachments added to chatter can be centralized in the **Documents** app's folders. Files stored in
The **Documents** app can also be referenced from chatter.

1. To request a file, such as an ID card or bank statement, click :guilabel:`New`, then
   :guilabel:`Request`.
2. Enter the document name and select the customer. Check that the customer's email is configured.
3. Adjust :guilabel:`Due Date` if needed and click :guilabel:`Request`.

The request creates an empty document in the project. The customer uploads the file through the link
received by email. An upload creates an activity visible in the notifications in the **Documents**
app. Repeat the request for each required file and mark the activity as done after reviewing it.

See :doc:`Documents documentation <../../applications/productivity/documents>`.

.. _industries/accounting_firm/record-billable-work:

Record billable work
====================

Choose the recording method that matches the work. Leave the sales order item field blank for
nonbillable time, including nonbillable work on customer projects.

.. _industries/accounting_firm/record-time-on-a-task:

Record time on a task
---------------------

1. Open the task in the **Project** app, or use the sales order's task smart button.
2. In the :guilabel:`Timesheets` tab, add a line for the work performed.
3. Save the task to make the recorded time available on the sales order for billing.

.. _industries/accounting_firm/record-time-on-a-project:

Record time in Timesheets
-------------------------

| Open the **Timesheets** app and add a line with the project, task, and time spent. Alternatively, switch to list view and click New.
||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

.. tip::
   Set the task stage and state directly from this view to save time.


.. _industries/accounting_firm/record-time-in-timesheets:

Record time on a project
------------------------

Open the project, click the Timesheets shortcut, and add a line.

.. _industries/accounting_firm/record-services-and-materials:

Record services and materials
-----------------------------

For work or materials recorded as quantities rather than timesheets:

1. Open :menuselection:`Sales --> To Invoice --> Services & Materials`.
2. Click :guilabel:`New`, select the sales order and service or material product, set the quantity,
   and add a note.
3. Save the line and open the associated sales order to review the delivered quantity before
   billing.

To make a product available in :guilabel:`Services & Materials`, define its expense re-invoicing
setting in the :guilabel:`Sales` tab of the product form.

.. _industries/accounting_firm/use-the-activity-tracker:

Use the activity tracker
------------------------

The activity tracker in the **Timesheets** app can be installed in a browser and on a desktop. It
captures activity on records and populates timesheets for review at the end of the day. To activate
it, open the **Timesheets** app, select :guilabel:`Want to track your activities`, and follow the
setup instructions.

Use sales order sections to group work by year, or add notes to product lines for additional
context.

See :doc:`Timesheets documentation <../../applications/services/timesheets>`.

.. _industries/accounting_firm/invoice-client-engagements:

Invoice client engagements
==========================

1. Open the sales order in the **Sales** app and click :guilabel:`Create Invoice` to create a draft.
2. Review the charges. Fixed-price products can be invoiced after order confirmation; recorded
   timesheets can be invoiced when uninvoiced time is available.
3. Confirm the invoice and send it to the customer.
4. Once payment is received, reconcile it.

Invoices can also be created in the **Invoicing** app or the **Accounting** app.

.. note::
   The package allows all timesheets to be invoiced by default. To require approval before
   billing, adjust :guilabel:`Invoicing Policy` in the billing section of the **Timesheets** app
   settings.
   Managers can then review the timesheets awaiting approval in the **Timesheets** app.

See :doc:`Customer invoicing documentation <../../applications/finance/accounting/customer_invoices>`.

.. _industries/accounting_firm/monitor-profitability:

Follow up
=========



A crucial part of business is meeting deadlines and making sure to be is
profitable. Odoo helps following up both straight from projects.

.. _industries/accounting_firm/new-subsection-2:

Deadlines
---------

- From the **Project** app, open All Tasks from the Tasks menu.

- Switch to the graph view for visual insights.

- Select the group by shortcuts available from the search bar to appreciate pending, late and done
  tasks with respect to different dimensions.


.. _industries/accounting_firm/new-subsection-3:

Profitability
-------------

- Open the **Project** app and click the **Overview** button from the top bar to
  reach project details. From there, leverage the smart buttons to capture costs and more.

- Still from a project top bar, expose the **Margins** to capture live where a project stands.

.. tip::
   Explore the **Dashboard** app to follow up overall work, progress and profitability cross
   projects at will.





See :doc:`Project dashboard documentation
<../../applications/services/project/project_management/project_dashboard>`.

.. tip::
   **Tips for success**

   * Adapt the template project and document folders to the firm's onboarding process.
   * Keep document-request activities up to date after reviewing each file.
   * Leave the sales order item blank for nonbillable time and review approvals before billing.

.. _industries/accounting_firm/go-further:
.. _industries/accounting_firm/additional-apps:

Additional apps
===============

Adapt client-engagement workflows and gather the information needed for quotations and client
discussions:

* Use the **Studio** app to add fields, workflows, or automations for client engagements.
* Use the **Surveys** app to collect information for quotations and customer discussions.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
