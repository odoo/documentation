===================
Payslip adjustments
===================

*Payslip adjustments* are amounts added to, or deducted from, an employee's payslips, outside of
their regular salary. They are used for one-time amounts, such as a bonus or a commission, and for
recurring amounts, such as child support, a wage garnishment, union dues, or a bonus divided into
several payments.

Each payslip adjustment is linked to a *salary rule* of the employee's pay structure. While the
adjustment is running, its amount is automatically added as a :ref:`salary input
<payroll/payslips/salary-inputs>` on the employee's payslips, and the salary rule computes its
effect on the pay (for example, as a taxable allowance, or as a deduction from the net salary).

.. _payroll/salary_attachments/types:

Available adjustments
=====================

The available adjustments depend on the employee's pay structure. Only salary rules that accept a
payslip input are available. For example, the United States pay structure allows for the following
inputs: :guilabel:`Commission`, :guilabel:`Bonus`, :guilabel:`Child Support`, :guilabel:`Attachment
of Salary`, :guilabel:`Assignment of Salary`, :guilabel:`Deduction`, and :guilabel:`Reimbursement`.

.. danger::
   The salary rules provided by the :doc:`installed payroll localization <payroll_localizations>`
   are configured according to the local legislation. Modifying them can result in incorrect
   payslips. **Only** create new input rules when absolutely necessary, and check with the
   accounting department to ensure any changes comply with all laws and regulations.

.. _payroll/salary_attachments/create:

Create a payslip adjustment
===========================

To create an adjustment, open the employee dashboard by navigating to :menuselection:`Payroll app
--> Employees --> Employees`. Click the employee to view their record, then click the *Payslip
Adjustments* tab. All running adjustments for the employee are displayed as cards.

.. image:: salary_attachments/employee-tab.png
   :alt: The Payslip Adjustments tab of an employee record.

Click :guilabel:`Add Adjustment`, and configure the following fields in the *Create Payslip
Adjustment* pop-up window:

- :guilabel:`Salary Rule`: Select the type of adjustment, such as :guilabel:`Commission` or
  :guilabel:`Child Support`. When the salary rule includes instructions, they are displayed below
  this field.
- :guilabel:`Amount`: The monetary amount to be either taken out of or added to each payslip.

  .. note::
     The selected salary rule determines whether the amount is added to or subtracted from the
     payslip. For example, the :guilabel:`Bonus` salary rule adds the amount, whereas the
     :guilabel:`Child Support` salary rule subtracts the amount from the payslip.

- :guilabel:`Start Date`: The first day the adjustment is applied.
- :guilabel:`Repeat`: Leave this checkbox empty for a one-time adjustment, applied on the next
  payslip only. Select it to apply the amount to every payslip, :guilabel:`Until` the date entered
  next to it is reached, or until the end of the employee contract if no date is entered.
- :guilabel:`Payslip Description`: An optional reason or reference, such as the number of a court
  order. The description is displayed on the payslip input.

When done, click :guilabel:`Save & Close` to add one adjustment, or click :guilabel:`Save & New` to
save the adjustment and create another one.

.. image:: salary_attachments/salary-adjustment-form.png
   :alt: A payslip adjustment form for a recurring child support deduction.

.. tip::
   The payslip adjustments that apply to a payslip are displayed with the :icon:`content_copy`
   :guilabel:`Payslip Adjustments` smart button of the payslip.

Create adjustments for several employees
----------------------------------------

To create the same adjustment for several employees at once, for example a bonus, navigate to
:menuselection:`Payroll app --> Employees --> Employees`, switch to the list view, select the
employees, then click the :guilabel:`Payslip Adjustment` button at the top of the list.

Configure the same fields as in an :ref:`individual salary adjustment
<payroll/salary_attachments/create>`. The :guilabel:`Payslip Amount` is the individual amount for
each employee listed. Click :guilabel:`Create`, and an adjustment is created for each selected
employee.

.. image:: salary_attachments/multiple-employees.png
   :alt: The Generate Multiple Payslip Adjustments pop-up window.

.. _payroll/salary_attachments/dashboard:

View all payslip adjustments
============================

To view the payslip adjustments of all employees, navigate to :menuselection:`Payroll app -->
Payslips --> Payslip Adjustments`.

Each line displays the :guilabel:`Employee`, whether the adjustment is repeated, the
:guilabel:`Start Date`, the :guilabel:`Payslip Description`, the :guilabel:`Salary Rule`, the
:guilabel:`Amount`, and the status: :guilabel:`Running` or :guilabel:`Done`.

.. image:: salary_attachments/salary-adjustment-dashboard.png
   :alt: The list of all payslip adjustments.

Manage payslip adjustments
==========================

A one-time adjustment is marked as :guilabel:`Done` when the payslip that includes it is marked as
:guilabel:`Paid`. If only part of the amount is paid, the :guilabel:`Paid Amount` and the
:guilabel:`Remaining Amount` are displayed on the adjustment, and the remaining amount is applied on
the next payslips. A recurring adjustment is no longer applied to the payslips that start after its
:guilabel:`Until` date.

To end an adjustment before the configured end date, for example when an employee no longer
contributes to a voluntary program, it must be manually stopped. To do so, open the individual
adjustment record, then click :guilabel:`Done`. To activate the adjustment again, click
:guilabel:`Running`.

.. note::
   If an adjustment is modified, created, or closed *after* the payslips for the period were
   computed, a warning is displayed on the affected payslips so they can be recomputed.

.. example::
   An employee has a court-ordered deduction of $250.00 per month, from March 7 until December 31. A
   recurring :guilabel:`Attachment of Salary` adjustment is created as follows:

   - :guilabel:`Amount`: `250.00`
   - :guilabel:`Start Date`: March 7
   - :guilabel:`Until`: December 31

   The deduction is applied on each payslip until December 31. If the employee pays off the
   remaining balance before the end of the year, such as a direct payment to the courts, the payroll
   manager clicks :guilabel:`Done` on the adjustment, ending the deductions.
