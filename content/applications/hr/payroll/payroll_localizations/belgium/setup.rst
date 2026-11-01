======================
Set up Belgian payroll
======================

Setting up the Belgian payroll localization involves installing the required modules, entering the
company data required by the Belgian administrations, configuring the Belgian reference data, and
completing the Belgian-specific employee information.

To set up the Belgian payroll, follow these steps:

#. Check that the :ref:`Belgian payroll modules <payroll/l10n_be/configuration/modules>` are
   installed.
#. Fill in the :ref:`Belgian settings <payroll/l10n_be/configuration/settings>` of the **Payroll**
   app.
#. Complete the :ref:`company data <payroll/l10n_be/configuration/company>`. To change a value from
   a given date, create a new version of the company data.
#. Activate the :ref:`joint committees <payroll/l10n_be/configuration/joint-committees>` used by the
   company.
#. Complete the :ref:`work locations <payroll/l10n_be/configuration/work-locations>` (establishment
   units).
#. Import the :ref:`ONSS rates <payroll/l10n_be/configuration/other-data>`.
#. Set the default values of the :ref:`employee types
   <payroll/l10n_be/configuration/employee-types>`.
#. Fill in the *Payroll* tab of each :ref:`employee <payroll/l10n_be/configuration/employee>`.
#. Activate the :ref:`benefits <payroll/l10n_be/configuration/benefits>` granted by the company.
#. Check the :ref:`payroll warnings <payroll/l10n_be/configuration/warnings>` on the payroll
   dashboard, and fix the reported issues.

The salary structures, benefits, and premium pays provided by the localization are described in
:doc:`salary_structures`.

.. _payroll/l10n_be/configuration/modules:

Modules
=======

The Belgian payroll localization relies on the following modules. Most of them are installed
automatically.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Name
     - Technical name
     - Description
   * - Belgium - Payroll
     - `l10n_be_hr_payroll`
     - Belgian salary rules, structures, time off types, declarations, and reports. Installed
       automatically with the **Payroll** app when the company is located in Belgium.
   * - Belgium - Payroll with Accounting
     - `l10n_be_hr_payroll_account`
     - Accounting data for the Belgian salary rules. Installed automatically with **Belgium -
       Payroll** and **Payroll with Accounting**.
   * - Salary Configurator (Belgium)
     - `l10n_be_hr_contract_salary`
     - Belgian benefits and personal information in the salary configurator (offers).
   * - Belgian Payroll - Attendance
     - `l10n_be_hr_payroll_attendance`
     - Extra hours of hourly paid employees, based on the **Attendances** app.
   * - Belgian Payroll - Mobility Budget Expenses
     - `l10n_be_hr_payroll_expense`
     - Reimbursement of mobility budget expenses through the payslip.
   * - Belgian Payroll - Sign
     - `l10n_be_hr_payroll_sign`
     - Signature of Belgian payroll documents with the **Sign** app.
   * - Belgium - Accounting Reports & Payroll Bridge
     - `l10n_be_reports_hr_payroll`
     - Bridge between the Belgian accounting reports and the Belgian payroll.
   * - Belgian Payroll - Belcotax-on-web 2.0
     - `l10n_be_hr_payroll_belcotaxonweb_2`
     - Export of the 281 forms as JSON Lines files for Belcotax-on-web. Installed automatically with
       **Belgium - Payroll**.
   * - Documents - Belgian Payroll
     - `documents_l10n_be_hr_payroll`
     - Storage of the 281.10 and 281.45 forms of the employees in the **Documents** app.

The modules from *Salary Configurator (Belgium)* to *Belgium - Accounting Reports & Payroll Bridge*,
and *Documents - Belgian Payroll*, are installed automatically as soon as both of their dependencies
are installed (for example, *Belgian Payroll - Attendance* when the **Attendances** app is installed
on a database with the Belgian payroll).

.. seealso::
   :doc:`../../../../general/apps_modules`

.. _payroll/l10n_be/configuration/settings:

Belgian settings
================

Navigate to :menuselection:`Payroll app --> Configuration --> Settings`. When the current company is
located in Belgium, a *Belgian Localization* section is available:

- :guilabel:`ONSS Certificate`: The credentials used to send the Dimona, :abbr:`DmfA
  (Multifunctional Declaration)`, and DRS declarations to the :abbr:`ONSS (National Social Security
  Office)` through its API (:guilabel:`ONSS Technical User Name`, :guilabel:`ONSS Technical User
  Private Key`, :guilabel:`ONSS Client ID`, :guilabel:`ONSS Certificate`, :guilabel:`NSSO
  Immatriculation Date`, and :guilabel:`Dimona Environment`). Refer to the :doc:`social_security`
  documentation for details.
- :guilabel:`Cash Register`: Only displayed when the employer category of the company covers the
  joint committee 302 (hotel industry). A registered cash system raises the overtime limits.
- :guilabel:`Company Information`: The :guilabel:`CBE Inscription` date of the company. To open the
  :ref:`company data <payroll/l10n_be/configuration/company>`, click :guilabel:`Configure`.
- :guilabel:`Loss on Commission for Paid Time Off`: How the loss on commission during paid time off
  is compensated for the employees of the joint committee 200, for all the companies of the
  database:

  - :guilabel:`Monthly`: On the payslip of the month of the time off.
  - :guilabel:`With the Double Holiday Pay`: Once a year, with the :ref:`double holiday pay
    <payroll/l10n_be/double_holiday_pay>`.

- :guilabel:`Withholding Taxes Exemption`: The journal and accounts used to post the withholding tax
  exemptions (scientific research). This setting is visible to accounting users.
- :guilabel:`Expense Mobility Categories`: The expense categories reimbursed through the mobility
  budget.

.. image:: setup/belgian-localization-settings.png
   :alt: The Belgian Localization section of the Payroll settings.

The **Fleet** app settings also include two Belgian options used by the salary configurator:
:guilabel:`New Vehicle Request` (allow ordering a new car when fewer cars than the given number are
available) and :guilabel:`Temporary Vehicle Choice` (allow employees to select a temporary car while
waiting for the new one).

.. _payroll/l10n_be/configuration/company:

Company data
============

The administrative data of a Belgian employer is stored in the payroll configuration of the company.
To access it, navigate to :menuselection:`Payroll app --> Configuration --> Company data` (this menu
requires the *Administration: Settings* access right), or click :guilabel:`Configure` in the
:guilabel:`Company Information` setting.

.. image:: setup/company-data.png
   :alt: The company data of a Belgian company in the Payroll app.

The payroll configuration is versioned: the date at the top of the form is the date from which these
values apply. To change a value from a given date (for example, a new company size or a new
insurance policy) without altering the previous declarations:

#. Next to the date, click the :icon:`add` :guilabel:`(New Config Record)` icon to create a new
   version.
#. Edit the new version.

The payslips and declarations use the version valid at their date.

The form contains the following sections:

- *Payroll Data*:

  - :guilabel:`ONSS Registration Number`: The 9-digit number given by the ONSS. To look it up on the
    social security website, click :guilabel:`Search Online`.
  - :guilabel:`Employer Category`: The 3-digit category of the company in the DmfA declarations (see
    :ref:`payroll/l10n_be/configuration/employer-categories`).
  - :guilabel:`Revenue Code`: The official revenue code of the company.
  - :guilabel:`Main Joint Committee`: The joint committee proposed by default on new employees.

- *Company Information*: The :guilabel:`Company Size` (as determined by the ONSS), :guilabel:`In
  Difficulty`, :guilabel:`At-Risk Groups Contribution`, the :guilabel:`Business Closure Fund
  Employer Type`, the :guilabel:`NACE Code`, the :guilabel:`Employee Retirement Fund` and
  :guilabel:`Worker Retirement Fund` codes, the :guilabel:`Sector`, the :guilabel:`IPA Reduction`,
  the :guilabel:`Holiday Pay Fund` of the workers and its number, and the name and number of the
  external service for prevention and protection at work.
- *Insurances*: The accident insurance policies (employees and workers), the group insurance, and
  the default contributions and amounts of the hospital and ambulatory insurances.
- *Withholding Taxes*: The :guilabel:`Declaration Frequency` (:guilabel:`Monthly` or
  :guilabel:`Quarterly`) of the withholding taxes.
- *First Hires*: To apply the ONSS reductions for the first employees of a new employer, enable
  :guilabel:`Reduction for First Hires`, and set the caps and the reductions already used outside of
  Odoo.

Most fields are required as soon as the company has employees subject to the ONSS. The payroll
dashboard displays a warning while the company data is incomplete.

.. note::
   On a branch, the fields shared with the parent company are read-only: they are managed on the
   parent company.

.. _payroll/l10n_be/configuration/reference-data:

Belgian reference data
======================

The Belgian payroll comes with the official lists of the ONSS and of the federal administrations.
They are available in :menuselection:`Payroll app --> Configuration --> Belgium`.

.. _payroll/l10n_be/configuration/joint-committees:

Joint committees
----------------

A joint committee (*commission paritaire* in French, *paritair comité* in Dutch) groups the
employers of a sector. It determines the salary scales, the sectoral rules, and the ONSS
contributions that apply to an employee.

To see the list, navigate to :menuselection:`Payroll app --> Configuration --> Belgium --> Joint
Committees`. Each joint committee has a :guilabel:`Code`, a name, and, for sub-committees, a
:guilabel:`Parent Committee`.

.. image:: setup/joint-committees.png
   :alt: The list of the joint committees, with their code, parent, and active toggle.

All the joint committees are archived at installation, except the :guilabel:`Main Joint Committee`
of the company. All the joint committees remain available on the employee form: saving an employee
with an archived joint committee activates it, together with its salary structures, rules, and
payroll warnings. Joint committees cannot be created from the employee form.

To activate or archive a joint committee manually, use the :guilabel:`Active` toggle in the list. To
hide a committee from the employee form, use the :guilabel:`Selectable` option.

.. _payroll/l10n_be/configuration/salary-scales:

Salary scales
-------------

Navigate to :menuselection:`Payroll app --> Configuration --> Belgium --> Salary Scales` to see the
salary scales (for example, the classes A to D of the joint committee 200) of each
:guilabel:`Related Joint Committee`, with their :guilabel:`Code` and description.

On the employee form, the :guilabel:`Salary Scale` field is displayed when the joint committee of
the employee has salary scales. Together with the seniority of the employee, it determines the
minimum wage: a payroll warning lists the employees paid below the minimum wage of their scale.

.. _payroll/l10n_be/configuration/employer-categories:

Employer categories
-------------------

The employer category is the 3-digit code that identifies the type of employer in the DmfA
declarations, and drives the ONSS contribution rates. Navigate to :menuselection:`Payroll app -->
Configuration --> Belgium --> Employer Categories` to see the categories. Each category lists its
allowed :guilabel:`Joint Committees` and :guilabel:`Worker Codes`.

.. _payroll/l10n_be/configuration/worker-codes:

Worker codes
------------

The worker code identifies the type of worker in the DmfA declaration (for example, *Ordinary
employee* or *Student*). Navigate to :menuselection:`Payroll app --> Configuration --> Belgium -->
Worker Codes` to see the codes and the joint committees they apply to. On the employee form, the
worker code is the :guilabel:`Sub-type` field.

.. _payroll/l10n_be/configuration/nace-codes:

NACE codes
----------

The NACE code is the European statistical classification of the economic activity of the company.
Navigate to :menuselection:`Payroll app --> Configuration --> Belgium --> Nace Codes` to see the
list. Set the NACE code of the company in the :ref:`company data
<payroll/l10n_be/configuration/company>`, and, if different, on the work locations.

.. _payroll/l10n_be/configuration/work-locations:

Work locations
--------------

The work locations of a Belgian company are its establishment units, declared in the DmfA. A default
*Office* work location is created for Belgian companies at installation. Navigate to
:menuselection:`Payroll app --> Configuration --> Belgium --> Work Locations` to complete them:

- :guilabel:`BCE Code`: The 10-digit number of the establishment unit, assigned by the Crossroads
  Bank for Enterprises.
- :guilabel:`NACE Code`: The activity of this specific establishment unit.
- :guilabel:`Validity Period from`: The start and end dates of the establishment unit.
- :guilabel:`Competence`: The region or community competent for the establishment unit
  (:guilabel:`FL (Flanders)`, :guilabel:`BR (Brussels)`, :guilabel:`WA (Wallonia)`, or :guilabel:`CG
  (German Community)`).
- :guilabel:`Payslip Language`: The language of the payslips of the employees working there.

The :icon:`group_f` :guilabel:`Employees` smart button lists the employees of the work location.

.. _payroll/l10n_be/configuration/other-data:

Other reference data
--------------------

- :guilabel:`NIS Codes - Belgian Cities` and :guilabel:`NIS Codes - Countries`: The codes of the
  Belgian cities and of the countries used in the declarations.
- :guilabel:`Import ONSS Rates` (visible in :ref:`developer mode <developer-mode>`): Imports the
  ONSS contribution rates of each employer category and worker code from the ONSS website, either
  automatically (:guilabel:`Import from ONSS website`) or from the ZIP files downloaded manually.
  The payslips need these rates to compute the employer contributions.
- :guilabel:`Fiscal Mapping` and :guilabel:`Reorganisation Measures`: Refer to the
  :doc:`tax_declarations` and :doc:`social_security` documentation.

.. _payroll/l10n_be/configuration/employee-types:

Employee types
==============

The employee types are available in :menuselection:`Payroll app --> Configuration --> Contracts -->
Employee Types`. On a Belgian company, the available types include *Employee*, *Student*, *Intern*,
*Apprenticeship*, and *Business Leader*, as well as Belgian-specific types such as *Worker*,
*Flexi-Employee*, *Flexi-Worker*, and *PFI/IBO*.

On a Belgian employee type, set the default values applied to the employees of this type:

- :guilabel:`Joint Committee`: The default joint committee (by default, the main joint committee of
  the company).
- :guilabel:`Sub-types`: The worker codes allowed for this type.
- :guilabel:`DIMONA Category`: The category used in the Dimona declarations (for example, *Student*
  or *Flexi-job*).

.. _payroll/l10n_be/configuration/employee:

Employee configuration
======================

The contractual information of an employee is stored on the employee form, in versions: each version
is the state of the employee's contract from a given date. Open an employee in the **Employees** or
**Payroll** app (:menuselection:`Payroll app --> Employees --> Employees`). The Belgian fields are
mainly on the *Payroll* tab.

.. image:: setup/employee-payroll-tab.png
   :alt: The Payroll tab of a Belgian employee.

In the *Contract Overview* section:

- :guilabel:`Employee Type`, :guilabel:`Sub-type` (worker code), and :guilabel:`Joint Committee`:
  Filled in from the employee type and the company data.
- :guilabel:`Contract`: The start date and, for a fixed-term contract, the end date.
- :guilabel:`Wage Type` and :guilabel:`Wage`: The monthly gross salary for a full-time or part-time
  contract, as agreed in the contract.
- :guilabel:`Sales Representative` (joint committee 200): Caps the thirteenth month at the highest
  of the wage and the minimum wage of the salary scale D.
- :guilabel:`Salary Scale`: See :ref:`payroll/l10n_be/configuration/salary-scales`.

The other sections of the *Payroll* tab contain:

- *Schedule*: The :guilabel:`Working Hours`. A part-time employee has a part-time working schedule;
  the work time rate is computed from the full-time reference of the company.
- *Benefits* and *Transportation*: The benefits of the employee (company car, meal vouchers, phone
  and internet subscriptions, etc.). See :doc:`payslip`.
- *ONSS*: The :guilabel:`Specific Status`, :guilabel:`Risk Class`, and :guilabel:`Work Exemption`
  declared in the DmfA.
- *Insurances*: The hospital and ambulatory insurances.
- *Lump Sum Allowances*: The lump sum allowances (representation fees). This section only appears
  when at least one *Lump Sum Allowance* benefit is active (they are archived at installation). See
  :ref:`payroll/l10n_be/representation_fees`.
- *Taxes & Reduction*: :guilabel:`Starterjob`, :guilabel:`Fiscal Voluntarism`, and other reductions.
  The :guilabel:`Impulsion Plan` field only appears for employees working in Wallonia.
- *Seniority*: The :guilabel:`Fictive Hire Date` and the seniority :guilabel:`At Hiring`, used with
  the effective seniority to determine the minimum wage of the salary scale.

The *Personal* tab contains the information used for the withholding taxes: the :guilabel:`NISS`
(national register number), the marital status and the :guilabel:`Spouse Fiscal Status`, the
disabilities, and the dependent people (children, seniors, other dependents).

The *Holiday Attests* tab lists the holiday certificates of the previous employers. See
:doc:`time_off`.

.. note::
   When a contractual field of the latest version is changed while this version already has
   validated or paid payslips, Odoo asks for the effective date of the change, and can create a new
   version from that date (see the :doc:`contracts <../../contracts>` documentation). Click the
   version dates at the top of the employee form to navigate between versions.

.. _payroll/l10n_be/configuration/warnings:

Payroll warnings
================

The payroll dashboard (:menuselection:`Payroll app --> Dashboard`) lists Belgian configuration
issues: incomplete company data, employees without worker code or NISS, employees paid below the
minimum wage of their salary scale, missing accident insurance, missing work location language, etc.
The available warnings are listed in :menuselection:`Payroll app --> Configuration --> Dashboard -->
Warnings`.
