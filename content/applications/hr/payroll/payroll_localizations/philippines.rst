.. _payroll/philippines:

===========
Philippines
===========

.. |BIR| replace:: :abbr:`BIR (Bureau of Internal Revenue)`
.. |DOLE| replace:: :abbr:`DOLE (Department of Labor and Employment)`
.. |FBT| replace:: :abbr:`FBT (Fringe Benefit Tax)`
.. |MWE| replace:: :abbr:`MWE (Minimum Wage Earner)`
.. |RDO| replace:: :abbr:`RDO (Revenue District Office)`
.. |SSS| replace:: :abbr:`SSS (Social Security System)`
.. |TIN| replace:: :abbr:`TIN (Taxpayer Identification Number)`

The Philippines payroll localization covers salary computations for employees, including premium
pay, *de minimis* benefits, 13th month pay, final pay, and withholding tax. It also computes the
employee and employer contributions to the `Social Security System (SSS) <https://www.sss.gov.ph>`_,
`PhilHealth <https://www.philhealth.gov.ph>`_, and `Pag-IBIG <https://www.pagibigfund.gov.ph>`_, and
generates the reports required by the `Bureau of Internal Revenue (BIR) <https://www.bir.gov.ph>`_
and the |SSS|.

.. note::
   Before configuring the Philippines localization, refer to the general :doc:`payroll
   <../../payroll>` documentation, which includes the basic information for all localizations, as
   well as all universal settings and fields.

.. _payroll/ph/apps_modules:

Apps & modules
==============

:ref:`Install <general/install>` the following modules to get all the features of the Philippines
payroll localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Philippines - Accounting`
     - `l10n_ph`
     - The base module to manage the chart of accounts and localization for the Philippines.
   * - :guilabel:`Philippines - Payroll`
     - `l10n_ph_hr_payroll`
     - Includes the salary structure, rules, and parameters, the employee fields, and the |BIR| and
       |SSS| reports.
   * - :guilabel:`Philippines - Payroll with Accounting`
     - `l10n_ph_hr_payroll_account`
     - Links payroll and accounting by adding the accounts used in the journal entries of the
       payslips.
   * - :guilabel:`Documents - Philippines Payroll`
     - `documents_l10n_ph_hr_payroll`
     - Stores the employees' Form 2316 PDFs in the **Documents** app.

.. seealso::
   :doc:`Configure the Philippines fiscal localization
   <../../../finance/fiscal_localizations/philippines>`

.. _payroll/ph/general_configurations:

General configurations
======================

First, the company must be configured. Navigate to :menuselection:`Settings app --> Users &
Companies --> Companies`. From the list, select the desired company, and configure the following
fields:

- :guilabel:`Company Name`: Enter the business name in this field.
- :guilabel:`Address`: Complete the full address, including the :guilabel:`City`, :guilabel:`State`,
  :guilabel:`ZIP`, and :guilabel:`Country`.
- :guilabel:`Tax ID`: Enter the company's |TIN|, including the branch code (e.g.,
  `123-456-789-001`).
- :guilabel:`Company Branch Code`: The branch code is extracted from the :guilabel:`Tax ID`.
- :guilabel:`RDO`: Enter the code of the |RDO| where the company is registered.
- :guilabel:`SS Number`: Enter the company's 10-digit |SSS| employer number.
- :guilabel:`SS Branch Code`: Enter the company's |SSS| branch code. The default value is `000`.
- :guilabel:`Currency`: By default, :guilabel:`PHP` is selected. If not, select :guilabel:`PHP` from
  the drop-down menu.

.. important::
   Ensure the information is accurate, as it is used in all |BIR| and |SSS| reports. The
   :guilabel:`SS Number` is required to export the :ref:`SSS contribution file <payroll/ph/sss>`.

.. _payroll/ph/payroll_configuration:

Payroll configuration
=====================

Several sections within the **Payroll** app install a salary structure, structure type, rules, rule
categories, rule parameters, time types, and working schedules specific to the Philippines.

.. _payroll/ph/settings:

Settings
--------

Navigate to :menuselection:`Payroll app --> Configuration --> Settings`. In the
:guilabel:`Accounting` section, enable :guilabel:`Anonymize Journal Entries` to merge the journal
entries of all the payslips of a pay run into a single entry, so the amounts of individual employees
cannot be distinguished in the accounting.

.. note::
   When this setting is enabled, the :guilabel:`Pay` button is not available on individual payslips.
   Employees are paid from the pay run instead.

.. _payroll/ph/structures_rules:

Structures & rules
------------------

The :guilabel:`Philippines: Regular Pay` salary structure is used to compute the payslips. It
belongs to the :guilabel:`Filipino Employee` structure type, which has a fixed wage, paid every half
month, by default.

To view the salary rules, navigate to :menuselection:`Payroll app --> Configuration --> Salary -->
Rules`.

.. _payroll/ph/earnings:

Earnings
~~~~~~~~

The following rules reflect the sources of income related to the time worked:

- :guilabel:`Basic Salary`: The wage earned for the regular hours worked, reduced by unpaid
  absences.
- :guilabel:`Holiday Pay`: The premium for working on a rest day, a regular holiday, a double
  holiday, or a special non-working holiday.
- :guilabel:`Overtime Pay`: The pay for the hours worked beyond the working schedule, including the
  overtime premium.
- :guilabel:`Night Shift Differential`: The premium for night work.
- :guilabel:`Tardiness`: The deduction for late arrivals and undertime.

The following rules add other cash or non-cash earnings:

- :guilabel:`Emergency Cost of Living Allowance`: The cost of living allowance (ECOLA). It is
  taxable, except for |MWE| employees.
- :guilabel:`Cash Allowance`: Any recurring cash allowance that is not a *de minimis* benefit. It is
  fully taxable.
- :guilabel:`Expenses Reimbursement`: The non-taxable refund of business expenses.
- :guilabel:`Fringe Benefits - Cash` and :guilabel:`Fringe Benefits - Non Cash`: The benefits
  granted in cash (e.g., a housing allowance) or in kind (e.g., a company car). They are part of the
  taxable salary of rank-and-file employees. For supervisory and managerial employees, they are
  subject to the |FBT| instead.

.. _payroll/ph/de_minimis_benefits:

De minimis benefits
~~~~~~~~~~~~~~~~~~~

*De minimis* benefits are small benefits exempt from tax up to a :ref:`legal cap
<payroll/ph/de_minimis_caps>`. One rule exists for each benefit:

- :guilabel:`Rice Subsidy`
- :guilabel:`Uniform and Clothing Allowance`
- :guilabel:`Actual Medical Assistance (e.g., maternity, check-ups)`
- :guilabel:`Laundry Allowance`
- :guilabel:`Employee Achievement Awards (tangible personal property)`
- :guilabel:`Christmas and Major Anniversary Gifts`
- :guilabel:`Daily Meal Allowance (Overtime / Night Shift)`
- :guilabel:`CBA and Productivity Incentive Schemes`
- :guilabel:`Medical Cash Allowance to Dependents`
- :guilabel:`Monetized Unused Vacation Leave (Private)`

The part of a benefit that exceeds its cap is moved to the :guilabel:`Excess De Minimis` rule.

.. _payroll/ph/other_benefits:

13th month pay and other benefits
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The 13th month pay and the excess *de minimis* benefits share a single tax exemption of ₱90,000 per
year:

- :guilabel:`13th month`: The 13th month pay accumulated since it was last paid.
- :guilabel:`Other Benefits`: The part of the 13th month pay and excess *de minimis* benefits that
  is covered by the exemption, and is **not** taxable.
- :guilabel:`Taxable Other Benefits`: The part that exceeds the exemption, and is added to the
  taxable salary.

.. _payroll/ph/final_pay_rules:

Final pay
~~~~~~~~~

The following rules only apply to the :ref:`final payslip <payroll/ph/final_pay>` of an employee:

- :guilabel:`Leave Conversions`: The value of the unused paid time off allocated to the employee. It
  is fully taxable.
- :guilabel:`Separation Pay`: The pay due when the contract is terminated for an authorized cause,
  such as redundancy or retrenchment. It is not taxable.
- :guilabel:`Retirement Pay`: The pay due when the employee retires. It is not taxable.

.. _payroll/ph/deductions:

Contributions, taxes, and deductions
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The following rules determine the amounts deducted from the employee's pay:

- :guilabel:`SSS Contribution`, :guilabel:`PhilHealth Contribution`, and :guilabel:`Pag-IBIG
  Contribution`: The employee's share of the :ref:`mandatory contributions
  <payroll/ph/contributions>`.
- :guilabel:`Taxable Salary`: The amount used to compute the withholding tax, after deducting the
  mandatory contributions.
- :guilabel:`Withholding Tax`: The income tax withheld for the pay period.
- :guilabel:`Tax Annualization`: The difference between the tax due for the year and the tax already
  withheld.
- :guilabel:`SSS Salary Loan`, :guilabel:`SSS Calamity Loan`, :guilabel:`Pag-IBIG Multi-Purpose
  Loan`, :guilabel:`Pag-IBIG Calamity Loan`, and :guilabel:`Pag-IBIG Housing Loan`: The :ref:`loan
  repayments <payroll/ph/loans>` deducted from the employee's net pay.
- :guilabel:`Net Salary`: The amount paid to the employee.

.. _payroll/ph/employer_costs:

Employer costs
~~~~~~~~~~~~~~

The following rules compute the amounts paid by the employer. They do not affect the employee's net
pay:

- :guilabel:`Employer's SSS Contribution`, :guilabel:`Employer's PhilHealth Contribution`, and
  :guilabel:`Employer's Pag-IBIG Contribution`: The employer's share of the mandatory contributions.
