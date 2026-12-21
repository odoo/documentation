=======
Georgia
=======

The Georgia payroll localization covers salary computations for employees, including both employee
and employer payroll taxes, and aaccounts for all regulations.

Before configuring the Georgia localization, refer to the general :doc:`payroll <../../payroll>`
documentation, which includes the basic information for all localizations, as well as all universal
settings and fields.

.. _payroll/ge_apps:

Apps & modules
==============

:ref:`Install <general/install>` the following modules to get all the features of the Georgia
payroll localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Dependencies
     - Description
   * - :guilabel:`Georgia - Payroll`
     - `l10n_ge_hr_payroll`
     - - hr_payroll
       - hr_contract_reports
       - hr_work_entry_holidays
       - hr_payroll_holidays
     - Includes the Georgia salary structure and rules, working schedule, funded pension
       contributions, income tax computation, departure reasons, severance pay, and leave setup,
       compliant with the Tax Code and the Labour Code of Georgia.
   * - :guilabel:`Georgia - Payroll with Accounting`
     - `l10n_ge_hr_payroll_account`
     - - hr_payroll_account
       - l10n_ge
       - l10n_fe_hr_payroll
     - Links the Georgia salary rules to the accounts of the Georgia chart of accounts, so that
       validated payslips generate journal entries.

.. important::
   The articles quoted in this documentation refer to the Tax Code of Georgia (Law No. 3591 of 17
   September 2010, as amended), referred to as the Tax Code, and to the Labour Code of Georgia
   (Organic Law No. 4113 of 17 December 2010, as amended), referred to as the Labour Code, in the
   versions in force in November 2026. The special tax regimes also refer to the amendments on
   innovations and to the Law of Georgia on Free Industrial Zones (2007).

General configurations
======================

First, the company must be configured. Navigate to :menuselection:`Settings app --> Users &
Companies --> Companies`. From the list, select the desired company, and configure the following
fields:

- :guilabel:`Company Name`: Enter the business name in this field.
- :guilabel:`Address`: Complete the full address, including the :guilabel:`City`, :guilabel:`State`,
  :guilabel:`ZIP`, and :guilabel:`Country`.
- :guilabel:`Tax ID`: Enter the company's  9-digit :abbr:`TIN (Tax Identification Number)` provided
  by the :abbr:`NARP (National Agency of Public Registry)`.
- :guilabel:`Currency`: By default, :abbr:`GEL (Georgian Laris)` is selected. If not, select
  :guilabel:`GEL` from the drop-down menu.
- :guilabel:`External Code`: Enter a code used to export data to a third-party.
- :guilabel:`Phone`: Enter the company phone number.
- :guilabel:`Email`: Enter the email used for general contact information.

Employees
=========

Every employee being paid must have their employee profiles configured for the Georgia payroll
localization. Additional fields are present after configuring the database for Georgia.

To update an employee form, open the :menuselection:`Employees` app and click on the desired
employee record. On the employee form, configure the required fields in the related tabs.

Payroll tab
-----------

Contract overview section
~~~~~~~~~~~~~~~~~~~~~~~~~

This section holds information that drives salary calculations. Ensure the following fields are
configured:

- :guilabel:`Employee Type`: Determines how the employee is paid and classified, such as
  :guilabel:`Employee`, :guilabel:`Student`, :guilabel:`Intern`, etc..
- :guilabel:`Contract`: The validity dates for the contract. For contracts with no end date, leave
  the second field blank.
- :guilabel:`Wage Type`: Select how the employee is paid.

  - Select :guilabel:`Fixed Wage` for salaried employees who receive the same amount each pay
    period.
  - Select :guilabel:`Hourly Wage` for employees paid based on hours worked.

  .. tip::
     Set a default :guilabel:`Wage Type` in the salary :ref:`Structure Type
     <payroll/salaries/structure-types>` to configure employees in bulk. If needed, the default can
     be overridden on individual employee records.

- :guilabel:`Pay Category`: Select :guilabel:`Georgia: Employee` for this field. This defines
  when the employee is paid, their default working schedule, and the work entry type it applies to.

.. image:: georgia/payroll-overview.png
   :alt: The contract overview section of the employee form of the payroll tab.

Schedule section
~~~~~~~~~~~~~~~~

