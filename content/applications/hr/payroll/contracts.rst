=========
Contracts
=========

In Odoo, an employee is required to have an active contract to be included in payroll. Contracts
outline the terms of an employee's position, compensation, working hours, and any other relevant
terms. Employee contracts are not just a separate document stored in the **Documents** app; the
contractual terms are stored directly in the *Payroll* tab of employee records. To be included in
payroll, the contract must have a start date covering the pay period.

Each change to these terms is kept in a dated :ref:`version <payroll/contracts/versions>` of the
employee record. The **Payroll** app uses the version that is valid on each day of a pay period to
compute the payslip, so a salary change in the middle of a month, for example, is correctly
prorated.

Employee records can be found by navigating to :menuselection:`Payroll app --> Employees -->
Employees`, or on the main dashboard of the **Employees** app.

.. note::
   The *Payroll* tab is visible to **Payroll** users only. Depending on the installed :doc:`payroll
   localization <payroll_localizations>`, additional sections and fields appear in this tab, such as
   tax or benefit information. The tab also displays the employee-level :ref:`salary inputs
   <payroll/salaries/salary-input-types>` of the employee's pay structure.

.. _payroll/new-contract:

Create an employee contract
===========================

Open the employee record and click the *Payroll* tab. To quickly populate the fields with standard
values, click :guilabel:`Load a Template` in the *Contract Overview* section, select a
:ref:`contract template <payroll/contract-template>` in the pop-up that appears, then click
:guilabel:`Load Template`. The fields of the template are copied to the employee record, and can
then be adjusted for the specific employee. Contract templates eliminate the need to configure new
contracts every time an employee is hired.

.. _payroll/gen-info:

Contract overview section
-------------------------

- :guilabel:`Employee Type`: Select the type of employment, such as :guilabel:`Employee`,
  :guilabel:`Student`, or :guilabel:`Intern`. Employee types are managed in :menuselection:`Payroll
  app --> Configuration --> Contracts --> Employee Types`. They are used to filter employees when
  :ref:`creating a pay run <payroll/new-pay-run>`, and some localizations rely on them (for example,
  for social security declarations).
- :guilabel:`Contract`: Enter the start date of the contract in the first field using the calendar
  selector. If the contract ends on a known date, enter it in the :guilabel:`to` field; otherwise,
  leave it empty (:guilabel:`Indefinite`). Without a start date, the employee is considered
  :guilabel:`Not Employed`, and is not included in pay runs.

  When a contract has a configured end date, a :guilabel:`New Contract` button appears next to it.
  When the new contract is ready to be configured, click :guilabel:`New Contract`, select the start
  date, and make all necessary changes to the new contract.
- :guilabel:`Wage Type`: Select :guilabel:`Fixed Wage` for salaried employees, or :guilabel:`Hourly
  Wage` for employees paid according to the hours they work. When :guilabel:`Hourly Wage` is
  selected, an :guilabel:`Hourly Wage` field appears. Enter the gross hourly wage in the
  corresponding field.
- :guilabel:`Wage`: Enter the gross wage, then select the pay frequency in the field next to it
  (:guilabel:`month`, :guilabel:`week`, :guilabel:`2 weeks`, etc.). The frequency determines the
  employee's pay schedule, and is used to define the pay period of their payslips.
- :guilabel:`Employer Cost`: The total yearly cost of the employee for the company. This field and
  the :guilabel:`Wage` field are linked: updating one updates the other, according to the benefits
  configured for the employee.
- :guilabel:`Pay Category`: Select the :ref:`structure type <payroll/salaries/structure-types>` of
  the employee, such as :guilabel:`Employee` or :guilabel:`Worker`. The pay category determines the
  pay structure used to compute the employee's payslips. Employees without a pay category are
  excluded from pay runs.

Schedule section
----------------

- :guilabel:`Working Hours`: Select the :doc:`working schedule <working_schedules>` of the employee.
  The working schedule defines the expected working time, which is the basis for the :doc:`worked
  time <work_entries>` on the payslips.