- :guilabel:`Employer's EC Contribution`: The *Employees' Compensation* contribution, paid only by
  the employer and remitted to the |SSS|.
- :guilabel:`13th month provision`: The 13th month pay accrued during the pay period, equal to one
  twelfth of the basic salary after tardiness.
- :guilabel:`Fringe Benefit Tax`: The |FBT| on the fringe benefits of supervisory and managerial
  employees.

.. _payroll/ph/rule_categories:

Rule categories
---------------

:ref:`Rule categories <payroll/salary_rules/rule-categories>` determine how each rule is taxed, and
where its amount appears on the reports. When creating a custom salary rule, select the category
that matches the nature of the payment, so its amount is reported correctly.

The following table shows the main categories and the corresponding items of :ref:`Form 2316
<payroll/ph/2316>`:

.. list-table::
   :header-rows: 1
   :widths: 35 40 25

   * - Category
     - Salary rules
     - Form 2316 item
   * - :guilabel:`Basic`
     - Basic Salary
     - 39 (29 for |MWE| employees)
   * - :guilabel:`Holiday Pay`
     - Holiday Pay
     - 51A (30 for |MWE| employees)
   * - :guilabel:`Overtime Pay`
     - Overtime Pay
     - 50 (31 for |MWE| employees)
   * - :guilabel:`Night Shift Differential`
     - Night Shift Differential
     - 51B (32 for |MWE| employees)
   * - :guilabel:`Emergency Cost of Living Allowance`
     - Emergency Cost of Living Allowance
     - 42 (37 for |MWE| employees)
   * - :guilabel:`Taxable Allowance`
     - Cash Allowance, Leave Conversions
     - 44A
   * - :guilabel:`Taxable Allowance`
     - Taxable Other Benefits
     - 48
   * - :guilabel:`Taxable Non-Cash Earnings`
     - None by default
     - 44B
   * - :guilabel:`Non-Taxable Benefits`
     - Other Benefits
     - 34
   * - :guilabel:`De Minimis Benefits`
     - All *de minimis* benefits, up to their cap
     - 35
   * - :guilabel:`Mandatory Contributions`
     - Employee's SSS, PhilHealth, and Pag-IBIG contributions
     - 36
   * - :guilabel:`Non-Taxable Allowance`
     - Separation Pay, Retirement Pay, Expenses Reimbursement
     - 37
   * - :guilabel:`Taxes Withheld for Remittance`
     - Withholding Tax, Tax Annualization
     - 25A

.. note::
   The basic salary is reported net of tardiness and mandatory contributions in item 39. If an
   employee's basic salary for the year does not exceed ₱250,000, it is reported in item 29 instead.

.. _payroll/ph/rule_parameters:

Rule parameters
---------------

:ref:`Rule parameters <payroll/salary_rules/rule-parameters>` store the rates and caps used by the
salary rules. To view them, navigate to :menuselection:`Payroll app --> Configuration --> Salary -->
Rule Parameters`. The following parameters are specific to the Philippines:

- :guilabel:`Philippines: Tax Rates`
- :guilabel:`Philippines: Fringe Benefits Tax Rates`
- :guilabel:`Philippines: Monthly SSS Contribution`
- :guilabel:`Philippines: Monthly PhilHealth Contribution`
- :guilabel:`Philippines: Monthly Pag-IBIG Contribution`
- :guilabel:`Philippines: Worked Day Rates`
- :guilabel:`Philippines: De Minimis Caps`
- :guilabel:`Philippines: RDO region mapping`

