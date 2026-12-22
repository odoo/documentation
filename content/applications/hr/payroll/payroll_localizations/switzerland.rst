===========
Switzerland
===========

The Switzerland payroll localization covers salary computations for employees, including both
employee and employer payroll taxes.

Before configuring the Switzerland localization, refer to the general :doc:`payroll <../../payroll>`
documentation, which includes the basic information for all localizations, as well as all universal
settings and fields.

.. _payroll/sw/apps:

Apps & modules
==============

:ref:`Install <general/install>` the following modules to get all the features of the Switzerland
payroll localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Dependencies
     - Description
   * - :guilabel:`Switzerland - Swissdec Certified ELM 5.0 - Payroll`
     - `l10n_ch_hr_payroll`
     - - hr_payroll
       - hr_work_entry_holidays
       - hr_payroll_holidays
       - iap
     - - Employee Details
       - Employee Contracts
       - Passport based Contract
       - Allowances/Deductions
       - Allow to configure Basic/Gross/Net Salary
       - Employee Payslip
       - Integrated with Leaves Management
       - Compute payslips according to ELM 5 standard
   * - :guilabel:`Swissdec Certified Payroll ELM 5.3`
     - `l10n_ch_hr_payroll_elm_transmission_5_3`
     - - l10n_ch_hr_payroll
     - - Extends the certification to ELM 5.1 and ELM 5.3
       - Adds various quality of life improvements, such as:
         - Possibility to attribute LPP amounts in %
         - Add custom amounts for employer parts for LAAC and IJM

.. seealso::
   :doc:`Configure the Switzerland fiscal localization
   <../../../finance/fiscal_localizations/switzerland>`

General configurations
======================

First, the company must be configured. Navigate to :menuselection:`Settings app --> Users &
Companies --> Companies`. From the list, select the desired company, and configure the following
fields:

- :guilabel:`Company Name`: Enter the business name in this field.
- :guilabel:`Address`: Complete the full address, including the :guilabel:`City`, :guilabel:`State`,
  :guilabel:`Zip Code`, and :guilabel:`Country`.
- :guilabel:`Tax ID`: Enter one of the following types of IDs in the field:

  - :abbr:`UIDB (Unique Business Identification Number)`: A 9-digit identification number in the
    format of `CHE-XXX.XXX.XXX`, which uniquely identifies a business entity across Swiss government
    offices, social insurance bodies, and tax authorities.
  - :abbr:`LEI (Legal Entity Identifier)`: A 20-character alphanumeric code used to uniquely
    identify legal entities globally
  - :abbr:`DUNS (Data Universal Numbering System)`: A nine-digit business identifier issued by Dun &
    Bradstreet.

- :guilabel:`Currency`: By default, :abbr:`CHF (Confoederatio Helvetica Franc,)` is selected. If
  not, select :guilabel:`CHF` from the drop-down menu.
- :guilabel:`Phone`: Enter the company phone number.
- :guilabel:`Email`: Enter the email used for general contact information.

Payroll configurations
======================

Additional configurations are required in the **Payroll** app, including :ref:`settings
<payroll/sw/payroll_settings>`, :ref:`work locations <payroll/sw/locations>`, :ref:`wage statements
<payroll/sw/wage_statements>`, :ref:`insurances <payroll/sw/insurances>`, and :ref:`taxes
<payroll/sw/source_tax>`. Configure the various sections below.

.. _payroll/sw/payroll_settings:

Payroll settings
----------------

To configure the **Payroll** app settings, navigate to :menuselection:`Payroll app --> Settings`,
and scroll to the *Swiss Localization* section. Configure the following fields:

- :guilabel:`Post Box`: If the business receives letters by mail, enter the post box information.
- :guilabel:`Identification Number (IDE-OFS)`: Enter the company's identification number assigned by
  the Swiss Federal Statistical Office.
- :guilabel:`Contact Person`: Enter the :guilabel:`Name`,:guilabel:` E-Mail`, and :guilabel:`Phone`
  number of the person responsible for payroll related communications with various institutions.
- :guilabel:`Delegate Payroll`: If a fiduciary is handling payroll, check this box and additional
  fields appear. Enter the :guilabel:`Delegate Name`, :guilabel:`Delegate Identification Number
  (IDE-OFS)`, and :guilabel:`Address` for the fiduciary.
- :guilabel:`Statistics Pay Agreement`: If data is transmitted to the Federal Office of Statistics,
  select the agreement using the drop-down menu.
