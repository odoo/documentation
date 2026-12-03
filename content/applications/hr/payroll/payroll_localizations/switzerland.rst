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
- :guilabel:`Tax ID`: At the end of this field, click the :icon:`add` :guilabel:`(add)` icon, and
  select one of the following from the drop-down menu. Once a selection is made, a corresponding
  field appears. Enter the relevant number in the field.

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
  populates this field by default, but cna be changed.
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

A legal requirement for Swiss companies is to provice a wage statemnt to employees, eithr monthly or
annually. This is done by creating a *wage statement profile*. Multiple wage statement profiles can
be created, if required for different business units.

To configure the wage statements, navigate to :menuselection:`Payroll app --> Configuratoin --> Wage
Statements`, and the *Wage Statement Profile* dashboard loads. Click the :guilabel:`New` button, and
a blank wage statement form loads. Configure the following fields on the form:

- :guilabel:`Name`: Enter a name for the wage statement profile.
- :guilabel:`Company`: Select the company asociated with the wage statementprofile, using the
  drop-down menu. The current company populates this field, by default. This field **only** appears
  if in a multi-company dtaabase.
- :guilabel:`F. Free Transportion`: Click this checkbox if free transportation is applicable.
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
  box to add the fair market value infomration. When enabled, a :guilabel:`Canton` and
  :guilabel:`Date` field appear. Select the canton using the drop-down menu, and enter the date
  using the calendar selector.
- :guilabel:`Without Taxable Income`: Click this checkbox if the employee is without taxable income.
  When enabled, several other checkboxes appear. Click any of the various applicable boxes.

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

Ensure the *AVS/AC Rates* tab is configured. The legal rates are automatically added by Odoo,
but check the rates with the payroll department to ensure accuracy if anychanges have occurred.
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

Next, congifure the *Rates* section. Add a rate by clicking :guilabel:`Add a line`, and a blank line
appears. Configure the :guilabel:`From` date, :guilabel:`To` date, :guilabel:`Employee Rate (%)`,
and :guilabel:`Company Rate (%)` fields that applies to the company's
canton.

Finally, add the different allowances to the *Child Allowance Scales* section. Add a child allowance
by clicking :guilabel:`Add a line`, and a blank line appears. Configure the :guilabel:`Min Age`,
:guilabel:`Max Age`, :guilabel:`Monthly Amount`, and if applicable. a :guilabel:`Suppl. Amount`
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
- :guilabel:`Occupational Rate (%)`: The percentage that is paid by company.
- :guilabel:`Non-Occupational Rate (%)`: The percentage paid by employee (Full or 50%)
- :guilabel:`Company part (%)`: he percentage the company pays towards the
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
- :guilabel:`Cusotmer Number`
- :guilabel:`Contract Number`
- :guilabel:`Payroll Unit` (optional)

In the *LPP Solution* sectoin, click :guilabel:`Add a line` to add a solution. Multiple solutions'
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
- :guilabel:`Custom Employer Rates`: If the insurance has anemployer rate *other* than 0/50/100%,
  check this box. Additional fields appear when checked.
- :guilabel:`Male Rate (%)` and :guilabel:`Female Rate ($)`: Enter the rates for all male and female
  employees.
- :guilabel:`Employer Part`: Enter the employer's rate, either 0, 50, 100, or a custom number.

When done, click :guilabel:`Save & Close`, and the line appears on the *Create Line* pop-up window.
Click :guilabel:`Save & Close` to add the line and close the pop-up.

.. note::
   LAAC insurance is **not** mandatory, and is required only if it applies to ther company.

IJM Insurances (Sickness Insurances)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the :abbr:`IJM (indemnité Journalière Maladie)` insurance, navigate to
:menuselection:`Payroll app --> Configuration --> IJM Insurances`. On the *Sickness Insurances*
dashboard, click :guilabel:`New` and a blank form loads. Configure the following fields
on the form:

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
- :guilabel:`Custom Employer Rates`: If the insurance has anemployer rate *other* than 0/50/100%,
  check this box. Additional fields appear when checked.