.. important::
   It is **not** recommended to edit rule parameters unless a regulation has changed. When it has,
   add a new value with its start date rather than modifying the existing one, so payslips of past
   periods keep using the previous value.

.. _payroll/ph/time_types:

Time types
----------

To view the time types, navigate to :menuselection:`Payroll app --> Configuration --> Time
Management --> Time Types`. In addition to the generic time types, such as :guilabel:`Work` and
:guilabel:`Leave without pay`, the following :ref:`time types <payroll/work-entry-types>` are
available:

- **Statutory time off**: :guilabel:`Service Incentive Leave`, :guilabel:`Maternity Leave`,
  :guilabel:`Paternity Leave`, :guilabel:`Solo-Parent Leave`, :guilabel:`Special Leave For Women`,
  and :guilabel:`Domestic Violence Leave`.
- **Holidays**: :guilabel:`Regular Holiday`, :guilabel:`Double Holiday`, and :guilabel:`Special
  Non-Working Holiday`. They are used for :ref:`public holidays <payroll/ph/public_holidays>`, and
  cannot be selected in a time off request.
- **Working time**: :guilabel:`Overtime hours non recoverable - 150%`, :guilabel:`Night Shift`,
  :guilabel:`Night Shift - Overtime`, and :guilabel:`Tardiness`.

.. note::
   The Philippine premium rates apply to overtime hours, not the rate mentioned in the name of the
   time type. Refer to :ref:`premium pay rates <payroll/ph/premium_rates>`.

.. _payroll/ph/working_schedules:

Working schedules
-----------------

To view the :doc:`working schedules <../working_schedules>`, navigate to :menuselection:`Payroll app
--> Configuration --> Time Management --> Working Schedules`. Two working schedules are available by
default: :guilabel:`Philippines 40 hours/week` and :guilabel:`Philippines 48 hours/week`.

The number of working days per week in the schedule determines how the wage of hourly and daily paid
employees is converted to a monthly wage. Refer to :ref:`wage conversion
<payroll/ph/wage_conversion>`.

If the employees must work every day of the year, including rest days and holidays, enable
:guilabel:`Works Everyday (392.5 Factor)` on the working schedule.

.. _payroll/ph/public_holidays:

Public holidays
---------------

:doc:`Public holidays <../../time_off/public_holidays>` are configured in :menuselection:`Time Off
app --> Configuration --> Company Holidays`. The :guilabel:`Time Type` of a holiday determines how
it is paid. Select one of the following options:

- :guilabel:`Regular Holiday`: The day is paid even if it is not worked.
- :guilabel:`Double Holiday`: Two regular holidays fall on the same day.
- :guilabel:`Special Non-Working Holiday`: The premium only applies if the employee works.

.. important::
   Holidays added with the :guilabel:`Load Public Holidays` button use the generic :guilabel:`Public
   holiday` time type, and **no** holiday premium is computed for them. Change the :guilabel:`Time
   Type` of each holiday according to the annual presidential proclamation before running payroll.

.. _payroll/ph/work_locations:

Work locations
--------------

The minimum wage in the Philippines depends on the region. To define it, navigate to
:menuselection:`Employees app --> Configuration --> Employee --> Work Locations`, and create or open
a work location. In the :guilabel:`Statutory Minimum Wage (Daily)` field, enter the minimum wage of
the region.

This amount is used to compute the cap of the daily meal allowance, and is reported on Form 2316 for
|MWE| employees.

.. _payroll/ph/employee_configuration:

Employee configuration
======================

To create an employee record, navigate to :menuselection:`Payroll app --> Employees --> Employees`,
and click :guilabel:`New`. To update an existing record, click the employee. Enter the employee's
name, then configure the following tabs.

.. _payroll/ph/work_tab:

Work tab
--------

Set the :guilabel:`Department`, :guilabel:`Job Position`, and :guilabel:`Manager` in the *Work*
section. The :guilabel:`Job Title` is reported to the |SSS| for newly hired employees.

In the *Location* section, select the employee's :guilabel:`Usual Work Location`. Make sure a
:ref:`minimum wage <payroll/ph/work_locations>` is set on this location if the employee is a minimum
wage earner or receives a daily meal allowance.

.. _payroll/ph/personal_tab:

Personal tab
------------

.. _payroll/ph/private_contact:

Private contact section
~~~~~~~~~~~~~~~~~~~~~~~

Enter the employee's :guilabel:`Email`, :guilabel:`Phone`, and :guilabel:`Bank Accounts`.

.. important::
   The employee must have a minimum of one :ref:`trusted bank account <employees/private-contact>`
   to be included in a payment file.

.. _payroll/ph/personal_information:

Personal information section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The :guilabel:`First Name`, :guilabel:`Middle Name`, :guilabel:`Last Name`, and :guilabel:`Suffix`
are filled in automatically from the employee's name. Check them and correct them if needed, as they
are used on the |BIR| and |SSS| reports. Then, enter the employee's :guilabel:`Birthday`.

.. _payroll/ph/citizenship:

Citizenship section
~~~~~~~~~~~~~~~~~~~

- :guilabel:`Nationality (Country)`: Select the employee's nationality.
- :guilabel:`Non-resident`: Enable this option if the employee is a non-resident alien. It
  determines the |FBT| rate.
- :guilabel:`PhilHealth PIN`: Enter the employee's 12-digit PhilHealth Identification Number.
- :guilabel:`SS Number`: Enter the employee's 10-digit |SSS| number.
- :guilabel:`Pag-IBIG MID`: Enter the employee's 12-digit Pag-IBIG Membership ID.
- :guilabel:`TIN`: Enter the employee's |TIN|.
- :guilabel:`Branch Code`: The branch code is extracted from the :guilabel:`TIN`.
- :guilabel:`RDO Code`: Enter the code of the |RDO| where the employee is registered (e.g., `047` or
  `039A`).

.. _payroll/ph/location:

Location section
~~~~~~~~~~~~~~~~

- :guilabel:`Private Address`: Enter the employee's current address.
- :guilabel:`Registered Address`: Enter the address registered with the |BIR|, if different from the
  :guilabel:`Private Address`. If left blank, the private address is used on Form 2316.
- :guilabel:`Registered ZIP Code`: Enter the ZIP code of the registered address.
- :guilabel:`Foreign Address`: Enter the permanent address in the home country of a foreign
  employee. Leave this field blank for local employees.