- :guilabel:`Statistics Payroll Unit`: Enter the unit used for the statistics.
- :guilabel:`Transmission Language`: Select the language for the SwissDec transmissions.
- :guilabel:`30 Day Method`: Check this box if wage calculations are based on the *30 Day Method*
  instead of the real days of the month.
- :guilabel:`Agricultural Company`: If the business is in the agricole sector, check this box. When
  enabled, more fields appear on employee forms.

.. _payroll/sw/locations:

Work locations
--------------

Next, the various work addresses must be configured. To add an address, navigate to
:menuselection:`Payroll app --> Configuration --> Work Locations`, and the *Work addresses*
dashboard loads. To add a new address, click :guilabel:`New` and a blank work address form loads.
Fill out the following fields on the form:

- :guilabel:`Company`: The current company populates this field by default, but can be changed if
  necessary.
- :guilabel:`Address`: Select the business from the drop-down menu. Once selected, the
  :guilabel:`Address`, :guilabel:`Canton`, and :guilabel:`Municipality ID` are automatically
  populated, if the information is available. If the company is *not* found in the list, enter the
  address in this field.
- :guilabel:`Canton`: If associated with a selected :guilabel:`Address`, this field is automatically
  populated. If not, select the canton for the company using the drop-down menu.
- :guilabel:`Municipality ID`: Enter the company's municipality ID assigned to the business by the
  Swiss Federal Statistical Office.
- :guilabel:`BUR-REE-Number`: If working with the Federal Office of Statistics, enter the nine-digit
  alphanumeric BUR-REE-Number provided by the Swiss Federal Statistical Office.
- :guilabel:`InHouseID`: If working with the Federal Office of Statistics, enter the InHouseID
  provided by the Swiss Federal Statistical Office.
- :guilabel:`Weekly Hours`: Enter the standard 100% weekly work hours in this field. `40.00`
  populates this field by default, but can be changed.
- :guilabel:`Weekly lessons`: Enter the number of weekly lessons provided in this field. This field
  is **only** necessary if lessons are provided by the company, such as schools, professors, etc.

.. note::
   Typically a business received either a :guilabel:`BUR-REE-Number` *or* an :guilabel:`InHouseID`,
   not both.

.. image:: switzerland/work-address.png
   :alt: The work address for Stealthy Wood Switzerland, and its relevant information.

.. _payroll/sw/wage_statements:

Wage statements
---------------

A legal requirement for Swiss companies is to provide a wage statement to employees, either monthly
or annually. This is done by creating a *wage statement profile*. Multiple wage statement profiles
can be created, if required for different business units.

To configure the wage statements, navigate to :menuselection:`Payroll app --> Configuratoin --> Wage
Statements`, and the *Wage Statement Profile* dashboard loads. Click the :guilabel:`New` button, and
a blank wage statement form loads. Configure the following fields on the form:

- :guilabel:`Name`: Enter a name for the wage statement profile.
- :guilabel:`Company`: Select the company associated with the wage statement profile, using the
  drop-down menu. The current company populates this field, by default. This field **only** appears
  in a multi-company database.
- :guilabel:`F. Free Transportation`: Click this checkbox if free transportation is applicable.
- :guilabel:`Free meals or Lunch Vouchers`: Check this box if free meals or lunch vouchers are
  applicable.
- :guilabel:`Car Policy`: Click the radio button to select the company's car policy. The options
  are: :guilabel:`No Company Car`, :guilabel:`Employee Pays at least 0.9% per month`, or
  :guilabel:`To be clarified` if neither option is applicable.
- :guilabel:`Expense Policy`: Click the radio button to select the company's expense policy. The
  options are: :guilabel:`Approved`, :guilabel:`Effective Expenses according to Rz 52`, or
  :guilabel:`Based on Receipts`.
- :guilabel:`Expatriate Ruling Approved`: If the Expatriate Ordinance applies, check this box. When
  enabled, a :guilabel:`Canton` and :guilabel:`Date` field appear. Using the drop-down menu, select
  the canton in the corresponding field, and use the calendar selector to enter the date.
- :guilabel:`Other Fringe Benefits`: Add any other fringe benefits in this field.
- :guilabel:`Additional Text`: Enter any additional information to the wage statement in this field.
- :guilabel:`Fair Market Value`: If there is any employee participation in the company, check this
  box to add the fair market value information. When enabled, a :guilabel:`Canton` and
  :guilabel:`Date` field appear. Select the canton using the drop-down menu, and enter the date
  using the calendar selector.
