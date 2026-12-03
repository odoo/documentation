=====================
Follow-up on invoices
=====================

Follow-up messages can be sent to customers when payments are overdue. Odoo helps identify late
payments and allows scheduling and sending the appropriate reminders using **follow-up actions**
according to the number of overdue days. Follow-ups can be sent through different methods, including
email, WhatsApp message, SMS, or post.

.. seealso::
   - `Odoo Tutorials: Payment Follow-up <https://www.youtube.com/watch?v=WgtcfHFvIZo>`_
   - :doc:`/applications/finance/accounting/customer_invoices/payment_terms`

.. _accounting/follow_up/configuration:

Configuration
=============

To enable **follow-up** actions, go to :menuselection:`Accounting --> Configuration
--> Settings`. In the :guilabel:`Customer Invoices` section, enable :guilabel:`Automatic Invoice
Reminders`, and :guilabel:`Save`.

Once saved, a :guilabel:`Manage your automatic reminders` option appears to configure the settings
of automatic invoice reminders. In the reminders settings, click an existing reminder to modify it
or :guilabel:`New` to create new ones:

- :guilabel:`Remind`: enter the amount of days :guilabel:`before due date` or :guilabel:`after due
  date` when the reminder should be sent;

.. tabs::

   .. tab:: Notification

      Select how the reminder should be sent. Multiple reminder actions can be selected
      simultaneously.

      - :guilabel:`Email`: tick to send the reminder by email. Ticking this field allows the
        selection of an :guilabel:`Email Template`.
      - :guilabel:`WhatsApp`: tick to send the reminder via WhatsApp. Ticking this field allows the
        selection of a :guilabel:`WhatsApp Template`.
      - :guilabel:`SMS`: tick to send the reminder by SMS. Ticking this field allows the selection
        of a :guilabel:`Sms Template`.
      - :guilabel:`Letter`: tick to send the reminder by email. Ticking this field allows the
        selection of an :guilabel:`Email Template`.

   .. tab:: Activity

      Combine an :doc:`activity <../../../essentials/activities>` with a reminder by enabling
      :guilabel:`Schedule Activity`.

      - :guilabel:`Responsible`: determines the person in charge of the follow-up action.
      - :guilabel:`Activity Type`: the type of activity (e.g.; calling, sending an email, etc.).
      - :guilabel:`Summary`: summary of the activity reason and goal.
      - :guilabel:`Activity Notes`: enter any additional note if necessary.

.. note::
   - Sending letters and WhatsApp or SMS messages in Odoo requires :doc:`In-App Purchase (IAP)
     </applications/essentials/in_app_purchase>` credit or tokens. WhatsApp or SMS messages requires
     a valid phone number on the :doc:`contact's form <../../../essentials/contacts>`.

.. seealso::
   - :doc:`Email <../../../general/companies/email_template>`, :ref:`WhatsApp
     <productivity/whatsapp/templates>`, and :doc:`SMS
     <../../../marketing/sms_marketing/create_sms>` templates.

.. _accounting/follow_up/invoice-follow-ups:

Invoice follow-ups
==================

.. note::
   Reconcile all bank transactions before starting the follow-up process to avoid sending reminders
   for invoices that have already been paid.

To view all overdue invoices, go to :menuselection:`Accounting --> Customers --> Invoices`. In the
:guilabel:`Invoices` list view, click into the search bar and filter on :guilabel:`Overdue`.

.. _accounting/follow_up/follow-ups-for-one-customer:

Follow-ups for one customer
---------------------------

For a detailed overview of a customer's invoice follow-up status, go to :menuselection:`Accounting
--> Customers --> Customers`. Open the customer's form and click the :guilabel:`Accounting` tab. In
the :guilabel:`Invoice follow-ups` section, click on the different levels to view the
:guilabel:`Follow-up Status` of each level. If actions are needed, click :guilabel:`Overdue
Invoices` to have a detailed list of the overdue invoices.

Additional options can be set:

- :guilabel:`Reminders`: These are either :guilabel:`Automatic` or :guilabel:`Manual`.
- :guilabel:`Next reminder`: The date by which the next follow-up actions should be taken is
  automatically set when follow-ups are processed, but can be manually adjusted if needed.
- :guilabel:`Responsible`: The user who handles the follow-up actions.

To manually send a payment reminder to a customer, click :guilabel:`Send` and select the actions in
the :guilabel:`Send and Print` window:

- :guilabel:`Print`
- :guilabel:`Email`
- :guilabel:`WhatsApp`
- :guilabel:`Sms`
- :guilabel:`By post`

Enable the :guilabel:`Attach Invoices` option, and change the :guilabel:`Content Template`,
:guilabel:`WhatsApp Template`, or :guilabel:`Phone` if needed. Then, click :guilabel:`Send` or
:guilabel:`Send & Print` to send the :ref:`follow-up report
<accounting/follow_up/follow-up-report>`.

.. note::
   - The contact information on the invoice or the contact form is used to send the reminder.
   - The chatter keeps a full record of all follow-up actions.
   - If an invoice is missing from a payment reminder, make sure the invoice's status is
     :guilabel:`Sent`. Payment reminders cannot be sent for unsent invoices.

.. seealso::
   :doc:`/applications/essentials/in_app_purchase`

.. _accounting/follow_up/follow-ups-for-all-customers:

Follow-ups for all customers due for action
-------------------------------------------

After setting up the additional :ref:`follow-up
<accounting/follow_up/follow-ups-for-one-customer>` options, review which customers have
overdue invoices or require follow-up. To do so, go to :menuselection:`Accounting --> Customers -->
Customers`. In the :guilabel:`Customers` kanban view, click the search bar and filter by
:guilabel:`Overdue Invoices` or :guilabel:`Requires Follow-up`.

To take follow-up actions for all relevant customers, switch to the list view and select the
customers requiring follow-up. Then, click :icon:`fa-cog` :guilabel:`(Actions)` and select
:guilabel:`Process Follow-ups` to send them the :ref:`follow-up report
<accounting/follow_up/follow-up-report>`.

.. _accounting/follow_up/reports:

Reports
=======

.. _accounting/follow_up/customer-statement:

Customer statement
------------------

To get a comprehensive overview of a customer's account status, click the :guilabel:`Customer
Statement` smart button on the customer's form. This statement corresponds to the :ref:`Partner
Ledger <accounting/invoices/partner-ledger>` report's portion specific to that customer.

To send it to the customer, click :guilabel:`Send`, change the :guilabel:`Email Template` if needed,
and click :guilabel:`Print & Send`.

To view the customer statements for multiple customers at once, select the customers from the
:guilabel:`Customers` list view, click :icon:`fa-cog` :guilabel:`(Actions)`, and select
:guilabel:`Open Customer Statements`.

Click :guilabel:`PDF` or :guilabel:`XLSX` to generate a PDF or XLSX file, respectively.

.. _accounting/follow_up/follow-up-report:

Follow-up report
----------------

To get a complete overview of a customer's due invoices, separating those that are due from those
that are overdue, click the :ref:`Customer Statement <accounting/follow_up/customer-statement>`
smart button on the customer's form. Then, click :icon:`fa-book` :guilabel:`Report: Customer
Statement` and select :guilabel:`Follow-Up Report`.

To view the follow-up report for all customers at once, go to :menuselection:`Accounting -->
Reporting --> Partner Ledger`. Then, click :icon:`fa-book` :guilabel:`Report:` and select
:guilabel:`Follow-Up Report`.

Click :guilabel:`PDF` or :guilabel:`XLSX` to generate a PDF or XLSX file, respectively.