.. _payroll/ph/payroll_tab:

Payroll tab
-----------

.. _payroll/ph/contract_overview:

Contract overview section
~~~~~~~~~~~~~~~~~~~~~~~~~

This section holds information that drives salary calculations. Ensure the following fields are
configured:

- :guilabel:`Employee Type`: Select the type of employment, such as :guilabel:`Regular`,
  :guilabel:`Probationary`, or :guilabel:`Seasonal`. The type is reported on Form 1604-C.
- :guilabel:`Contract`: Enter the start and end dates of the contract. For contracts with no end
  date, leave the second field blank.
- :guilabel:`Wage Type`: Select how the employee is paid:

  - :guilabel:`Fixed Wage`: The employee receives the same amount each pay period.
  - :guilabel:`Hourly Wage`: The employee is paid based on the hours worked. Enter the
    :guilabel:`Hourly Wage`.
  - :guilabel:`Daily Wage`: The employee is paid based on the days worked. Enter the
    :guilabel:`Daily Wage`.

- :guilabel:`Wage`: Enter the wage, and select the pay schedule, such as :guilabel:`month` or
  :guilabel:`half-month`. For daily paid employees, the amount is computed from the :guilabel:`Daily
  Wage`.

  .. important::
     For hourly paid employees, enter the wage expected for a full pay period. The PhilHealth
     contribution is based on this amount, not on the hourly wage.

- :guilabel:`Employee Rank`: Select the employee's rank:

  - :guilabel:`Rank-and-File`: The employee is entitled to holiday, overtime, and night shift
    premiums.
  - :guilabel:`Supervisory` or :guilabel:`Managerial`: The employee is not entitled to these
    premiums. Their fringe benefits are subject to the |FBT|, paid by the employer.

- :guilabel:`Main Employment`: Enable this option if this contract is the employee's main
  employment. It is reported on Form 2316.
- :guilabel:`Minimum Wage Earner`: Enable this option if the employee is paid the statutory minimum
  wage. Their basic salary, holiday pay, overtime pay, night shift differential, and cost of living
  allowance are exempt from income tax.
- :guilabel:`Pay Category`: Select :guilabel:`Filipino Employee`.
- :guilabel:`Previous Employment`: Create a :ref:`previous employment
  <payroll/ph/previous_employment>` record if the employee had another employer earlier in the year.

.. _payroll/ph/schedule:

Schedule section
~~~~~~~~~~~~~~~~

Select the employee's :ref:`working schedule <payroll/ph/working_schedules>` in the
:guilabel:`Working Hours` field.

.. _payroll/ph/inputs:

Inputs section
~~~~~~~~~~~~~~

Enter the recurring amounts granted to the employee on every payslip:

- :guilabel:`Emergency Cost of Living Allowance`
- :guilabel:`Rice Subsidy`
- :guilabel:`Laundry Allowance`
- :guilabel:`Daily Meal Allowance (Overtime / Night Shift)`
- :guilabel:`Cash Allowance`
- :guilabel:`Fringe Benefits - Cash`
- :guilabel:`Fringe Benefits - Non Cash`

.. note::
   One-time benefits, such as gifts, awards, or medical assistance, are added as :ref:`salary inputs
   <payroll/payslips/salary-inputs>` on the payslip instead.

.. _payroll/ph/previous_employment:

Previous employment
~~~~~~~~~~~~~~~~~~~

If an employee joins the company during the year, the income received from their previous employer
is needed to compute the tax annualization and the ₱90,000 exemption. It is also reported on Form
2316 and Form 1604-C.

In the :guilabel:`Previous Employment` field, type the name of the previous employer, then click
:guilabel:`Create and edit`. Fill in the form using the Form 2316 provided by the previous employer:

- *General Information*: Enter the :guilabel:`Employer's TIN`, :guilabel:`Employer's Address`, and
  :guilabel:`Employer's ZIP`.
- *Non-Taxable & Exempt Amounts*: Enter the amounts of items 29 to 37. The :guilabel:`Non-Taxable
  Income` is their total.
- *Taxable Amounts & Tax Withheld*: Enter the :guilabel:`Taxable Basic Salary`, :guilabel:`Taxable
  13th Month`, :guilabel:`Taxable Salaries & Other`, and :guilabel:`Tax Withheld`. The
  :guilabel:`Taxable Income` is the total of the first three amounts.

.. note::
   This record is only used for the calendar year in which the employee's first contract starts.

.. _payroll/ph/loans:

Payslip adjustments tab
-----------------------

|SSS| and Pag-IBIG loan repayments are deducted from the payslips with :doc:`payslip adjustments
<../salary_attachments>`. Click :guilabel:`Add Adjustment`, and configure the following fields:

- :guilabel:`Salary Rule`: Select the type of loan, such as :guilabel:`SSS Salary Loan` or
  :guilabel:`Pag-IBIG Housing Loan`.
- :guilabel:`Amount`: Enter the amount to deduct from **each** payslip.
- :guilabel:`Start Date`: Enter the date of the first deduction.
- :guilabel:`Repeat`: Enable this option, and enter the date of the last deduction in the
  :guilabel:`Until` field.

Then, click :guilabel:`Save & Close`.

.. example::
   An employee paid every half month repays an SSS salary loan of ₱2,000 per month. Enter `1,000.00`
   as the :guilabel:`Amount`, since the deduction applies to both payslips of the month.

.. _payroll/ph/run_payroll:

Run Philippines payroll
=======================