- :guilabel:`Without Taxable Income`: Click this checkbox if the employee is without taxable income.
  When enabled, several other checkboxes appear. Click any of the various applicable boxes.

.. image:: switzerland/wage-statement.png
   :alt: A wage statement configured for a Swiss copany.

.. _payroll/sw/insurances:

Insurances
----------

It is best practice to configure the various insurances first, then configure them on the employee
form.

.. tip::
   All the insurances that work with SwissDec can be found `here
   <https://www.swissdec.ch/fr/data-receiver>`_ .

AVS/AC Insurances (Social Security)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`AVS (Assurance-vieillesse et survivants)`/:abbr:`AC (Assurance-chômage)`
insurances, navigate to :menuselection:`Payroll app --> Configuration --> AVS/AC Insurances`. On the
*AVS/AC Insurances* dashboard, click :guilabel:`New` and a blank form loads.

In the top-half of the form, fill out the following fields according to the contract with the
insurance company.:

- :guilabel:`Insurance Code (AK-nr.)`
- :guilabel:`Member number`
- :guilabel:`Sub-number` (if applicable)
- :guilabel:`Minimum Contributing Age`
- :guilabel:`Retirement Age (Male)`
- :guilabel:`Retirement Age (Female)`

Next, configure the various fields in the *Other Company Insurances* section. This is where the
company's LAA and LPP insurances are linked.

Ensure the *AVS/AC Rates* tab is configured. The legal rates are automatically added by Odoo, but
check the rates with the payroll department to ensure accuracy if any changes have occurred.
Additionally, update the :guilabel:`Admin Fees %`, which are added to the rate. Additional rates can
be added if applicable.

Last, ensure the *Exoneration and Thresholds* tab is configured correctly. The :guilabel:`AC
Threshold` and :guilabel:`Retirement Exoneration` is also added automatically by Odoo, but it is
recommended to confirm the values.

Compensation Funds(Family Compensation Fund)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the compensation fund , navigate to :menuselection:`Payroll app --> Configuration -->
Compensation Funds`, and click :guilabel:`New`. Enter the following information in the top-half of
the form:

- :guilabel:`Indemnity Fund Number`
- :guilabel:`Member Number`
- :guilabel:`Member Subnumber` (if applicable)

If the child allowance is paid by the compensation fund, check the box next to :guilabel:`Child
allowances paid by FCF`.

Next, configure the *Rates* section. Add a rate by clicking :guilabel:`Add a line`, and a blank line
appears. Configure the :guilabel:`From` date, :guilabel:`To` date, :guilabel:`Employee Rate (%)`,
and :guilabel:`Company Rate (%)` fields that apply to the company's canton.

Finally, add the different allowances to the *Child Allowance Scales* section. Add a child allowance
by clicking :guilabel:`Add a line`, and a blank line appears. Configure the :guilabel:`Min Age`,
:guilabel:`Max Age`, :guilabel:`Monthly Amount`, and if applicable, a :guilabel:`Suppl. Amount`
(supplementary amount).

.. _payroll/sw/laa:

LAA Insurances (Accident insurance)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`LAA (Loi fédérale sur l'assurance-accidents)` insurance, navigate to
:menuselection:`Payroll app --> Configuration --> LAA Insurances` and click :guilabel:`New`.
Configure the following fields in the top-half of the form:

- :guilabel:`Company`
- :guilabel:`Insurance Number`
- :guilabel:`UID-BFS Number` (not required)
- :guilabel:`Customer Number`
- :guilabel:`Contract Number`

Next, in the *LAA Groups* tab is where the various groups are added, if different policies apply to
the company. If not, only one group must be defined. Click :guilabel:`Add a line` and a *Create Laa
Group* pop-up window loads.

First, enter a :guilabel:`Name` for the group, then select the :guilabel:`Group Unit` letter
provided by the insurer. Next, configure the various fields for the group:

- :guilabel:`From`: This defines the start of the policy.
- :guilabel:`To`: This defines the end of the policy.
- :guilabel:`Threshold`: The maximum salary that is insured.
- :guilabel:`Occupational Rate (%)`: The percentage that is paid by the company.
- :guilabel:`Non-Occupational Rate (%)`: The percentage paid by the employee (Full or 50%)
- :guilabel:`Company part (%)`: The percentage the company pays towards the
  :guilabel:`Non-Occupational Rate`.

