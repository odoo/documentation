=========
Dashboard
=========

The **Payroll** app dashboard lists everything that requires the attention of the payroll
department, including the next pay runs to process, the configuration steps to complete, and the
issues detected in the employees' data or in the payslips.

To view the dashboard, navigate to :menuselection:`Payroll app --> Dashboard`. Each item is
displayed in a *warning card*, grouped by month. The date on the left of a card is its deadline.
Each card shows the number of records affected, a short description, and a button to review or fix
the issue directly, such as :guilabel:`Set Bank Details` or :guilabel:`Start Pay Run`.

.. image:: dashboard/dashboard.png
   :alt: The Payroll dashboard, with a pay run card and warnings.

The color of a card indicates its importance. For example, warnings about employees without a
running contract or without a bank account are highlighted in yellow because they prevent the
employees from being paid correctly.

To hide a card, hover over it and click the :icon:`close` :guilabel:`(Hide warning)` icon that
appears to the side of the card. In the *Hide this warning?* pop-up window that appears, click
:guilabel:`Hide` to hide the warning for 25 days, or select :guilabel:`Never show it again` first,
then click :guilabel:`Hide` to archive it, and hide it on the dashboard from then on.

.. note::
   When there is nothing left to review, the dashboard displays :guilabel:`All done`.

Set the pay schedule
====================

In a new database, the first cards that appear guide the configuration of the **Payroll** app:
:guilabel:`Choose your pay schedule` and :guilabel:`Configure your payslip layout`. Configure both
before running payroll.

Click :guilabel:`Set Schedule` on the :guilabel:`Choose your pay schedule` card, and a *Set
Schedule* pop-up window loads. Configure the following fields on the pop-up window:

- :guilabel:`First Payrun Month`: Select the first month to process payroll in Odoo.
- :guilabel:`Usual Closing Date`: Select the day of the month that pay runs are usually closed,
  either a day of the pay month (for example, `28 of the pay month`) or a day of the following month
  (for example, `5 of the next month`).
- :guilabel:`Working Hours`: Select the default working schedule for the company. This field
  **only** appears if the company has no default working schedule set.

Once configured, click :guilabel:`Save`. The dashboard reloads, any resolved warnings are hidden,
and a card for each pay period appears, such as :guilabel:`Payrun: Dec 2026`, with a
:guilabel:`Start Pay Run` button that opens the :ref:`creation of the pay run <payroll/new-pay-run>`
for that period. When the pay run exists, the card shows its status and a :guilabel:`Continue`
button.

.. image:: dashboard/set-schedule.png
   :alt: The Set Schedule pop-up window.

Configure payslip layout
========================

The second item to configure before running payroll is the payslip layout. Click the
:guilabel:`Customize Layout` button on the :guilabel:`Configure your payslip layout` card, and a
*Configure Payslip Layout* pop-up window loads. Configure the following fields in the pop-up window.
As selections are made, a preview updates in real time.

- :guilabel:`Layout`: Select the overall design style from the available options.
- :guilabel:`Tables`: Select how the various payslip lines appear from the available options.
- :guilabel:`Text`: Select the font for the payslip.
- :guilabel:`Logo`: Upload a logo that appears on the payslip. By default, the logo of the company
  is used.
- :guilabel:`Colors`: Select the two main colors for the payslip, using the color pickers.
- :guilabel:`Address`: Enter the address of the company. By default, the address of the company is
  used.
- :guilabel:`Tagline`: Enter a tagline to appear on the payslip.
- :guilabel:`Footer`: Enter any information to appear in the footer.
- :guilabel:`Paper format`: Select the paper size from the available options.

Once done, click :guilabel:`Continue`. The layout is saved, and the related card disappears from the
dashboard.

.. image:: dashboard/layout.png
   :alt: The layout options for the payslip.

Configure warnings
==================

The warnings that appear on the dashboard can be modified to show only the ones relevant to the
company. To modify the warnings that appear, navigate to :menuselection:`Payroll app -->
Configuration --> Dashboard --> Warnings`, and the *Payroll Warnings* list loads.

Odoo provides warnings for the most common issues, such as :guilabel:`Missing Bank Account`,
:guilabel:`Employees Without Running Contract`, or :guilabel:`Duplicate Payslips`. Depending on the
selected payroll localizations and the installed apps, other warnings may appear on the dashboard.

All warnings are displayed in a default list view, and each warning displays the following
information:

- :guilabel:`Name`: The name for the warning card.
- :guilabel:`Description`: The text displayed on the card.
- :guilabel:`Color Class`: The type and color of the warning card, such as :guilabel:`Warning`,
  :guilabel:`Danger`, or :guilabel:`Info`.
- :guilabel:`Active`: When this toggle is enabled, the warning can be displayed.

To stop displaying a warning, disable its :guilabel:`Active` toggle. The warning is archived, and no
longer appears on the dashboard.

.. image:: dashboard/warnings.png
   :alt: The list of available warnings that can appear on the dashboard.

Add or modify warnings
----------------------

Click :guilabel:`New` on the *Payroll Warnings* list to create a new warning, or click an existing
warning to modify it. Configure or update the following fields on the form:

- *Title*: The title displayed on the card.
- :guilabel:`Description`: The description displayed on the card.
- :guilabel:`Model`: The type of records checked, such as :guilabel:`Employee` or
  :guilabel:`Payslip`.
- :guilabel:`Type`: Select :guilabel:`Domain` to define the records concerned with filters, or
  :guilabel:`Python Code` to compute them with code.
- :guilabel:`Block Payslips`: Select this checkbox to disable the validation of any payslips
  associated with the warning.
- :guilabel:`Snoozed Until`: To hide this warning until a specific date, select the date using the
  calendar selector.
- :guilabel:`Country`: To restrict the warning to a specific country, select it in this field. Leave
  it empty to apply the warning to all countries.
- :guilabel:`Display On`: Click :guilabel:`Dashboard` to display the warning on the dashboard, or
  :guilabel:`Record` to display it at the top of the affected records (employees, time off, and
  payslips). Both can be selected, if desired.
- :guilabel:`Visible To`: To restrict the warning to users with specific access rights, click the
  access level required to see the warning.
- :guilabel:`Color Class`: The color of the card, such as :guilabel:`Warning` or :guilabel:`Danger`.

.. image:: dashboard/warning-form.png
   :alt: The form of the Missing Bank Account warning.

Domain tab
----------

If :guilabel:`Domain` is selected for the :guilabel:`Type`, a *Domain* tab appears. In the tab,
configure the :guilabel:`Warning Domain` field to determine which records are affected by the
warning.

Depending on how this field is configured, additional fields may appear.

Python Code tab
---------------

If :guilabel:`Python Code` is selected for the :guilabel:`Type`, a *Python Code* tab appears. In the
tab, type in the code that determines which records are affected by the warning.

Communication tab
-----------------

In the *Communication* tab, configure the :guilabel:`Deadline` of the warning (a number of days
before or after a reference date, such as the :guilabel:`Next Payslip` closing date or the
:guilabel:`Contract End`), the name of the button of the card, and, optionally, an email message
sent a number of days after the deadline to the selected recipients.

.. seealso::
   - :doc:`payslips`
   - :doc:`pay_runs`