Before running payroll, the payroll officer must review the employees' :doc:`worked time
<../work_entries>` to confirm pay accuracy and catch errors. This includes checking that all time
off is approved, and that overtime, night shifts, and work on holidays are recorded.

.. _payroll/ph/premium_work:

Premium pay
-----------

To record hours that are paid with a premium, navigate to :menuselection:`Time Off app -->
Management --> Time Off`, click :guilabel:`New`, and configure the following fields:

- :guilabel:`Employee`: Select the employee who worked.
- :guilabel:`Time Type`: Select one of the following options:

  - :guilabel:`Work`: Regular hours worked on a holiday or rest day.
  - :guilabel:`Overtime hours non recoverable - 150%`: Hours worked beyond the working schedule.
  - :guilabel:`Night Shift`: Regular hours worked at night.
  - :guilabel:`Night Shift - Overtime`: Overtime hours worked at night.

- :guilabel:`Dates`: Select the date and the hours worked.

.. note::
   Only users with :guilabel:`Administrator` access rights for the **Time Off** app can select these
   time types.

If the date is a :ref:`public holiday <payroll/ph/public_holidays>` or a rest day in the employee's
working schedule, the corresponding premium is applied automatically. There is no need to select a
different time type.

.. example::
   An employee works overtime on a regular holiday. The overtime is recorded with the
   :guilabel:`Overtime hours non recoverable - 150%` time type, and appears on the payslip as
   :guilabel:`Overtime Hours - Regular Holiday`.

.. seealso::
   :ref:`Premium pay rates <payroll/ph/premium_rates>`

.. _payroll/ph/individual_payslip:

Individual payslip
------------------

To create a payslip for a single employee, navigate to :menuselection:`Payroll app --> Payslips -->
Payslips`, and click :guilabel:`New Off-Cycle`. Select the :guilabel:`Employee`, and modify the
period if needed. Then, follow these steps:

#. Review the worked time and the :ref:`salary inputs <payroll/payslips/salary-inputs>` at the top
   of the payslip. To add a one-time benefit, click the :icon:`add_2` :guilabel:`Add Inputs` card.
#. Check the amounts in the *Salary Computation* tab. Enable the :guilabel:`Show all` toggle to
   display every rule, including the employer contributions.
#. Click :guilabel:`Validate`.

.. note::
   - For the :guilabel:`Monetized Unused Vacation Leave (Private)` input, enter the number of
     **days**, not an amount.
   - If the employee joins or leaves during the period, there is no need to modify the dates of the
     payslip. The days out of the contract are excluded, and the basic salary is reduced
     accordingly.

.. seealso::
   :doc:`../payslips`

.. _payroll/ph/pay_run:

Pay run
-------

To create payslips for several employees at once, navigate to :menuselection:`Payroll app -->
Payslips --> Pay Runs`, and click :guilabel:`New`. In the :ref:`New Pay Run pop-up window
<payroll/new-pay-run-pop-up>`, select the :guilabel:`Employee Types`, the :guilabel:`Philippines:
Regular Pay` structure, and the :guilabel:`Period`, then click :guilabel:`Continue`.

Review the warnings, if any, then the payslips. When everything is correct, click
:guilabel:`Validate`.

.. seealso::
   :doc:`../pay_runs`

.. _payroll/ph/year_end:

Year-end payslip
----------------

The 13th month pay and the tax annualization are included automatically in the payslips of the last
pay period of the year, i.e., if the period ends between December 21 and December 31.

To include them in another payslip, open the *Other Info* tab of the payslip, and enable the
following options:

- :guilabel:`Includes 13th month`: Pays the 13th month pay accumulated since it was last paid.
- :guilabel:`Includes Tax Annualization`: Compares the tax due on the annual taxable income with the
  tax withheld during the year. The difference is refunded to, or deducted from, the employee.

.. _payroll/ph/final_pay:

Final payslip
-------------

When an employee leaves the company, first :ref:`register their end of collaboration
<employees/end-of-collaboration>`. The selected :guilabel:`End Reason` determines the pay due:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Pay
     - End reasons
   * - Separation pay (full rate)
     - :guilabel:`Separated (Automation)`, :guilabel:`Declared Redundant`, :guilabel:`Separated
       (Impossible Reinstatement)`
   * - Separation pay (half rate)
     - :guilabel:`Retrenched (To Prevent Losses)`, :guilabel:`Separated (Business Closure)`,
       :guilabel:`Separated (Disease)`
   * - Retirement pay
     - :guilabel:`Resigned: Retired`, :guilabel:`Retired (Optional)`, :guilabel:`Retired
       (Mandatory)`
   * - None
     - All other reasons

Then, create the payslip for the period that includes the departure date. In the *Other Info* tab,
the following options are enabled automatically. Modify them if needed:

- :guilabel:`Is Final Slip`: The payslip is the employee's last one. The unused paid time off is
  converted to cash.
- :guilabel:`Includes 13th month` and :guilabel:`Includes Tax Annualization`: These options are
  always enabled on a final payslip.
- :guilabel:`Includes Retirement Pay` and :guilabel:`Includes Separation Pay`: These options are
  enabled according to the :guilabel:`End Reason`.

.. important::
   For the half rate, the `Labor Code
   <https://lawphil.net/statutes/presdecs/pd1974/pd_442_1974.html>`_ guarantees at least one month's
   pay. If the employee has less than two years of service, check the :guilabel:`Separation Pay` in
   the *Salary Computation* tab, and :ref:`correct its total <payroll/payslips/computation>` before
   validating the payslip.

.. _payroll/ph/accounting_check:

Accounting check
----------------

The accounting process when running payroll has two components: :ref:`creating journal entries
<payroll/ph/journal>`, and :ref:`registering payments <payroll/ph/register_payment>`.

.. _payroll/ph/journal:

Journal entry creation
~~~~~~~~~~~~~~~~~~~~~~

When payslips are validated, a draft journal entry is created for each payslip. If the
:ref:`Anonymize Journal Entries <payroll/ph/settings>` setting is enabled, a single entry is created
for the whole pay run instead.

.. important::
   It must be decided if journal entries are created individually or merged *before* running
   payroll.

To review the entry of a payslip, click the :icon:`attach_money` :guilabel:`Journal Entry (Draft)`
smart button. If everything is correct, click :guilabel:`Post`.

The following accounts from the Philippine :abbr:`CoA (Chart of Accounts)` are used:

- `201020 Accounts Payable - Other Trade and Non-Trade`: Amounts due to other parties.
- `204010 SSS Premiums Payable`: Employee and employer |SSS| contributions to remit.
- `204020 PhilHealth Premiums Payable`: Employee and employer PhilHealth contributions to remit.
- `204030 HDMF Premiums Payable`: Employee and employer Pag-IBIG contributions to remit.
- `205030 Net Pay/Payroll Clearing`: Counterpart of the non-cash benefits.
- `205040 Salaries Payable`: Net salary owed to the employees.
- `206030 Withholding Tax on Compensation`: Income tax withheld, to remit to the |BIR|.
- `206050 Accrued Fringe Benefit Tax`: |FBT| to remit to the |BIR|.
- `601010 Salaries and Wages - Regular`: Default account of the salary journal.
- `601070 Other Bonuses and Allowances`: Cash fringe benefits and |FBT| expense.
- `601210 SSS Contributions Expense`: Employer's |SSS| and Employees' Compensation contributions.
- `601220 PhilHealth Contributions Expense`: Employer's PhilHealth contributions.
- `601230 HDMF Contributions Expense`: Employer's Pag-IBIG contributions.
- `601280 Other Personnel Benefits`: Non-cash fringe benefits.