.. note::
   If the company pays the full :guilabel:`Non-Occupational Rate (%)`, it is defined in the
   *Insurances* tab on the employee profile.

LPP Insurances (Swiss Pension System)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`LPP (Loi sur la prévoyance professionnelle)` insurance, navigate to
:menuselection:`Payroll app --> Configuration --> LPP Insurances`. Click :guilabel:`New` and a blank
*LPP Insurances* form loads. Configure the following fields in the top-half of the form:

- :guilabel:`Name`
- :guilabel:`Company`
- :guilabel:`Insurance Code`
- :guilabel:`UID-BFS` (optional)
- :guilabel:`Customer Number`
- :guilabel:`Contract Number`
- :guilabel:`Payroll Unit` (optional)

In the *LPP Solution* section, click :guilabel:`Add a line` to add a solution. Multiple solutions'
can be added, for example, for different departments in the company. This information should be
provided by the insurance company, and is not required.

In the *Coordination* section, add the legal coordination of the pension, including the
:guilabel:`From` and :guilabel:`To` fields, the :guilabel:`Coordinated Deduction`, and the
:guilabel:`Maximum Amount`.

.. _payroll/sw/laac:

LAAC Insurances (Additional Accident Insurance)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`LAA (Loi fédérale sur l'assurance-accidents)` insurance, navigate to
:menuselection:`Payroll app --> Configuration --> LAAC Insurances`. On the *Additional Accident
Insurances* dashboard, click :guilabel:`New` and a blank form loads. Configure the following fields
on the form:

- :guilabel:`Name`
- :guilabel:`Company`
- :guilabel:`Insurance Code`
- :guilabel:`Customer Number`
- :guilabel:`Contract Number`

The *LAAC Solutions* tab is similar to the :ref:`LAA Groups <payroll/sw/laa>`. Multiple solutions
can be added if there are different policies that apply to the company. If not, only one solution
needs to be defined.

Click :guilabel:`Add a line` and a *Create Line* pop-up window loads. Configure the following
fields:

- :guilabel:`Solution Name`: The name for the solution.
- :guilabel:`Solution Type`: The *type* provided by the insurer.
- :guilabel:`Solution Number`: The number provided by the insurer.

Next, click :guilabel:`Add a line`, and a *Create Rate* pop-up window loads. Enter the following
information in the pop-up:

- :guilabel:`From` and :guilabel:`To`: Enter the start and end dates for the rate.
- :guilabel:`Wage From` & :guilabel:`Wage To`: Enter the insured salary amounts.
- :guilabel:`Custom Employer Rates`: If the insurance has an employer rate *other* than 0/50/100%,
  check this box. Additional fields appear when checked.
- :guilabel:`Male Rate (%)` and :guilabel:`Female Rate ($)`: Enter the rates for all male and female
  employees.
- :guilabel:`Employer Part`: Enter the employer's rate, either 0, 50, 100, or a custom number.

When done, click :guilabel:`Save & Close`, and the line appears on the *Create Line* pop-up window.
Click :guilabel:`Save & Close` to add the line and close the pop-up.

.. note::
   LAAC insurance is **not** mandatory, and is required only if it applies to the company.

IJM Insurances (Sickness Insurances)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`IJM (indemnité Journalière Maladie)` insurance, navigate to
:menuselection:`Payroll app --> Configuration --> IJM Insurances`. On the *Sickness Insurances*
dashboard, click :guilabel:`New` and a blank form loads. Configure the following fields on the form:

- :guilabel:`Name`
- :guilabel:`Company`
- :guilabel:`Insurance Code`
- :guilabel:`Customer Number`
- :guilabel:`Contract number`

Next, add the various solutions to the *IJM Solution* tab. The IJM solutions are similar to the
:ref:`LAAC Solutions <payroll/sw/laac>`. Multiple solutions can be added if there are different
policies that apply to the company.

Click :guilabel:`Add a line`, and a *Create Line* pop-up window loads. Enter the following
information in the pop-up:

- :guilabel:`Solution Name`: Enter a name for the solution.
- :guilabel:`Solution Type`: Select the insurance type provided by the insurer using the drop-down
  menu.
- :guilabel:`Solution Number`: Select the insurance number provided by the insurer using the
  drop-down menu.