- :guilabel:`Working Hours`: Using the drop-down menu, select the default work schedule, typically
  :guilabel:`Georgia 40 hours/week`.
- :guilabel:`Attendance Based`: Check this box to create :doc:`work entries <../work_entries>` based
  on :doc:`approved checked-in hours <../../attendances/management>` in the **Attendances** app. If
  unchecked, work entries are based on the employee's assigned :ref:`working hours
  <employees/schedule>` (e.g., 40 hours per week).

Georgia payroll section
~~~~~~~~~~~~~~~~~~~~~~~

- :guilabel:`Annual Tax Privilege`: Select the tax privilege granted to the employee. It defines how
  much of the employee's wage is reduced from the taxable amount (see the Employee income tax section).
  The default value is :guilabel:`None`. The privilege is given employee by employee.
- :guilabel:`Funded Pension`: The situation of the employee regarding the funded pension scheme. The
  field offers three cases, and the default value is :guilabel:`Participant` (see the Pension contribution section).
- :guilabel:`Net Salary Basis`: Check this box when the employer pays the income tax and the pension
  contributions on behalf of the employee (see the Tax and pension borne by the employer section).

Contractual allowances section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

- :guilabel:`Regular Allowance`: Enter the regular allowance paid on every payslip.

Other Allowances and benefits section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

- :guilabel:`Housing Allowance`: Enter the housing allowance paid on every payslip.
- :guilabel:`Benefit in Kind`: Enter any other benefits in kind paid on every payslip.

Work tab
--------

Enter the :guilabel:`Work Address` for the employee in the *Work* section of the *Work* tab.

Personal tab
------------

Ensure the employee has a minimum of one :ref:`trusted bank account <employees/private-contact>`
listed in the :guilabel:`Bank Accounts` field in the :guilabel:`Private Contact` section.

These accounts are used to pay the employee, via an automation through a NACHA payment file. Payroll
**cannot** be processed for employees without a *trusted* :ref:`bank account
<employees/private-contact>`. If no trusted bank account is set, a warning appears on the
**Payroll** dashboard and an error occurs when attempting to run payroll.

Ensure there is a valid :guilabel:`SSN No` entered in the :guilabel:`Citizenship` section . The last
four digits of the :abbr:`SSN (Social Security Number)` number appears on the employee's payslips.

.. image:: georgia/bank.png
   :alt: Where bank account information is located on the employee profile.

Employee income tax
===================

The income tax of the employee is withheld on every payslip (Tax Code, Art. 79, 81 and 101). In
normal cases, the rate is a flat 20%. Some employers are entitled to a different rate, depending on
their status:

.. list-table::
   :header-rows: 1
   :stub-columns: 0

   * - Employer status
     - Rate
     - Legal reference
   * - Standard company
     - 20%
     - Tax Code, Art. 79, 81, 101
   * - International Company (ICS)
     - 5%
     - Tax Code, Art. 23, point 7
   * - R&D Service Company
     - 5%
     - Amendments on innovations, Art. 157
   * - Innovative Startup, years 1 to 3
     - 0% up to GEL 10,000 per month; 20% withheld on any excess
     - Amendments on innovations, Art. 153
   * - Innovative Startup, years 4 to 6
     - 5%
     - Amendments on innovations, Art. 153
   * - Innovative Startup, years 7 to 10
     - 10%
     - Amendments on innovations, Art. 153
   * - Innovative SME
     - 20%
     - N/A
   * - Virtual Zone Person (VZP)
     - 20%
     - N/A
   * - Free Industrial Zone (FIZ)
     - 0%
     - Law of Georgia on Free Industrial Zones (2007)

Taxable amount
--------------

The income tax is not computed on the full gross wage. The pension contribution of the employee is
deducted first, and the tax privilege of the employee, if any, reduces the taxable amount further:

- The :guilabel:`Gross Salary` is the sum of the wage and of all the taxable earnings of the
  payslip.
- The :guilabel:`Taxable Salary` is the *Gross Salary* after deducting the *Funded Pension
  (Employee)* contribution and the amount of the *Annual Tax Privilege* of the employee.

  :math:`\text{Income Tax} = 20\% \times (\text{Gross Salary} - \text{Employee Pension Contribution} - \text{Tax Privilege})`

The tax privilege is configured on the employee profile, so it is applied on an employee-by-employee
basis.

.. example::
   An employee with no tax privilege earns a gross salary of GEL 3,000 and takes part in the funded
   pension scheme. The employee pension contribution is :math:`2\% \times 3,000 = \text{GEL } 60`,
   the taxable salary is :math:`3,000 - 60 = \text{GEL} 2,940`, and the income tax is
   :math:`20\% \times 2{,}940 = \text{GEL } 588`. The net salary is
   :math:`3,000 - 60 - 588 = \text{GEL } 2,352`.

Pension contribution
====================

The funded pension is computed on the gross salary with three contributions, each of which is
handled by a dedicated salary rule:


.. list-table::
   :header-rows: 1
   :stub-columns: 0

   * - Contribution
     - Rule
     - Rate
     - Effect on the payslip
   * - Employee
     - Funded Pension (Employee)
       PENSION_EE
     - 2%
     - Deducted from the employee's wage. It is also deducted from the amount on which the income
       tax is computed.
   * - Employee
     - Funded Pension (Employer)
       PENSION_ER
     - 2%
     - Company contribution paid by the employer on top of the wage. It does not affect the
       employee's net wage.
   * - State
     - Funded Pension (State)
       PENSION_STATE
     - 2%
     - Purely informative: the contribution is paid by the State, so it does not affect either the
       employee or the employer. It is not linked to any account.

Employee cases
--------------

The employee can have one of three cases, which is selected in the :guilabel:`Funded Pension` field
on the employee record. The default value is :guilabel:`Participant`, where the employee takes part
in the funded pension scheme and the contributions above are computed.

Tax and pension borne by the employer
The employer can choose to pay the income tax and the pension contributions on behalf of the employee. To do so, check the Net Salary Basis box on the employee profile (gross-up setup).
In this case, the Tax and Pension Borne by the Employer rule (GROSS_UP) adds the amount of these taxes to the employee’s earnings, so that the employee receives the agreed wage. The amount is a cost for the company and is posted in the account 721100 Payroll Taxes (Employer).

End of service
When an employee leaves the company, the payslip generated for the period of the departure automatically includes the following two rules, in addition to the regular rules:
Severance Payment: if the departure reason entitles the employee to it.
Remaining Leave Days Compensation: for the annual leave that the employee has earned but not taken.
Each departure reason has a Severance Paid checkbox that decides whether the employee receives severance pay or not. The following departure reasons are available for Georgia (Labour Code, Art. 47(1) and Art. 17(4)):
Departure reason
Labour Code
Severance Paid
Redundancy: economic, technological or organisational downsizing
Art. 47(1)(a)
Yes
Qualification or skills mismatch
Art. 47(1)(f)
Yes
Long-term incapacity (over 40 consecutive days, or 60 days in 6 months)
Art. 47(1)(i)
Yes
Other objective circumstances
Art. 47(1)(n)
Yes
Employee’s voluntary resignation
Art. 47(1)(d)
No
Expiry of the employment agreement
Art. 47(1)(b)
No
Completion of the work
Art. 47(1)(c)
No
Written agreement between the parties
Art. 47(1)(e)
No
Gross violation of obligations
Art. 47(1)(g)
No
Repeated violation after a prior disciplinary step
Art. 47(1)(h)
No
Court judgment precluding the work
Art. 47(1)(j)
No
Illegal strike decision
Art. 47(1)(k)
No
Death of the employer (natural person) or of the employee
Art. 47(1)(l)
No
Employer liquidation
Art. 47(1)(m)
No
Termination during the probation period
Art. 17(4)
No


If the departure reason is not flagged as Severance Paid, the severance pay is not applied, and the employee receives no severance pay.
Severance amount
The amount of the severance pay depends on the notice that the employer gives to the employee (Labour Code, Art. 48(1) and 48(2)). The employer can either:
give at least 30 days of notice, and pay 1 month of wages as severance pay; or
give at least 3 days of notice, and pay 2 months of wages as severance pay.
The severance pay is paid with the Severance Pay rule (SEVERANCE) of the departure payslip. It is part of the remuneration base and of the taxable salary.
Remaining Leave Days Compensation
On the departure payslip, the annual leave that the employee has not used is paid out with the Unused Annual Leave rule (LEAVE_IN_LIEU). It is a separate payment from the severance pay. The rule is only computed when the employee has unused leave days, so it does not appear on the payslip when there are none.
Quantity: the number of unused paid leave days of the employee. The employee is entitled to 24 working days of paid leave per year (Labour Code, Art. 31(1)).
Rate: the daily leave wage of the employee, computed from the Fixed Pay category of the payslip.
Unused Annual Leave = Unused leave days x Daily leave wage (Fixed Pay)
The payment is part of the remuneration base and of the taxable salary, so the income tax is computed on it. The expense is posted in the account 720700 Termination & Severance Benefits, the same account as the severance pay.

Leaves
The leaves are set up as follows for employees working in Georgia:
Paid leave (Labour Code, Art. 31(1)):
The eligibility is 24 working days per year. The leave is paid with the gross salary of the previous month (Labour Code, Art. 36 and 41(1)).
Unpaid leave (Labour Code, Art. 31(2)): It is set up in the same way as the paid leave, but the leave is not paid.


Payroll configuration
=====================

Several sections within the **Payroll** app installs a Salary Structure, Structure Type, Rules, and
Parameters specific to the Georgia.

Salary structures & structure types
-----------------------------------

When the **l10n_us_hr_payroll** module is :ref:`installed <payroll/ge_apps>`, a new
:guilabel:`Salary Structure` gets installed, :guilabel:`Georgia: Regular Pay`. This structure
includes one :guilabel:`Structure Type`, :guilabel:`Georgia: Regular Pay`.

The :guilabel:`Salary Structure` contains all the individual :ref:`salary rules <payroll/ge_apps>`
that informs the **Payroll** app how to calculate employee payslips.

.. image:: georgia/structure-types.png
   :alt: The Georgia salary structure in the salary structures list.

.. _payroll/ge_rules:

Salary rules
------------

To view the salary rules that inform the salary structure what to do, navigate to
:menuselection:`Payroll app --> Configuration --> Structures` and expand the :guilabel:`United
States: Employee` group to reveal the :guilabel:`Georgia: Regular Pay` structure type. Click
:guilabel:`Georgia: Regular Pay` to view the detailed salary rules.

.. image:: georgia/us-rules-top-half.png
   :alt: The top portion of the US salary rules.

Each rule defines how pay is calculated, taking into account factors such as commissions, bonuses,
taxes, and insurance. The *logic* behind the :guilabel:`Georgia: Regular Pay` rules is as
follows:

- The first four rules listed reflects all sources of income, including the basic wage listed on the
  contract (:guilabel:`Basic Salary`), plus any allowances, such as :guilabel:`Commissions`,
  :guilabel:`Tips`, and :guilabel:`Bonuses`.

  .. image:: georgia/first-rules.png
     :alt: The basic salary rules for the US localization.

- Adding up these inputs is how the gross salary (:guilabel:`Gross Pay`) is calculated. This amount
  is the base amount used to calculate payroll taxes.

- The next set of rules are the various pre-tax benefits and taxable income, such as
  :guilabel:`Medical` insurance contributions and :guilabel:`Commuter Benefits`. After the
  employee's :guilabel:`Gross Pay` is calculated, Odoo deducts all the pre-tax benefits listed on
  the employee's contract to determine the employee's :guilabel:`Taxable Income`.

  .. image:: georgia/pre-tax.png
     :alt: The pre-tax rules for the US localization.

- Next, all the various tax rules are listed where both federal and state payroll withholdings are
  outlined. First, federal tax rules are listed, then any state rules (if any) are listed.

  .. image:: georgia/irs.png
     :alt: The federal tax rules for the US localization.

  .. note::
     The rule for federal withholdings for `Worker's Compensation` appears *after* several
     state-specific withholdings are listed, and does **not** appear in the above image, but are
     listed in the rules.