.. _payroll/ph/register_payment:

Register payments
~~~~~~~~~~~~~~~~~

To pay the employees, click :guilabel:`Pay` on the payslip or the pay run. In the pop-up window,
select the :guilabel:`Mode`:

- :guilabel:`Manually`: The payment is made outside of Odoo.
- :guilabel:`CSV`: A payment file is generated. Click :guilabel:`Download` to download it.

Once the payment is made, click :guilabel:`Mark as Paid`.

.. _payroll/ph/payroll_reporting:

Payroll reporting
=================

The Philippines localization contains several reports unique to the Philippines. To access them,
navigate to :menuselection:`Payroll app --> Reporting`, and select one of the following reports:

.. list-table::
   :header-rows: 1

   * - Report
     - Frequency
     - Purpose
   * - :ref:`Form 1601-C <payroll/ph/1601c>`
     - Monthly
     - Remittance return of the income tax withheld on compensation
   * - :ref:`Form 2316 <payroll/ph/2316>`
     - Yearly
     - Certificate of compensation payment and tax withheld, for each employee
   * - :ref:`Form 1604-C <payroll/ph/1604c>`
     - Yearly
     - Information return of the income tax withheld on compensation, with the *alphalist* of
       employees
   * - :ref:`SSS Contribution <payroll/ph/sss>`
     - Monthly
     - Contribution file to upload to the |SSS| portal

.. important::
   Only employees with a validated or paid payslip in the period are included in the reports.

.. _payroll/ph/1601c:

Form 1601-C
-----------

To create the report, navigate to :menuselection:`Payroll app --> Reporting --> Form 1601-C`, and
click :guilabel:`New`. By default, the :guilabel:`Period` is the previous month. Then, follow these
steps:

#. Click :guilabel:`Populate` to load the employees.
#. Click the :guilabel:`Eligible Employees` smart button to check the list of employees, and remove
   any employee who should not be included.
#. Click :guilabel:`Process` to compute the items of the form.
#. Fill in the following items, if applicable:

   - :guilabel:`28. Tax Previously Remitted`
   - :guilabel:`29. Other Remittances`
   - :guilabel:`32. Surcharge`
   - :guilabel:`33. Interest`
   - :guilabel:`34. Compromise`

#. Click :guilabel:`Confirm`.

Use the amounts displayed to complete the form on the |BIR| filing platform. To modify a confirmed
report, click :guilabel:`Reset`.

.. image:: philippines/form-1601c.png
   :alt: A confirmed Form 1601-C report, with the amount of each item.

.. _payroll/ph/2316:

Form 2316
---------

To create the report, navigate to :menuselection:`Payroll app --> Reporting --> Form 2316`, and
click :guilabel:`New`. Configure the following fields:

- :guilabel:`Period`: By default, the period is the previous calendar year.
- :guilabel:`Employer Signatory Name`: Enter the name of the person who signs the form for the
  employer.
- :guilabel:`Only Departing Employees`: Enable this option to only include the employees who left
  the company.

Then, follow these steps:

#. Click :guilabel:`Populate` to load the employees, then click :guilabel:`Confirm`.
#. Click the :guilabel:`Eligible Employees` smart button.
#. Select the employees, and click :guilabel:`Generate Reports`. The PDFs are generated by a
   scheduled action that runs every hour.
#. Once the PDFs are available, click the file of an employee to download it.

.. tip::
   To generate the PDFs immediately, activate the :ref:`developer mode <developer-mode>`, navigate
   to :menuselection:`Settings app --> Technical --> Scheduled Actions`, open :guilabel:`Payroll:
   Generate pdfs`, and click :guilabel:`Run Manually`.

.. note::
   If information is missing for an employee, their PDF is not generated, and the missing
   information is listed in the chatter of the report. The following information is required:

   - **Employee**: name, |TIN|, |RDO| code, address, ZIP code, and birthday
   - **Company**: name, Tax ID, address, and ZIP code
   - **Minimum wage earners**: minimum wage of the work location
   - **Previous employment**, if any: name, |TIN|, address, and ZIP code

.. _payroll/ph/1604c:

Form 1604-C
-----------

.. important::
   Confirm Form 1601-C for each month of the year, and Form 2316 for all employees, *before*
   creating Form 1604-C. A warning is displayed on the report if a month or an employee is missing.

To create the report, navigate to :menuselection:`Payroll app --> Reporting --> Form 1604-C`, and
click :guilabel:`New`. By default, the :guilabel:`Period` is the previous calendar year. Then,
follow these steps:

#. Click :guilabel:`Populate` to load the employees.
#. Click the :guilabel:`Eligible Employees` smart button to check the list of employees.
#. Return to the report, and click :guilabel:`Confirm`.
#. Click :guilabel:`Generate Files`. Two files are added to the chatter:

   - The alphalist, a `.dat` file to submit to the |BIR|.
   - A summary of the amounts per month, in an `.xlsx` file.

.. _payroll/ph/sss:

SSS Contribution
----------------

To create the report, navigate to :menuselection:`Payroll app --> Reporting --> SSS Contribution`,
and click :guilabel:`New`. Then, follow these steps:

#. Check the :guilabel:`Period`, and click :guilabel:`Populate` to load the employees.
#. Click the :guilabel:`Eligible Employees` smart button. Check the *Remarks* of each employee, and
   modify them if needed: :guilabel:`Regular`, :guilabel:`Newly Hired`, :guilabel:`Terminated`, or
   :guilabel:`No Earnings`.
#. Return to the report, and click :guilabel:`Confirm`.
#. Click :guilabel:`Export File`. The `.txt` file to upload to the |SSS| portal is added to the
   report and its chatter.

.. note::
   - The :guilabel:`SS Number` of the company and of each employee is required, as well as the
     :guilabel:`Job Title` of newly hired employees.
   - Employees included in a confirmed report are excluded from other reports for the same period.

.. _payroll/ph/understanding:

Understanding Philippines payroll
=================================

.. note::
   The rates and caps below are the ones applicable in 2026.

.. _payroll/ph/wage_conversion:

Wage conversion
---------------

Contributions are defined per month, and premiums per hour. The wage is therefore converted from one
schedule to another using a number of days per year set by the |DOLE|:

.. math::

   \text{Monthly wage} = \frac{\text{Daily wage} \times \text{Days per year}}{12}