Next, click :guilabel:`Add a line`, and a *Create Rate* pop-up window loads. Enter the following
information in the pop-up:

- :guilabel:`From` and :guilabel:`To`: Enter the start and end dates for the rate.
- :guilabel:`Wage From` & :guilabel:`Wage To`: Enter the insured salary amounts.
- :guilabel:`Custom Employer Rates`: If the insurance has an employer rate *other* than 0/50/100%,
  check this box. Additional fields appear when checked.
- :guilabel:`Male Rate (%)` and :guilabel:`Female Rate ($)`: Enter the rates for all male and female
  employees.
- :guilabel:`Employer Part`: Enter the employer's rate, either 0, 50, 100, or a custom number.

When done, click :guilabel:`Save & Close`, and the line appears on the *Create Line* pop-up window.
Click :guilabel:`Save & Close` to add the line and close the pop-up.

.. _payroll/sw/source_tax:

Source tax
----------

If some employees pay source taxes, first set up the source tax institutions, then configure the
necessary information on the :doc:`employee record <../../employees/new_employee>`.

To set up the source tax institutions, navigate to :menuselection:`Payroll app --> Configuration -->
Source Tax Institutions`, and the *Source Tax Institutions* dashboard loads. Click :guilabel:`New`
and a blank form loads. Configure the following fields for every institutions the company reports
source taxes to:

- :guilabel:`Name`
- :guilabel:`Company`
- :guilabel:`Canton`
- :guilabel:`Dpi Number` (tax source identification number assigned by the :abbr:`ACI
  (Administration cantonale des impôts)`)
- :guilabel:`Company Number`

Next, the import tax rates that need to be imported into Odoo must be defined. To define the rates,
navigate to :menuselection:`Payroll app --> Configuration --> Import Tax rates`, and an *Import Tax
Rates* pop-up window appears.

Select the :guilabel:`Import Mode`, either :guilabel:`Automatic Import` or :guilabel:`Manual File
Import`. :guilabel:`Automatic Import` allows for the importation of **all** the rates from every
canton (the :guilabel:`Import every canton` option), *or* only the rates from **one** specific
canton (the :guilabel:`Import one canton` option).

If :guilabel:`Automatic Import` is selected, define the :guilabel:`Tax Year`, and if importing only
one canton's tax rates, select the :guilabel:`Canton` as well. Click the :guilabel:`Import from Tax
Administration` button when done, and the tax rates are imported automatically.

.. note::
   Importing tax rates takes some time. If importing information for *all* cantons, it may take
   longer.

If :guilabel:`Manual File Import` is selected, click the :icon:`fa-paperclip` :guilabel:`Tax Files`
button, navigate to the file, and click :guilabel:`Open` to upload it. Click the :guilabel:`Import
tax Rates` button to upload the information.

.. tip::
   A txt file can be `downloaded
   <https://www.estv.admin.ch/fr/baremes-impot-a-la-source-importation-systemes-de-comptabilite-salariale>`_
   and modified to upload.

To check which rates were imported, navigate to :menuselection:`Payroll app --> Configuration  -->
Rule Parameters`, and declare source taxes with :ref:`SwissDec transmission <payroll/sw/swissdec>`.

Employees
=========

Every employee being paid must have their employee profiles configured for the Switzerland payroll
localization. Additional fields are present after configuring the database for Switzerland.

To update an employee form, open the :menuselection:`Employees` app and click on the desired
employee record. On the employee form, configure the required fields in the related tabs.

Work tab
--------

Ensure the :guilabel:`Work Address` for the employee in the *Location* section of the *Work* tab is
populated.

Personal tab
------------

Ensure the employee has a minimum of one :ref:`trusted bank account <employees/private-contact>`
listed in the :guilabel:`Bank Accounts` field in the *Private Contact* section.

These accounts are used to pay the employee, via an automation through a NACHA payment file. Payroll
**cannot** be processed for employees without a *trusted* :ref:`bank account
<employees/private-contact>`. If no trusted bank account is set, a warning appears on the
**Payroll** dashboard and an error occurs when attempting to run payroll.

.. _payroll/sw/citizen:

Citizenship
~~~~~~~~~~~

If the employee is :guilabel:`Subject To Source Tax`, check the corresponding box. This is typically
for foreign residents without a C permit, cross-border commuters, and non-residents.

.. _payroll/sw/family:

Family
~~~~~~