- The last rules listed are the post-tax employee deductions.

  .. image:: georgia/post-tax.png
     :alt: The post-tax rules for the US localization.

- The *Other Inputs* tab contains anything else affecting payroll. This includes items to be added
  to the payslip, such as :guilabel:`Tips`, and other deductions, such as :guilabel:`Child Support`.

  .. image:: georgia/other-inputs.png
     :alt: The other inputs for the US localization.

- The employee's net salary is the amount the employee receives from the employer. The formula to
  calculate the net salary is:

  .. math::

     \text{Gross Salary} + \text{Allowances} - \text{Payroll Taxes} - \text{General Deductions}

- Additionally, an extra section exists in payroll calculation for the US called `Employer
  Deductions`, and it breaks down the payments the employer must make as their portion of payroll
  taxes.

  .. image:: georgia/employer-deductions.png
     :alt: The employer deduction rules for the US localization.

  .. note::
     The rule for employer deductions for `Worker's Compensation` appears *after* several
     state-specific employer deductions are listed, and does **not** appear in the above image, but
     are listed in the rules.

Rule parameters
---------------

Some calculations require specific rates associated with them, or wage caps. *Rules Parameters* are
capable of listing a value, either a percentage or a fixed amount, to reference in the salary rules.

.. example::
   The wage base for Social Security tax calculations has a cap for 2025, accounted for in the `US:
   FICA OASDI Cap` parameter.