.. list-table::
   :header-rows: 1

   * - Wage type
     - Working schedule
     - Days per year
   * - Fixed wage
     - Any
     - 365
   * - Hourly or daily wage
     - 5 days per week
     - 261
   * - Hourly or daily wage
     - 6 days per week
     - 313
   * - Hourly or daily wage
     - 7 days per week
     - 365, or 392.5 if :guilabel:`Works Everyday (392.5 Factor)` is enabled

.. _payroll/ph/premium_rates:

Premium pay rates
-----------------

The following rates apply to the hourly wage of rank-and-file employees. Supervisory and managerial
employees do not receive these premiums.

.. list-table::
   :header-rows: 1

   * - Day
     - Regular hours
     - Overtime
     - Night shift
     - Night shift overtime
   * - Ordinary day
     - 100%
     - 125%
     - 110%
     - 137.5%
   * - Rest day
     - 130%
     - 169%
     - 143%
     - 185.9%
   * - Special non-working holiday
     - 130%
     - 169%
     - 143%
     - 185.9%
   * - Special non-working holiday on a rest day
     - 150%
     - 195%
     - 165%
     - 214.5%
   * - Regular holiday
     - 200%
     - 260%
     - 220%
     - 286%
   * - Regular holiday on a rest day
     - 260%
     - 338%
     - 286%
     - 371.8%
   * - Double holiday
     - 300%
     - 390%
     - 330%
     - 429%
   * - Double holiday on a rest day
     - 390%
     - 507%
     - 429%
     - 557.7%

.. _payroll/ph/contributions:

Mandatory contributions
-----------------------

Contributions are computed per month, then divided according to the pay schedule. For example, half
of the monthly contribution is deducted from each payslip of an employee paid every half month.

.. list-table::
   :header-rows: 1

   * - Contribution
     - Base
     - Employee
     - Employer
   * - SSS
     - Taxable cash earnings, converted to a *monthly salary credit* of up to ₱35,000
     - 5%, up to ₱1,750
     - 10%, up to ₱3,500
   * - Employees' Compensation
     - Same as SSS
     - None
     - ₱10, or ₱30 from a monthly salary credit of ₱15,000
   * - PhilHealth
     - Monthly wage
     - 2.5%, from ₱250 to ₱2,500
     - 2.5%, from ₱250 to ₱2,500
   * - Pag-IBIG
     - Basic salary and cost of living allowance
     - 2% (1% up to ₱1,500), up to ₱200
     - 2%, up to ₱200

.. _payroll/ph/de_minimis_caps:

De minimis caps
---------------

.. list-table::
   :header-rows: 1

   * - Benefit
     - Tax-exempt cap
   * - Rice subsidy
     - ₱2,500 per month
   * - Laundry allowance
     - ₱400 per month
   * - Uniform and clothing allowance
     - ₱8,000 per year
   * - Actual medical assistance
     - ₱12,000 per year
   * - Medical cash allowance to dependents
     - ₱2,000 per semester
   * - Employee achievement awards
     - ₱12,000 per year
   * - Christmas and major anniversary gifts
     - ₱6,000 per year
   * - CBA and productivity incentive schemes
     - ₱12,000 per year
   * - Daily meal allowance
     - 30% of the minimum wage of the work location, per day worked
   * - Monetized unused vacation leave
     - 12 days per year

.. _payroll/ph/withholding_tax:

Withholding tax
---------------

The withholding tax is computed on the taxable salary of the pay period. The following table applies
to employees paid every half month:

.. list-table::
   :header-rows: 1

   * - Taxable salary
     - Withholding tax
   * - Up to ₱10,417
     - None
   * - ₱10,417 to ₱16,667
     - 15% of the excess over ₱10,417
   * - ₱16,667 to ₱33,333
     - ₱937.50 + 20% of the excess over ₱16,667
   * - ₱33,333 to ₱83,333
     - ₱4,270.70 + 25% of the excess over ₱33,333
   * - ₱83,333 to ₱333,333
     - ₱16,770.70 + 30% of the excess over ₱83,333
   * - Over ₱333,333
     - ₱91,770.70 + 35% of the excess over ₱333,333

The tax annualization uses the annual table instead:

.. list-table::
   :header-rows: 1

   * - Annual taxable income
     - Tax due
   * - Up to ₱250,000
     - None
   * - ₱250,000 to ₱400,000
     - 15% of the excess over ₱250,000
   * - ₱400,000 to ₱800,000
     - ₱22,500 + 20% of the excess over ₱400,000
   * - ₱800,000 to ₱2,000,000
     - ₱102,500 + 25% of the excess over ₱800,000
   * - ₱2,000,000 to ₱8,000,000
     - ₱402,500 + 30% of the excess over ₱2,000,000
   * - Over ₱8,000,000
     - ₱2,202,500 + 35% of the excess over ₱8,000,000

.. _payroll/ph/fringe_benefit_tax:

Fringe benefit tax
------------------

The |FBT| is paid by the employer on the *grossed-up monetary value* of the benefits:

.. math::

   \text{FBT} = \frac{\text{Fringe benefits}}{65\%} \times 35\%

For non-resident employees, the rate is 25%, and the benefits are divided by 75%.

.. _payroll/ph/final_pay_calculation:

Final pay
---------

.. math::

   \text{Separation pay (full rate)} = \text{Monthly wage} \times \text{Years of service}

.. math::

   \text{Separation pay (half rate)} = \frac{\text{Monthly wage}}{2} \times \text{Years of service}

.. math::

   \text{Retirement pay} = \text{Daily wage} \times 22.5 \times \text{Years of service}

A fraction of at least six months counts as one year of service. For the full rate, the separation
pay is never lower than one month's wage.

.. _payroll/ph/calculation_examples:

Calculation examples
====================

All examples use the 2026 rates and a pay schedule of half a month.

.. _payroll/ph/example_fixed_wage:

Fixed wage
----------

Calculate the August 1 - 15 payslip for Emma Granger, a rank-and-file employee with a wage of
₱37,500 per half month.

**1. Calculate the contributions:**

- SSS: The monthly salary (37,500 × 2 = 75,000) exceeds the maximum monthly salary credit of 35,000.
  The monthly contribution is 1,750, and the contribution for the period is 1,750 / 2 = 875.00.
- PhilHealth = 37,500 × 2.5% = 937.50
- Pag-IBIG = 200 / 2 = 100.00

**2. Calculate the withholding tax:**

- Taxable salary = 37,500 - 875 - 937.50 - 100 = 35,587.50
- Withholding tax = 4,270.70 + (35,587.50 - 33,333) × 25% = 4,834.33

**3. Calculate the net salary:**

.. math::

   \text{Net salary} = 35,587.50 - 4,834.33 = 30,753.17