Configure the :guilabel:`Marital Status` field and, if applicable, the :guilabel:`Marital Status
Start Date` field.

For the Swiss family allowance, it is required to configure all children in the household in the
*Family* section.

To add a child, click :guilabel:`Add a line` in the *Children Information* section, and a *Create
L10N Ch Children* pop-up window loads. Configure the various fields on the form, then click
:guilabel:`Save & Close` if adding only one child, or click :guilabel:`Save & New` to save the child
information and add another.

.. note::
   No fields in the *Personal* tab are required, however some fields may cause errors when
   generating payslips, indicating some information is missing. Configure any fields causing errors,
   or the transmission via SwissDec won't work.

Statistics
~~~~~~~~~~

In the :guilabel:`Study Level` field, use the drop-down menu to select one of the available options
beginning with `Swiss`.

Payroll tab
-----------

Contract overview
~~~~~~~~~~~~~~~~~

Fill out all the contract related fields. Ensure the :guilabel:`Pay Category` is set to
:guilabel:`Switzerland: Employee`

Schedule
~~~~~~~~

Set the :guilabel:`Working Hours`, :guilabel:`Timezone`, and :guilabel:`Weekly Hours` fields, and
the :guilabel:`Weekly Lessons` field if applicable. If the  :guilabel:`Weekly Hours` changes, the
occupational rate is calculated automatically.

.. note::
   These values don't have any influence on the monthly wage. If an employee works less and also
   receives a lesser salary, both must be changed.

Wages
~~~~~

Enter the monthly, hourly or lesson wage, which will be used for the payslip calculation. If the
13th or even 14th month rule applies, select it. The contractual rate will be set to 8.333%
automatically.

Monthly wage Types
~~~~~~~~~~~~~~~~~~

If the employee receives additional wage types each month, add them here.

It is important to choose the right wage type, since each type has specific *rules* behind it. To
check all the available wage types, navigate to :menuselection:`Payroll app --> Configuration -->
Wage Types`.

To add a specific wage type only once, it can be done with a :ref:`one-time payment
<payroll/sw/one_time>`.

Insurances tab
--------------

The various configured :ref:`insurances <payroll/sw/insurances>` appear here.

Social insurance
~~~~~~~~~~~~~~~~

Choose one of the available insurances for the :guilabel:`AVS/AC Insurance` field using the
drop-down menu. If the :guilabel:`AVS Special Status` applies, select the status.

Compensation funds
~~~~~~~~~~~~~~~~~~

Choose the :guilabel:`Family` compensation fund for all employees, including those without children.
The child allowance is **only** calculated if :ref:`configured in the personal tab
<payroll/sw/family>`.

Accident insurance
~~~~~~~~~~~~~~~~~~

Select the :guilabel:`LAA Group` and :guilabel:`LAA Solution` that applies to the employee.

.. note::
   The employee deduction and the company rate for solution 1 is defined in the insurance
   configuration of the LAA Group.

Additional insurances
~~~~~~~~~~~~~~~~~~~~~

Add any applicable :guilabel:`LAAC Insurances` and :guilabel:`IJM Insurances` using the drop-down
menus.

LPP
~~~

Select the :guilabel:`LPP insurance` using the drop-down menu. The :guilabel:`Entry reason` and
:guilabel:`Date` are configured from the employee configuration.

Next, choose the :guilabel:`LPP Group`. Under :guilabel:`Contribution`, define the employee and
company part, either as the monthly total or as a percentage of the LPP wage.

Source-tax tab
--------------

This tab is **only** visible if the employee is :ref:`subject to source-tax <payroll/sw/citizen>`.
Configure the following fields in this tab:

Tax scale section
~~~~~~~~~~~~~~~~~

- :guilabel:`Tax Scale Type`: Choose either :guilabel:`Tariff Code`, :guilabel:`Predefined
  Category`, or :guilabel:`Open`. Each selection causes different fields to appear:

  - :guilabel:`Tariff Code`: A :guilabel:`Swiss Tax Scale` field appears. Select the applicable
    scale for the employee.
  - :guilabel:`Predefined Category`: A :guilabel:`Predefined Tax Scale` field appears. Select the
    applicable category for the employee.
  - :guilabel:`Open`: Define the scale in the :guilabel:`Open Tax Scale` field that appears.