- :guilabel:`Male Rate (%)` and :guilabel:`Female Rate ($)`: Enter the rates for all male and female
  employees.
- :guilabel:`Employer Part`: Enter the employer's rate, either 0, 50, 100, or a custom number.

When done, click :guilabel:`Save & Close`, and the line appears on the *Create Line* pop-up window.
Click :guilabel:`Save & Close` to add the line and close the pop-up.

.. _payroll/sw/source_tax:

Source- Tax
-----------

If some employees pay source taxes, first set up the source tax institutions, then configure the
necessary information on the :doc:`employee record <../../employees/new_employee>`.

To set up the cource tax institutions, navigate to :menuselection:`Payroll app --> Configuration
--> Source Tax Institutions`, and the *Source Tax Institutions* dashboard loads. Click
:guilabel:`New` and a blank form loads. Configure the following fields for every institutions the
company reports source taxes to:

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
Administration` button when done, and the tax rates are impoted automatically.

.. note::
   Importing tax rates takes some time. if importing informatoin for *all* cantons, it may take
   longer.

If :guilabel:`Manual File Import` is selected, click the :icon:`attach_file` :guilabel:`Tax Files`
button, navigate to the file, and click :guilabel:`Open` to upload it. Click the :guilabel:`Import
tax Rates` button to upload the infomration.

.. tip::
   A txt file can be `downloaded <https://www.estv.admin.ch/fr/baremes-impot-a-la-source-importation-systemes-de-comptabilite-salariale>`_
   and modified to upload.

To check which rates were imported, navigate to :menuselection:`Payroll app --> Configuration  -->
Rule Parameters`. To find out how to declare source taxes in Odoo, refer to the



Transmission
____________

Section.











Employees
=========

Every employee being paid must have their employee profiles configured for the Switzerland payroll
localization. Additional fields are present after configuring the database for Switzerland.

To update an employee form, open the :menuselection:`Employees` app and click on the desired
employee record. On the employee form, configure the required fields in the related tabs.

Payroll tab
-----------

Contract Overview section
~~~~~~~~~~~~~~~~~~~~~~~~~

Fill out all the contract related fields. If you want to choose a different language for the payslip, you have to download the language in your settings beforehand. For the Pay Category it is important to choose “Switzerland: Employee”

Schedule section
~~~~~~~~~~~~~~~~

Select the working schedule, time zone, weekly hours and/or weekly lessons. If you change the weekly hours the occupational rate will be calculated automatically.
Note: Theses values don’t have any influence on the monthly wage. If an employee will work less and also will receive less salary you have to change both.

Wages section
~~~~~~~~~~~~~

Enter the monthly, hourly or lesson wage, which will be used for the payslip calculation.
If the 13th or even 14th month rule apply, please select. The Contractual rate will be set to 8.333% automatically.

Monthly wage types section
~~~~~~~~~~~~~~~~~~~~~~~~~~

If the employee receives additional wage types each month you can add them here.
E.g.:

It is important to choose the right wage type, since each type has specific “rules” behind it. To check all the available wage types go to Configuration ‣ Wage Types
If you want to add a specific wage type only once, you can do that through one time payments [LINK]

Source-tax Tab
Only visible if your employee is subject to source-tax.
Tax Scale Type: Choose between Tariff Code, Predefined Group or Open. Each Scale Type has its own fields to define below:
For Tariff Code -> Swiss Tax Scale: Choose the right Scale for the employee

Predefined Category -> Predefined Tax Scale: Choose the right Scale Category