.. _payroll/ph/example_mwe:

Minimum wage earner
-------------------

Calculate the August 1 - 15 payslip for Michael Williams, a minimum wage earner with a daily wage of
₱1,380 and a working schedule of 48 hours per week (6 days).

**1. Calculate the basic salary:**

- Basic salary = 13 days × 1,380 = 17,940.00

**2. Calculate the contributions:**

- SSS: The monthly salary (17,940 × 2 = 35,880) reaches the maximum monthly salary credit of 35,000.
  The contribution for the period is 1,750 / 2 = 875.00.
- PhilHealth: The daily wage is converted to a wage per half month: 1,380 × 313 / 24 = 17,997.50.
  The contribution is 17,997.50 × 2.5% = 449.94.
- Pag-IBIG = 200 / 2 = 100.00

**3. Calculate the net salary:**

The basic salary of a minimum wage earner is exempt from income tax, so the withholding tax is 0.

.. math::

   \text{Net salary} = 17,940 - 875 - 449.94 - 100 = 16,515.06

.. _payroll/ph/example_premium_pay:

Premium pay
-----------

Calculate the August 16 - 31 payslip for :ref:`Michael Williams <payroll/ph/example_mwe>`, who works
8 regular hours and 2 hours of night shift overtime on a double holiday.

**1. Calculate the premiums:**

- Hourly wage = 1,380 / 8 = 172.50
- Holiday pay = 10 hours × 172.50 × 200% = 3,450.00
- Overtime pay = 2 hours × 172.50 × 190% = 655.50
- Night shift differential = 2 hours × 172.50 × 39% = 134.55

.. note::
   Each hour of night shift overtime is paid at 200% + 190% + 39% = 429% of the hourly wage, which
   corresponds to the rate in the :ref:`premium pay table <payroll/ph/premium_rates>`.

**2. Calculate the gross earnings:**

- Gross earnings = 17,940 + 3,450 + 655.50 + 134.55 = 22,180.05

**3. Calculate the net salary:**

The contributions are the same as in the previous example, as the maximum SSS contribution was
already reached. The premiums of a minimum wage earner are exempt from income tax.

.. math::

   \text{Net salary} = 22,180.05 - 875 - 449.94 - 100 = 20,755.11

.. image:: philippines/payslip.png
   :alt: The payslip of the example, with the double holiday time cards and the computed rules.

.. _payroll/ph/example_benefits:

Benefits exceeding ₱90,000
--------------------------

Calculate the August 16 - 31 payslip for :ref:`Emma Granger <payroll/ph/example_fixed_wage>`, who
receives the following benefits for the first time this year:

- Actual medical assistance: 90,000
- Employee achievement awards: 120,000
- CBA and productivity incentive schemes: 40,000

**1. Split the benefits:**

.. list-table::
   :header-rows: 1

   * - Benefit
     - Amount
     - De minimis cap
     - Excess
   * - Actual medical assistance
     - 90,000
     - 12,000
     - 78,000
   * - Employee achievement awards
     - 120,000
     - 12,000
     - 108,000
   * - CBA and productivity incentive schemes
     - 40,000
     - 12,000
     - 28,000
   * - **Total**
     - **250,000**
     - **36,000**
     - **214,000**

- Other benefits (tax-exempt) = 90,000
- Taxable other benefits = 214,000 - 90,000 = 124,000

**2. Calculate the withholding tax:**

- Taxable salary = 37,500 + 124,000 - 875 - 937.50 - 100 = 159,587.50
- Withholding tax = 16,770.70 + (159,587.50 - 83,333) × 30% = 39,647.05

**3. Calculate the net salary:**

.. math::

   \text{Net salary} = 37,500 + 250,000 - 1,912.50 - 39,647.05 = 245,940.45

.. _payroll/ph/example_final_payslip:

Final payslip
-------------

Calculate the September 1 - 15 payslip for :ref:`Emma Granger <payroll/ph/example_benefits>`, who
joined on January 1 and is declared redundant on September 15.

**1. Calculate the 13th month pay:**

- Basic salary since January 1 = 17 payslips × 37,500 = 637,500
- 13th month pay = 637,500 / 12 = 53,125.00

As the ₱90,000 exemption was already used in August, the 13th month pay is fully taxable.

**2. Calculate the separation pay:**

- Years of service = 1 (more than six months)
- Separation pay = 37,500 × 2 × 1 = 75,000.00

**3. Calculate the withholding tax:**

- Taxable salary = 37,500 + 53,125 - 875 - 937.50 - 100 = 88,712.50
- Withholding tax = 16,770.70 + (88,712.50 - 83,333) × 30% = 18,384.55

**4. Calculate the tax annualization:**

- Annual taxable income = 15 × 35,587.50 + 159,587.50 + 88,712.50 = 782,112.50
- Tax due = 22,500 + (782,112.50 - 400,000) × 20% = 98,922.50
- Tax withheld = 15 × 4,834.33 + 39,647.05 + 18,384.55 = 130,546.55
- Refund = 130,546.55 - 98,922.50 = 31,624.05

**5. Calculate the net salary:**

.. math::

   \text{Net salary} &= 37,500 + 53,125 + 75,000 \\
   &\quad - 1,912.50 - 18,384.55 + 31,624.05 \\
   &= 176,952.00

.. image:: philippines/payslip-final.png
   :alt: The final payslip of the example, with the 13th month, separation pay, and tax refund.

.. _payroll/ph/example_fringe_benefits:

Fringe benefits
---------------

Calculate the August 1 - 15 payslip for Simon Jones, a managerial employee with a wage of ₱47,500
per half month, who receives ₱30,000 of fringe benefits in cash, and ₱5,000 of non-cash fringe
benefits.

**1. Calculate the fringe benefit tax, paid by the employer:**

- Grossed-up monetary value = 35,000 / 65% = 53,846.15
- Fringe benefit tax = 53,846.15 × 35% = 18,846.15

**2. Calculate the contributions:**

- SSS = 1,750 / 2 = 875.00
- PhilHealth = 47,500 × 2.5% = 1,187.50
- Pag-IBIG = 200 / 2 = 100.00

**3. Calculate the withholding tax:**

- Taxable salary = 47,500 - 875 - 1,187.50 - 100 = 45,337.50. The fringe benefits of a managerial
  employee are not included.
- Withholding tax = 4,270.70 + (45,337.50 - 33,333) × 25% = 7,271.83

**4. Calculate the net salary:**

.. math::

   \text{Net salary} = 47,500 + 30,000 - 2,162.50 - 7,271.83 = 68,065.67
