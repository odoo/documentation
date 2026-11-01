========
Pay runs
========

*Pay runs* are used to generate and process :doc:`payslips <payslips>` for multiple employees at
once, for the same pay period. This includes computing the payslips, validating them, and paying the
employees. Typically, the payroll department creates one pay run per pay period (for example, every
month, or every two weeks), and per pay structure if more than one is used.

View pay runs
=============

To view all pay runs, navigate to :menuselection:`Payroll app --> Payslips --> Pay Runs`. Each pay
run is displayed in its own Kanban card, with its name, time period, number of employees,
:guilabel:`Total Cost`, :guilabel:`Net` amount, and status:

- :guilabel:`Ready`: The payslips are created and ready to be reviewed, computed, and validated.
- :guilabel:`Done`: All payslips are validated, and the employees can be paid.
- :guilabel:`Paid`: All payslips are paid.


The buttons on each card vary depending on the status of the pay run. The available buttons include
:guilabel:`Validate`, :guilabel:`Pay`, :guilabel:`Correct`, or :guilabel:`Mark as Unpaid`. Click the
:icon:`more_vert` :guilabel:`(vertical ellipsis)` icon of a card for more actions, such as
:guilabel:`Work times` (the worked time of the pay run, by employee and time type),
:guilabel:`Payroll Journal` (the salary rule lines of all payslips), :guilabel:`Set to Draft`, or
:guilabel:`Delete`.

.. image:: pay_runs/pay-runs.png
   :alt: The Pay Runs view, with pay runs in different statuses.

.. tip::
   Once the pay schedule of the company is configured, the :doc:`payroll dashboard <dashboard>`
   shows a card for the current pay period, with a :guilabel:`Start Pay Run` button.

.. _payroll/new-pay-run:
.. _payroll/pay-runs-pay-run:
.. _payroll/new-pay-run-pop-up:

Create a pay run
================

To create a new pay run, navigate to :menuselection:`Payroll app --> Payslips --> Pay Runs`. Click
:guilabel:`New`, and a *New Pay Run* pop-up window loads.

.. tip::
   A new pay run can also be created by navigating to :menuselection:`Payroll app --> Payslips -->
   Payslips` and clicking the :guilabel:`Pay Run` button at the top.

Configure the following fields in the pop-up window:

- :guilabel:`Employee Types`: Select the :ref:`employee types <payroll/gen-info>` to include, or
  leave the field empty to include all employee types.
- :guilabel:`Pay Structure`: Select the pay structure used to compute the payslips. Only employees
  whose pay category includes this structure can be included in the pay run.
- :guilabel:`Period`: The first and last days of the pay period.

.. image:: pay_runs/new-pay-run.png
   :alt: The New Pay Run pop-up window.

Click :guilabel:`Continue`. Before creating the pay run, Odoo checks the employees concerned, and
displays warnings if something needs to be reviewed first, for example:

- :guilabel:`Employees to Review`: Employees whose data was modified and is not :ref:`reviewed
  <payroll/contracts/review>` yet, or has an anomaly.
- :guilabel:`Time Offs to Review`: Time off requests of the period that are not approved yet.
- :guilabel:`No Time Offs`: No time off at all is recorded for the period, which might mean it was
  not encoded.

Each warning has a button to review the corresponding records; however, the pay run can be created
anyway.

Odoo then creates the pay run, with one computed payslip for each employee whose contract covers the
period, and opens the list of its payslips.

.. note::
   The name of the pay run is generated from its pay period. It can be modified once the pay run is
   opened, for example to `August 2026 - Hourly workers`.

.. _payroll/payslips-pay-run:
.. _payroll/add-payslips:

Review the pay run
==================

Before processing the pay run, review the payslips for accuracy. Open the pay run by clicking its
individual Kanban card on the *Pay Runs* dashboard, and a list of all the payslips loads. Each line
displays the employee, the :guilabel:`Worked Paid Days`, :guilabel:`Total Cost`, :guilabel:`Basic
Wage`, :guilabel:`Net Wage`, the current :guilabel:`Status`, and any relevant :guilabel:`Warnings`
for the payslip. Click a line to open the payslip, and :ref:`modify it if needed
<payroll/payslips/correct>`.


The following buttons are available at the top of the list:

- :guilabel:`New`: Add a :guilabel:`Payslip` to the pay run, or create a new :guilabel:`Pay Run`.
- :guilabel:`Validate`: Validate all or a selected number of the computed payslips of the pay run.
- :guilabel:`More`: Access additional actions:

  - :guilabel:`Test Print`: Generate PDFs of the payslips to check before validation.
  - :guilabel:`Work times`: Open a pivot table of all the worked times for the pay run.
  - :guilabel:`Payroll Journal`: Open a pivot table of all the salary rule lines of the pay run.
  - :guilabel:`Re-compute Payslips`: Recompute all the draft payslips, for example after correcting
    the worked time or adding salary inputs.
  - :guilabel:`Add Employees`: Add any missing employees to the pay run. Odoo lists the employees
    who match the pay run criteria and do not have a payslip.
  - :guilabel:`Delete`: Delete the pay run.

To remove payslips from the pay run and process them separately, select them from the list, then
click the :guilabel:`Off-Cycle` button.

.. image:: pay_runs/pay-run-payslips.png
   :alt: The payslips of a pay run, with their warnings.


.. _payroll/pay-run-process:

Process a pay run
=================

Once all the payslips are correct, click :guilabel:`Validate`, either in the list of payslips, or on
the pay run card. All the computed payslips are validated, and the pay run status changes to
:guilabel:`Done`. If the **Accounting** app is installed, the journal entries of the payslips are
created in draft, unless the :guilabel:`Anonymize Journal Entries` setting is enabled, in which case
a single entry is created for the whole pay run.

.. note::
   Payroll users who are not payroll officers **cannot** validate a pay run with warnings or errors.

To pay the employees, click :guilabel:`Pay` on the pay run card or on the list of payslips. In the
*Pay* pop-up window that appears, configure the following fields:

- :guilabel:`Mode`: Select :guilabel:`Manually` if the payment is made outside of Odoo, or a file
  format to generate a payment file for the bank. The available options depend on the installed
  payroll localization.
- :guilabel:`Payment Date`: The date the payment is made.
- :guilabel:`Include Unpaid`: Select this checkbox to also include other validated, unpaid payslips
  of the employees in the payment.

Depending on the localization, additional fields can appear, such as the :guilabel:`Bank Journal`
used for the payment.


Click :guilabel:`Download` to download the payment file, then upload it to the bank. Once the
payment is made, click :guilabel:`Mark as Paid`, and the payslips and the pay run status change to
:guilabel:`Paid`. The payment file remains available on the pay run card.

.. tip::
   - To undo the payment, click :guilabel:`Mark as Unpaid` on the pay run card.
   - To modify the payslips of a :guilabel:`Done` pay run, click the :icon:`more_vert`
     :guilabel:`(vertical ellipsis)` icon of the card, then :guilabel:`Set to Draft`. This is not
     possible once some payslips are paid.

Correct a pay run
=================

If any payslips with a status of :guilabel:`Done` or :guilabel:`Paid` are incorrect, click
:guilabel:`Correct` on the pay run card. Odoo creates a new pay run named after the original one
followed by `(Correction)`, which contains a validated refund of the original payslip for each
employee, and a new draft payslip computed with the current data. Process the correction pay run
like any other pay run.

To :ref:`correct some payslips <payroll/payslips/correct>`, use the :guilabel:`Correct` button of
the payslips instead.