- :guilabel:`Eligible Children Deduction`: Define the number of eligible children for deduction.
- :guilabel:`Swiss Church Tax`: Check this box if the employee is subject to Swiss church tax.
- :guilabel:`Specially Approved by the ACI`: Check this box if the source tax code was specially
  approved by the Cantonal Tax Administration.

Additional information section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Add the additional information for the source tax transmission:

- :guilabel:`Religious Denomination`: Select the employee's religious affiliation.
- :guilabel:`Working Days in Switzerland`: Enter the number of days per month (out of 20) the
  employee works.
- :guilabel:`Telework Percentage`: Enter the percentage the employee works remotely. This field is
  **only**  required for French employees crossing the border into Switzerland for work.
- :guilabel:`Other Employment`: If the employee has another job, check this box.
- :guilabel:`Other Employment Details`: This field appears if :guilabel:`Other Employment` is
  checked. Select :guilabel:`Unknown` if the other job salary details are unknown. Select
  :guilabel:`Total Percentage` or :guilabel:`Total Gross Monthly Income` if either values are known,
  then populate the corresponding field with the values.

Source tax entry, withdrawal, mutations section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

This section is relevant for the transmission of source taxes. When a change is made to the employee
profile that affects taxes, such as a change in marital status, Odoo automatically adds a mutation
to this section, so the required parties are notified.

Wage Statement Tab
------------------

This tab is where the wage statements are configured. These are generated for employees by the end
of the year. Choose the company template, so all the information is preconfigured.

.. note::
   This way, if the wage statements need to change for all employees simultaneously, navigate to the
   wage statement template and click :guilabel:`Update all wage statements`.

Payroll configuration
=====================

Several sections within the **Payroll** app install a Salary Structure, Structure Type, Rules, and
Parameters specific to Switzerland.

Salary structures & structure types
-----------------------------------

When the **l10n_us_hr_payroll** module is :ref:`installed <payroll/sw/apps>`, a new
:guilabel:`Salary Structure` gets installed, :guilabel:`Switzerland: Employee4`. This structure
includes one :guilabel:`Structure Type`, :guilabel:`Switzerland: ELM salaries`.

The :guilabel:`Salary Structure` contains all the individual :ref:`salary rules <payroll/sw/apps>`
that informs the **Payroll** app how to calculate employee payslips.

.. _payroll/sw/sw_rules:

Salary rules
------------

To view the salary rules that inform the salary structure what to do, navigate to
:menuselection:`Payroll app --> Configuration --> Structures` and expand the :guilabel:`Switzerland:
Employee` group to reveal the :guilabel:`Switzerland: ELM Salaries` structure type. Click
:guilabel:`Switzerland: ELM Salaries` to view the detailed salary rules.

Each rule defines how pay is calculated, taking into account factors such as commissions, bonuses,
taxes, and insurance. Click on an individual rule to view its configuration.

Each rule displays the :guilabel:`Swiss Wage Type Code`, the internal Odoo :guilabel:`Code`, the
:guilabel:`Category`, the :guilabel:`Salary Structure` it is associated with, the
:guilabel:`Sequence`, and if the wage type :guilabel:`Appears on Payslip` or :guilabel:`Contributes
to Employer Cost`. All these settings are preconfigured and should **not** be edited.

The *Display* tab provides styling options for the payslip, like color, format, or adding a
description.

The *Accounting* tab is used for all the **Accounting** app settings regarding the wage type, and
are preconfigured by Odoo. The :guilabel:`Debit Account`, :guilabel:`Credit Account`,
:guilabel:`Analytic Distribution`, :guilabel:`Debit Tax Grids` and :guilabel:`Credit Tax Grids` can
all be modified. The :guilabel:`Split on names` option can be enabled to split the accounting
entries by payslip name. The :guilabel:`Excluded from Net` option can be enabled to exclude the rule
from the net salary.

Rule parameters
---------------

Rule parameters are where some specific rules are outlined for salary and tax calculations. For
example, if source-taxes and download tax scales of a canton are activated, those parameters are
downloaded and visible in the rule parameters.

To view rule parameters, navigate to :menuselection:`Payroll app --> Configuration --> Rule
Parameters`. Here, all rule parameters are displayed with their linked :guilabel:`Salary Rules`,
which can be accessed. Review the parameters associated with a rule by looking for the
:guilabel:`Name` of the rule, and make any edits as needed.

.. important::
   Odoo adds updated rule parameters for the current calendar year. It is **not** recommended to
   edit rule parameters **unless a legal parameter has changed** and is different from the rule
   parameters created by Odoo. Check with all local and national regulations *before* making any
   changes to rule parameters.