Most rules pull information stored in the parameters module to get the rate of the rule (a
percentage) and the cap (a dollar amount).

To view rule parameters, navigate to :menuselection:`Payroll app --> Configuration --> Rule
Parameters`. Here, all rule parameters are displayed with their linked :guilabel:`Salary Rules`,
which can be accessed. Review the parameters associated with a rule by looking for the
:guilabel:`Name` of the rule, and make any edits as needed.

.. example::
   The Unemployment tax of a company is different from the one added by default in Odoo. To update
   this, navigate to :menuselection:`Payroll app --> Configuration --> Rule Parameters`, then,
   filter the results by :abbr:`FUTA (Federal Unemployment Tax Act)`, or the name of the state that
   needs editing, and edit the corresponding rate from the list.

.. important::
   Odoo adds updated rule parameters for the current calendar year. It is **not** recommended to
   edit rule parameters **unless a federal or state parameter has changed**, and is different from
   the rule parameters created by Odoo. Check with all local and national regulations *before*
   making any changes to rule parameters.

Run US payroll
==============

Before running paypoll, the payroll officer must validate employee :doc:`work entries
<../work_entries>` to confirm pay accuracy and catch errors. This includes checking that all time
off is approved and any overtime is appropriate.

Work entries sync based on the employee's :doc:`contract <../contracts>` configuration. Odoo pulls
from the assigned working schedule, attendance records, planning schedule, and approved time off.