Open -> You can define your own Scale
Eligible Children Deduction: Define the number of eligible children for deduction
Swiss Church Tax: Activate if the employee is subject to Swiss Church tax
Specially Approved by the ACI: Check if the source tax code was specially approved by the Cantonal Tax Administration
Additional Information: Add the additional information which are necessary for the source tax transmission:
Religious Denomination
Working Days in Switzerland
Telework Percentage (only mandatory for French Cross Borders)
Other Employment Details
Source Tax Mutation: This part is relevant for the transmission of source taxes. If you change e.g. the marital status of the employee, Odoo will automatically add a mutation here, so the Admission is notified about this change in your monthly transmission.

Wage Statement Tab
Here you configure the wage statement which will be generated for your employee by the end of the year. You can choose your company template, so pre-fill all the information.
Note: This way, if you ever want to change the wage statements for all your employee simultaneously you can just navigate to the wage statement template and click “Update all wage statements”.

Insurances tab
--------------

Work tab
--------

Enter the :guilabel:`Work Address` for the employee in the :guilabel:`Location` section of the
:guilabel:`Work` tab.

.. important::
   The state selected in this address determines which salary rules Odoo applies when calculating
   taxes.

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

.. image:: united_states/bank.png
   :alt: Where bank account information is located on the employee profile.


Payroll configuration
=====================

Several sections within the **Payroll** app installs a Salary Structure, Structure Type, Rules, and
Parameters specific to Switzerland.

Salary structures & structure types
-----------------------------------

When the **l10n_us_hr_payroll** module is :ref:`installed <payroll/sw_apps>`, a new
:guilabel:`Salary Structure` gets installed, :guilabel:`Switzerland: Regular Pay`. This structure
includes one :guilabel:`Structure Type`, :guilabel:`Switzerland: Regular Pay`.

The :guilabel:`Salary Structure` contains all the individual :ref:`salary rules <payroll/sw_apps>`
that informs the **Payroll** app how to calculate employee payslips.

.. image:: united_states/structure-types.png
   :alt: The Switzerland salary structure in the salary structures list.

.. _payroll/sw_rules:

Salary rules
------------

To view the salary rules that inform the salary structure what to do, navigate to
:menuselection:`Payroll app --> Configuration --> Structures` and expand the :guilabel:`United
States: Employee` group to reveal the :guilabel:`Switzerland: Regular Pay` structure type. Click
:guilabel:`Switzerland: Regular Pay` to view the detailed salary rules.

.. image:: united_states/us-rules-top-half.png
   :alt: The top portion of the US salary rules.

Each rule defines how pay is calculated, taking into account factors such as commissions, bonuses,
taxes, and insurance. The *logic* behind the :guilabel:`Switzerland: Regular Pay` rules is as
follows:

- The first four rules listed reflects all sources of income, including the basic wage listed on the
  contract (:guilabel:`Basic Salary`), plus any allowances, such as :guilabel:`Commissions`,
  :guilabel:`Tips`, and :guilabel:`Bonuses`.

  .. image:: united_states/first-rules.png
     :alt: The basic salary rules for the US localization.

- Adding up these inputs is how the gross salary (:guilabel:`Gross Pay`) is calculated. This amount
  is the base amount used to calculate payroll taxes.

- The next set of rules are the various pre-tax benefits and taxable income, such as
  :guilabel:`Medical` insurance contributions and :guilabel:`Commuter Benefits`. After the
  employee's :guilabel:`Gross Pay` is calculated, Odoo deducts all the pre-tax benefits listed on
  the employee's contract to determine the employee's :guilabel:`Taxable Income`.

  .. image:: united_states/pre-tax.png
     :alt: The pre-tax rules for the US localization.

- Next, all the various tax rules are listed where both federal and state payroll withholdings are
  outlined. First, federal tax rules are listed, then any state rules (if any) are listed.

  .. image:: united_states/irs.png
     :alt: The federal tax rules for the US localization.

  .. note::
     The rule for federal withholdings for `Worker's Compensation` appears *after* several
     state-specific withholdings are listed, and does **not** appear in the above image, but are
     listed in the rules.

- The last rules listed are the post-tax employee deductions.

  .. image:: united_states/post-tax.png
     :alt: The post-tax rules for the US localization.