Other input types
-----------------

Other wage types can be added to payslips, which are found by navigating to :menuselection:`Payroll
app --> Configuration --> Salary Input Types`. The :guilabel:`Switzerland - Swissdec Certified ELM
5.0 - Payroll` module automatically adds 193 different input types for Switzerland ELM Salaries. If
necessary, add more input types here.

Run Switzerland payroll
=======================

Before running paypoll, the payroll officer must validate employee :doc:`work entries
<../work_entries>` to confirm pay accuracy and catch errors. This includes checking that all time
off is approved and any overtime is appropriate.

Work entries sync based on the employee's :doc:`contract <../contracts>` configuration. Odoo pulls
from the assigned working schedule, attendance records, planning schedule, and approved time off.

Any :ref:`discrepancies or conflicts <payroll/conflicts>` must be resolved, then the work entries
can be :ref:`regenerated <payroll/regenerate-work-entries>`.

Once everything is correct, draft payslips can be :ref:`created individually
<payroll/payslips/process>` or in :doc:`groups <../pay_runs>`, referred to in the **Payroll** app as
*Pay Runs*.

.. important::
   Choose :guilabel:`Switzerland: ELM Salaries` for the :guilabel:`Salary Structure` for the pay
   run.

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

Accounting check
----------------

The accounting process when running payroll has two components: :ref:`creating journal entries
<payroll/sw/journal>`, and :ref:`registering payments <payroll/sw/register>`.

.. _payroll/sw/journal:

Journal entry creation
~~~~~~~~~~~~~~~~~~~~~~

After payslips are confirmed and validated, journal entries are posted either individually, or in a
batch. The journal entry is created first as a draft.

.. important::
   It must be decided if journal entries are done individually or in batches *before* running
   payroll.

If everything seems correct on the journal entry draft, post the journal entries.

.. _payroll/sw/register:

Register Payments
-----------------

After the :ref:`journal entries <payroll/sw/journal>` are validated, Odoo can generate payments.

.. important::
   To generate payments from payslips, employees **must** have a *trusted* bank account. If the
   employee's bank account is *not* marked as `trusted`, NACHA files **cannot** be generated through
   Odoo.

Payments can be :guilabel:`Grouped by Partner` if there is a partner associated with a salary rule.

Close Payroll
-------------

If there are no errors, payroll is completed for the pay period.

.. _payroll/sw/one_time:

One-time payments
=================

One-time payments are used to pay out an extra payment, like a bonus. This is done by navigating to
:menuselection:`Payroll app --> Employees --> Employees`, and click on the employee being given a
one-time payment. Click the :icon:`fa-money` :guilabel:`One Time Payment` smart button, and a
calendar loads.

Click on the payment date in the calendar and a *New Event* pop-up window loads. Select the
:guilabel:`Wage Type` and :guilabel:`Pay Period`. Next, enter the :guilabel:`Amount`, in either
hours or Swiss francs, depending on the selection made for the :guilabel:`Wage Type`. If necessary,
add any additional information in the :guilabel:`Additional Description` field.

In the pay run the one-time payment is part of, the new wage type appears.

Illness leave
=============

If employees are sick and on illness leave, and their payslip must be modified, create a :ref:`time
off entry <time_off/missing>`. The :guilabel:`Time Off Type` should be set to :guilabel:`Illness
leave`. Next, define the :guilabel:`Continued Pay %` (the percentage of the employee's salary paid
during illness leave) and the :guilabel:`Disability %` of the configured :guilabel:`Continued Pay
%`. The pay for the employee's illness leave then appears on the related payslips.

.. _payroll/sw/swissdec:

SwissDec transmission
=====================

In Odoo, it is possible to create monthly and yearly transmissions via SwissDec. The transmission
process is the same for both methods. To create a transmission, navigate to :menuselection:`Payroll
app --> transmission` and select the specific transmission to create.

Click :guilabel:`New` and a declaration form loads. The :guilabel:`Name`, :guilabel:`Year`, and
:guilabel:`Month` are automatically populated, but can be modified.

Click :guilabel:`Prepare Data` to get all the necessary data for the declaration. If everything
looks correct, click :guilabel:`Declare Salary`.

.. tip::
   To test the transmission first, click the :guilabel:`Test Transmission` checkbox.