Any :ref:`discrepencies or conflicts <payroll/conflicts>` must be resolved, then the work entries
can be :ref:`regenerated <payroll/regenerate-work-entries>`.

Once everything is correct, draft payslips can be :ref:`created individually
<payroll/payslips/process>` or in :doc:`groups <../pay_runs>`, referred to in the **Payroll** app as
*Pay Runs*.

.. image:: georgia/work-entries.png
   :alt: The work entries for a pay run, with some time off entered in the work entries.

.. note::
   To cut down on the payroll officer's time, it is typical to process payslips in batches, either
   by wage type (fixed salary vs hourly), pay schedule (weekly, bi-weekly, monthly, etc.),
   department (direct cost vs. administration), or any other grouping that best suits the company.

The process of running payroll includes different actions that need to be executed to ensure that
the amount withheld from payroll taxes is correct, the amount that the employee receives as their
net salary is correct, and the computation of hours worked reflects the employee's actual hours
worked, among others.

When running a payroll batch, check that the period, company, and employees included are correct
*before* starting to analyze or validate the data.

Once the payslips are drafted, review them for accuracy. Check the :guilabel:`Worked Days & Inputs`
tab, and ensure the listed worked time is correct, as well as any other inputs. Add any missing
inputs, such as commissions, tips, reimbursements, that are missing.

Next, check the various totals (gross pay, employee taxes, benefits, employer taxes, net salaries),
then click :guilabel:`Compute Sheet` to update the salary calculations, if there were edits. If
everything is correct, click :guilabel:`Validate`.

.. image:: georgia/check-payslips.png
   :alt: The worked days tab of a payslip.