- The :guilabel:`Other Inputs` tab contains anything else affecting payroll. This includes items to
  be added to the payslip, such as :guilabel:`Tips`, and other deductions, such as :guilabel:`Child
  Support`.

  .. image:: united_states/other-inputs.png
     :alt: The other inputs for the US localization.

- The employee's net salary is the amount the employee receives from the employer. The formula to
  calculate the net salary is:

  .. math::

     \text{Gross Salary} + \text{Allowances} - \text{Payroll Taxes} - \text{General Deductions}

- Additionally, an extra section exists in payroll calculation for the US called `Employer
  Deductions`, and it breaks down the payments the employer must make as their portion of payroll
  taxes.

  .. image:: united_states/employer-deductions.png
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

Run Switzerland payroll
=======================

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

.. image:: united_states/work-entries.png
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

.. image:: united_states/check-payslips.png
   :alt: The worked days tab of a payslip.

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

.. image:: united_states/create-draft-entry.png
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

.. image:: united_states/post-entries.png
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

.. image:: united_states/paid.png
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
software. To access this report, navigate to :menuselection:`Payroll -> Reporting -> Switzerland
-> W2`.

To create a W2 form, click :guilabel:`New`, and a blank :guilabel:`Create W2 Form` page loads. Set
the :guilabel:`Start Date` and :guilabel:`End Date` (typically a calendar year), and select the
:guilabel:`Company`, if in a multi-company database.

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click the :guilabel:`Generate` button to create a CSV file with a summary of all payroll
related payments made during the specified time period.

.. image:: united_states/w2.png
   :alt: The W2 report screen, with the file to download in the top half.

Form 941
--------

The *Form 941* report is meant to inform the government of the amount of federal income tax,
:abbr:`FICA (Federal Insurance Contributions Act)` taxes (Medicare and Social Security) withheld
from employee paychecks. It also reports the employee's side of taxes.

To create this report, navigate to :menuselection:`Payroll -> Reporting -> Switzerland -> Form
941`. Click the :guilabel:`New` button, and a new :guilabel:`Form 941` report page loads. Configure
the information on the top portion of the form, including the :guilabel:`Company`, :guilabel:`Tax
Year`, :guilabel:`Quarter`, :guilabel:`IRS Payment Option` (how the money is being sent to the IRS),
and :guilabel:`Deposit Schedule and Tax Liability` (how often payments are made to the IRS).

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click :guilabel:`Generate`, and the report is created as a CSV file, and appears on the
:guilabel:`Form 941` report dashboard. Companies then download and submit this report through a
third party for e-filing.

.. image:: united_states/941.png
   :alt: The 941 report screen, with the file to download in the top half.

Form 940
--------

The *Form 940* report details the annual :abbr:`FUTA (Federal Unemployment Tax Act)` withheld for
payroll.

To create this report, navigate to :menuselection:`Payroll -> Reporting -> Switzerland -> Form
940`. Click the :guilabel:`New` button, and a new :guilabel:`Form 940` report page loads. Configure
the information on the top portion of the form, including the :guilabel:`Company`, :guilabel:`Tax
Year`, :guilabel:`Single State Payer`, :guilabel:`Multi State Employer`, :guilabel:`Paid in Credit
Reduction State`, and :guilabel:`IRS Payment Option` (how the money is being sent to the IRS).

All pay runs for the time period appear in a list view. To add any missing pay runs, click
:guilabel:`Add a line` at the bottom of the list, and select the missing files.

When done, click :guilabel:`Generate`, and the report is created as a CSV file, and appears on the
:guilabel:`Form 940` report dashboard. Companies then download and submit this report through a
third party for e-filing.

.. image:: united_states/940.png
   :alt: The 940 report screen, with the file to download in the top half.

.. _payroll/united_states/adp:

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
   To access the ADP Export report, the `Switzerland - Payroll - Export to ADP` module **must** be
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
