=====================
Time off and payslips
=====================

Approved time off is automatically included in the :doc:`worked time <work_entries>` of the
payslips. However, payroll is often processed a few days before the end of the pay period, and
employees sometimes take unexpected time off, such as sick days, after payslips have been validated
or paid. Odoo detects these situations, so the payslips can be corrected.

.. _payroll/time-off-dashboard:

Time off overview
=================

To view all employee time off, navigate to :menuselection:`Payroll app --> Time Offs`. All time off
is displayed in a default Gantt view, alphabetically by employee, including the expected working
hours of each employee for the displayed time period. Use the arrows and the scale selector to
navigate to the desired pay period.

Click a time off entry to view its details, or create a new time off entry by clicking an empty
cell, and a time off pop-up window loads. Select the desired :guilabel:`Time Type` for the time off,
which determines how it is paid. Some time types allow :guilabel:`Options`, additional salary rule
categories that payroll users can select on the time off (see :ref:`time types
<payroll/new-work-entry-type>`).

.. image:: time_off_to_report/time-offs.png
   :alt: The Time Offs Gantt view of the Payroll app.

.. tip::
   Before starting a pay run, it is best practice to review all time off requests, ensuring all the
   time off requests for the period are approved or refused. Any time off still waiting for approval
   is listed in the warnings displayed when :ref:`creating a pay run <payroll/new-pay-run>`.

Time off approved before payslip validation
===========================================

When a payslip has a status of :guilabel:`Draft`, approving, refusing, or canceling time off
requests for the same employee and pay period automatically updates the payslip. No action is
needed.

.. _payroll/time-off-to-report/after-validation:

Time off approved after payslip validation
==========================================

When time off is approved for a period already covered by a validated or paid payslip, the payslip
is **not** modified. Instead, two warnings appear:

- On the time off request: :guilabel:`Payslip for the month is already validated.`

  .. image:: time_off_to_report/to-warning.png
     :alt: A time off with the warning that the payslip is already validated.

- On the payslip: :guilabel:`A time off has been modified.`

  .. image:: time_off_to_report/payslip-warning.png
     :alt: A payslip with the warning that a time off has been modified.

.. example::
   The payslips for July are validated and paid on July 28. An employee is sick on July 30 and 31,
   and the sick days are approved on August 1. The July payslip still counts these two days as
   worked days, and must be corrected.

To correct a payslip, click :guilabel:`Correct Payslip` on the time off request, or
:guilabel:`Update Payslip` on the payslip, and a *Payslip Correction* pop-up window opens.

.. image:: time_off_to_report/payslip-correction.png
   :alt: The Payslip Correction pop-up window.

To correct the payslip, click one of the following buttons:

- :guilabel:`Correct`: Odoo cancels the original payslip with a validated *refund* payslip (with
  negative amounts), and creates a new draft payslip for the same period, computed with the approved
  time off. Both payslips are added to a new pay run, named `Correction (MM/YY)` followed by the pay
  structure. :doc:`Process the pay run <pay_runs>`, then the employee receives or pays back the
  difference.
- :guilabel:`Revert only`: Odoo only creates a refund payslip in a `Revert` pay run.
- :guilabel:`Keep it as is`: The payslip is kept unchanged and is no longer proposed for correction.

.. tip::
   If multiple payslips for the same employee need corrections, click either :guilabel:`Correct this
   payslip only` or :guilabel:`Correct all affected payslips` in the *Payslip Correction* pop-up
   window.

.. seealso::
   - :ref:`Correct a payslip <payroll/payslips/correct>`
   - :doc:`../time_off`