.. important::
   In the Georgia, payroll taxes and wage reporting are generally based on the date wages are
   *paid*, **not** when the work was performed. For this reason, Odoo uses the payment date as the
   reference date for Georgia Payroll when calculating salary rules, applying tax parameters and annual
   limits, and determining year-to-date amounts. This helps ensure payroll calculations align with
   Georgia tax and reporting requirements.

Accounting check
----------------

The accounting process when running payroll has two components: :ref:`creating journal entries
<payroll/journal>`, and :ref:`registering payments <payroll/register>`.

.. _payroll/journal:

Journal entry creation
~~~~~~~~~~~~~~~~~~~~~~

After payslips are confirmed and validated, journal entries are posted either individually, or in a
batch. The journal entry is created first as a draft.

.. important::
   It must be decided if journal entries are done individually or in batches *before* running
   payroll.

.. image:: georgia/create-draft-entry.png
   :alt: All payslips in a draft state.

Four accounts from the US :abbr:`CoA (Chart of Accounts)` are included with the payroll
localization:

- `611000 Salaries & Wages`: Records gross salary and the employer's portion of payroll expenses.
  Also groups values from rules without specific accounts (e.g., company-specific benefits).
- `230100 Employee Payroll Taxes`: Withheld taxes from employees, which the employer must file and
  pay. The partner and label columns of the journal entry indicate the specific tax.
- `230200 Employer Payroll Taxes`: Employer portion of payroll taxes to be filed and paid. The
  partner and label columns of the journal entry indicate the specific tax.
- `230000 Salary Payable`: Net salary owed to the employee.

.. note::
   The :abbr:`CoA (Chart of Accounts)` configuration is done by default when a company is located in
   the US. The account codes and names can be edited to suit the company's needs. If there is no
   :abbr:`CoA (Chart of Accounts)` account associated with a salary rule (used in a salary
   structure), Odoo uses the account `Salary Expenses` to create the journal entry, regardless of
   the nature of the move.

If everything seems correct on the journal entry draft, post the journal entries.

.. image:: georgia/post-entries.png
   :alt: Journal entries posted.

.. _payroll/register:

Register Payments
-----------------

After the :ref:`journal entries <payroll/journal>` are validated, Odoo can generate payments.

.. important::
   To generate payments from payslips,employee's **must** have a *trusted* bank account. If the
   employee's bank account is *not* marked as `trusted`, NACHA files **cannot** be generated through
   Odoo.

Payments can be :guilabel:`Grouped by Partner` if there is a partner associated with a salary rule.

.. image:: georgia/paid.png
   :alt: Payslips with a status of paid.

Close Payroll
-------------

If there are no errors, payroll is completed for the pay period.

Reports
=======

The US localization contains several reports unique to the US, which provide tax information for
employees, as well as the ability to integrate with outside organizations such as ADP.

W2 Report
---------

The *W2 Report* provides a CSV file that allows employees to e-file their W2 report with third-party
software. To access this report, navigate to :menuselection:`Payroll -> Reporting -> Georgia
-> W2`.

To create a W2 form, click :guilabel:`New`, and a blank *Create W2 Form* page loads. Set the
:guilabel:`Start Date` and :guilabel:`End Date` (typically a calendar year), and select the
:guilabel:`Company`, if in a multi-company database.

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click the :guilabel:`Generate` button to create a CSV file with a summary of all payroll
related payments made during the specified time period.

.. image:: georgia/w2.png
   :alt: The W2 report screen, with the file to download in the top half.

Form 941
--------

The *Form 941* report is meant to inform the government of the amount of federal income tax,
:abbr:`FICA (Federal Insurance Contributions Act)` taxes (Medicare and Social Security) withheld
from employee paychecks. It also reports the employee's side of taxes.

To create this report, navigate to :menuselection:`Payroll -> Reporting -> Georgia -> Form
941`. Click the :guilabel:`New` button, and a new :guilabel:`Form 941` report page loads. Configure
the information on the top portion of the form, including the :guilabel:`Company`, :guilabel:`Tax
Year`, :guilabel:`Quarter`, :guilabel:`IRS Payment Option` (how the money is being sent to the IRS),
and :guilabel:`Deposit Schedule and Tax Liability` (how often payments are made to the IRS).

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click :guilabel:`Generate`, and the report is created as a CSV file, and appears on the
:guilabel:`Form 941` report dashboard. Companies then download and submit this report through a
third party for e-filing.