- :guilabel:`Attendance Based`: Select this checkbox if the employee's worked time comes from their
  check-in and check-out records in the **Attendances** app, instead of their working schedule. This
  field only appears if the **Attendances** app is installed.

.. image:: contracts/payroll-tab.png
   :alt: The Contract Overview and Schedule sections of the Payroll tab of an employee record.

.. _payroll/contracts/versions:

Employee versions
=================

On employee records, the dates displayed at the top of the form are the *effective dates* of the
various versions. The highlighted date is the version currently displayed. Click another date to
view a previous or future version.

To record a change that takes effect on a specific date, such as a raise or a new working schedule,
click the :icon:`add` :guilabel:`(New Employee Record)` button next to the versions, select the
effective date of the change using the calendar selector, and a new version is created. Modify the
necessary fields in the employee record for the new version; the previous versions remain unchanged.

If a payroll-related field is changed on an employee record that has already been used for validated
or paid payslips, a *What is the effective date?* pop-up window loads with several options:

- The first option, when available, is the start of the first period that has not been paid yet.
  Selecting it creates a new version from that date, and the existing payslips stay correct.
- The :guilabel:`(current version)` option modifies the current version from its effective date. Any
  validated payslips covering this version need to be corrected, and any affected payslips are
  flagged on the :doc:`payroll dashboard <dashboard>` and on the payslips themselves.
- The :guilabel:`Specific Date` option creates a new version starting on a specific date. When
  selected, a :guilabel:`Date` field appears. Using the calendar selector, select the date the new
  version applies to.

Click :guilabel:`Apply` to confirm, or :guilabel:`Discard` to cancel the change.

.. image:: contracts/effective-date.png
   :alt: The pop-up window asking for the effective date of a change on an employee record.

.. important::
   A version linked to a payslip **cannot** be deleted, and a version with validated payslips
   **cannot** be archived. If changes need to be made to previous payslips, they must be
   :ref:`corrected <payroll/payslips/correct>`.

.. tip::
   To view all versions of all employees in a list, enable :ref:`developer mode <developer-mode>`,
   then navigate to :menuselection:`Payroll app --> Employees --> Employee Records`.

.. _payroll/contracts/review:

Review employee changes
-----------------------

Employee records that are created or updated by users who are **not** payroll officers are
automatically flagged for review. This ensures that when payroll fields change (wage, contract
dates, pay category, etc.), the employee record is not changed until a payroll officer approves the
changes. The employee record is marked as :guilabel:`To Review`, and the review status is displayed
at the top of the employee record.

Once payroll officers review the changes, they click the status and set it to :guilabel:`Reviewed`
if the changes are approved, or to :guilabel:`Anomaly` if something must be fixed. Employees marked
as :guilabel:`To Review` or :guilabel:`Anomaly` appear on the :doc:`payroll dashboard <dashboard>`,
and in the warnings displayed when :ref:`creating a pay run <payroll/new-pay-run>`.

.. image:: contracts/to-review.png
   :alt: The status icon on a record set to To Review, and the options to change it.

.. _payroll/contracts/salary-increase:

Increase salaries
=================

Salary increases can be granted to individual employees or several at once. To increase the wage of
one or several employees, navigate to :menuselection:`Payroll app --> Employees --> Employees`, and
click the :icon:`reorder` :guilabel:`(List)` icon to view employees in a list. Select the employees
receiving an increase, click :icon:`settings_f` :guilabel:`Actions`, select :guilabel:`Salary
Increase`, and a *Salary Increase* pop-up window loads.

.. image:: contracts/increase.png
   :alt: Multiple employees selected for a salary increase.

.. tip::
   The action is also available in the :icon:`more_vert` :guilabel:`(Actions)` menu of an employee
   record.

In the :guilabel:`Salary Increase` pop-up window, configure the following fields:

- :guilabel:`Date of Salary Increase`: The date from which the new wage applies.
- :guilabel:`Increase Rate`: The percentage of the increase.
- :guilabel:`Applies on`: Select :guilabel:`Full Wage` to apply the rate on the whole wage, or
  :guilabel:`Capped Wage` to apply it to the wage up to a specified amount. If selected, enter the
  maximum amount in the field that appears next to it.
- :guilabel:`Extra Amount`: A fixed amount added to the wage, in addition to the rate.

Click :guilabel:`Confirm` to apply the wage increases. Odoo creates a new version of each employee
record on the specified date reflecting the increased wage, and logs the increase in the chatter.

.. tip::
   To increase wages by a flat amount, set the :guilabel:`Increase Rate` to zero (`0`) and enter the
   flat amount in the :guilabel:`Extra Amount` field.

.. image:: contracts/salary-increase.png
   :alt: The Salary Increase pop-up window.

.. important::
   If the date specified on the *Salary Increase* pop-up window is in the past, and payslips have
   already been validated after that date, Odoo proposes to :ref:`correct those payslips
   <payroll/payslips/correct>`.

.. _payroll/contract-template:

Contract templates
==================

Contract templates store standard contractual terms, such as the wage, pay category, and working
schedule of a job position. They are loaded on employee records with the :guilabel:`Load a Template`
button, and are also used to create job offers with the **Salary Configurator** module
(`hr_contract_salary`).

To create or modify contract templates, navigate to :menuselection:`Payroll app --> Configuration
--> Contracts --> Templates`. Click :guilabel:`New` to create a new template, or open an existing
template to make modifications.

Configure the following fields in the top half of the contract template form:

- :guilabel:`Template Name`: Enter a short, descriptive name, such as `Sales Representative` or
  `Management`.
- :guilabel:`Job` and :guilabel:`Department`: Select the job position and department the template is
  meant for.
- :guilabel:`HR Responsible`: Select the user responsible for contracts created using this template.

Salary Information tab
----------------------

Configure the same fields found in the :ref:`Contract overview <payroll/gen-info>` and *Schedule*
sections of the *Payroll* tab of an employee record.

Additionally, configure the various salary inputs of the selected pay category. The :guilabel:`Pay
Schedule` field defines the pay frequency of the wage.

.. image:: contracts/contract-template.png
   :alt: A contract template form for a Sales Associate earning $65,000 a year.


Signatories tab
---------------

If the **Salary Configurator** module is installed, a *Signatories* tab appears. This tab outlines
which contract template to use when creating a new employee contract, and which to use when updating
an existing contract. This section also outlines which signatures are required. Configure the
following fields:

- :guilabel:`New Contract PDF Template`: Select the default PDF that a new employee has to sign to
  accept an offer.
- :guilabel:`Contract Update PDF Template`: Select the default PDF that a current employee has to
  sign to update their contract.

Once a PDF contract is uploaded, the following fields appear:

- :guilabel:`Contract Role`: The label of the signature field to be signed. This field is configured
  on the PDF itself, through the **Sign** app, and cannot be modified.
- :guilabel:`Signatory`: Using the drop-down menu, select the person who must sign for the
  :guilabel:`Contract Role`. The default options are:

  - :guilabel:`Employee`: Select this for the employee to sign the field.
  - :guilabel:`HR Responsible`: Select this to specify the user listed as the :guilabel:`HR
    Responsible` on the job position.
  - :guilabel:`Specific Partner`: Select this to have a specific individual sign the contract. When
    selected, the :guilabel:`Partner` field becomes active. Using the drop-down menu, select the
    specific user who must sign the contract in the :guilabel:`Partner` field.

.. image:: contracts/signatories.png
   :alt: The signatories tab filled out with employee, manager, and HR Responsible roles configured.

.. seealso::
   - :doc:`../employees/new_employee`
   - :doc:`../../productivity/sign`