.. image:: georgia/941.png
   :alt: The 941 report screen, with the file to download in the top half.

Form 940
--------

The *Form 940* report details the annual :abbr:`FUTA (Federal Unemployment Tax Act)` withheld for
payroll.

To create this report, navigate to :menuselection:`Payroll -> Reporting -> Georgia -> Form
940`. Click the :guilabel:`New` button, and a new :guilabel:`Form 940` report page loads. Configure
the information on the top portion of the form, including the :guilabel:`Company`, :guilabel:`Tax
Year`, :guilabel:`Single State Payer`, :guilabel:`Multi State Employer`, :guilabel:`Paid in Credit
Reduction State`, and :guilabel:`IRS Payment Option` (how the money is being sent to the IRS).

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click :guilabel:`Generate`, and the report is created as a CSV file, and appears on the
:guilabel:`Form 940` report dashboard. Companies then download and submit this report through a
third party for e-filing.

.. image:: georgia/940.png
   :alt: The 940 report screen, with the file to download in the top half.

.. _payroll/georgia/adp:

Export data to ADP
------------------

The *ADP Export* report generates a CSV file that can be submitted to ADP, which then makes payments
to the employees.

The CSV file summarizes the employee's worked hours during a specified time period, correlating to
their salary or hourly wage. The report is generated from :doc:`work entry <../work_entries>`
*after* any time off is confirmed.

The export format is meant to match with the ADP format. Since companies can customize their portal
and may require some changes, the data is there to be fed to ADP to run payroll in it.

.. important::
   To access the ADP Export report, the `Georgia - Payroll - Export to ADP` module **must** be
   :ref:`installed <general/install>`.

Setup
~~~~~

To export data to ADP, the company **must** have an ADP code configured in the company settings.
Navigate to :menuselection:`Payroll app --> Configuration --> Settings`. In the *US Localization*
section, enter the :guilabel:`ADP Code` in the corresponding field.

Next, work entry types **must** have the correct ADP code listed in the :ref:`External Code field
<payroll/new-work-entry-type>` for each work entry type that is being referenced.

Lastly, every employee **must** have an ADP code entered on their employee form. To add this code,
open the :menuselection:`Employees` app, click an employee record, and click into the *Payroll* tab.
In the *ADP Information* section, enter the :guilabel:`ADP Code` in the corresponding field.

The :guilabel:`ADP Code` is how ADP identifies that particular employee, and is typically a
six-digit number.

Export data
~~~~~~~~~~~

Once :doc:`work entries <../work_entries>` have been verified, the information is exported to a CSV
file, which is uploaded into ADP.

To export the data, navigate to :menuselection:`Payroll app --> Reporting --> ADP Export`, then
click :guilabel:`New`. Next, enter the :guilabel:`Start Date` and :guilabel:`End Date` for the work
entries using the calendar pop-over.

Then, enter a :guilabel:`Batch ID` in the corresponding field. The recommendation for this field is
to enter the date in a `YY-MM-DD` format, followed by any other characters to distinguish that
specific pay run, such as a department name.

Enter a :guilabel:`Batch Description` in the corresponding field. This should be short and
descriptive, but distinct from the name of the pay run.

Ensure the correct company populates the :guilabel:`Company` field. Change the selected company with
the drop-down menu, if needed.

Lastly, add the employee's work entry information to the list. Click :guilabel:`Add a line` and an
*Add: Employee* pop-up window loads. The list can be :doc:`filtered <../../../essentials/search>` to
find the employees to add to the list.

.. tip::
   Process the data export in multiple groups instead of in one large group that contains all
   employees. This helps to meaningfully differentiate the batches and makes processing more
   tenable, overall. The most common ways to group employees is by department, or by wage type
   (hourly or salaried).

Select the employees to add to the list by clicking the box to the left of their name. Once all
desired employees have been selected, click the :guilabel:`Select` button in the corner, and the
employees appear in the list.

To create the CSV file, click the :guilabel:`Generate` button.

.. seealso::
   :ref:`ACH - electronic transfers <l10n_us/ach-electronic-transfers>`
