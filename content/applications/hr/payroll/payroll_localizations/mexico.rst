======
Mexico
======

.. |CFDI| replace:: :abbr:`CFDI (Comprobante Fiscal Digital por Internet)`
.. |CURP| replace:: :abbr:`CURP (Clave Única de Registro de Población)`
.. |FONACOT| replace:: :abbr:`FONACOT (Instituto del Fondo Nacional para el Consumo de los
   Trabajadores)`
.. |IMSS| replace:: :abbr:`IMSS (Instituto Mexicano del Seguro Social)`
.. |INFONAVIT| replace:: :abbr:`INFONAVIT (Instituto del Fondo Nacional de la Vivienda para los
   Trabajadores)`
.. |ISR| replace:: :abbr:`ISR (Impuesto Sobre la Renta)`
.. |NSS| replace:: :abbr:`NSS (Número de Seguridad Social)`
.. |PAC| replace:: :abbr:`PAC (Proveedor Autorizado de Certificación)`
.. |RFC| replace:: :abbr:`RFC (Registro Federal de Contribuyentes)`
.. |SAT| replace:: :abbr:`SAT (Servicio de Administración Tributaria)`
.. |SBC| replace:: :abbr:`SBC (Salario Base de Cotización)`
.. |UMA| replace:: :abbr:`UMA (Unidad de Medida y Actualización)`

Mexican employers must calculate and withhold the income tax (|ISR|), pay social security
contributions to the |IMSS|, apply housing (|INFONAVIT|) and consumer credit (|FONACOT|) deductions,
and issue a payroll |CFDI| for every payment made to an employee.

The Mexico payroll localization computes these amounts on each payslip, records the corresponding
journal entries, and signs the payroll |CFDI| 4.0 with the `payroll complement version 1.2
<https://www.sat.gob.mx/portal/public/tramites/complemento-de-nomina>`_ through a |PAC|.

Before configuring the Mexico payroll localization, review the general :doc:`payroll documentation
<../../payroll>`, which covers the configurations and settings that apply to all localizations.

.. seealso::
   - :doc:`Mexico fiscal localization <../../../finance/fiscal_localizations/mexico>`
   - `Mexico payroll YouTube playlist <https://www.youtube.com/playlist?list=PLGrc-TttKolQ>`_

.. _payroll/mexico/configuration:

Configuration
=============

.. _payroll/mexico_apps:

Modules
-------

:ref:`Install <general/install>` the following modules to use all the features of the Mexico payroll
localization:

.. list-table::
   :header-rows: 1
   :widths: 20 25 25 30

   * - Name
     - Technical name
     - Dependencies
     - Description
   * - :guilabel:`Mexico - Payroll`
     - `l10n_mx_hr_payroll`
     - - `hr_payroll`
       - `hr_holidays`
     - Adds the Mexican employee fields, salary structures, salary rules, rule parameters, and work
       entry types.
   * - :guilabel:`Mexico - Payroll with Accounting`
     - `l10n_mx_hr_payroll_account`
     - - `hr_payroll_account`
       - `l10n_mx`
       - `l10n_mx_hr_payroll`
       - `l10n_mx_edi`
     - Links the salary rules to the Mexican chart of accounts and signs payroll |CFDI| documents
       with the |SAT|.
   * - :guilabel:`Documents - Mexican Payroll`
     - `documents_l10n_mx_hr_payroll_account_edi`
     - - `documents_hr_payroll`
       - `l10n_mx_hr_payroll_account`
     - Attaches the |CFDI| XML and PDF files to the payslip emails sent to employees.

.. note::
   The :guilabel:`Mexico - Payroll with Accounting` module is installed automatically when both the
   :guilabel:`Mexico - Payroll` and :guilabel:`Payroll Accounting` modules are installed.

.. important::
   The following requirements must be met before signing payroll |CFDI| documents:

   - Being registered with the |SAT| with a valid |RFC|.
   - Having a `Certificado de Sello Digital / Digital Seal Certificate
     <https://www.gob.mx/sat/acciones-y-programas/certificado-de-sello-digital>`_ (CSD).
   - Choosing a |PAC|. The following |PAC|\s are currently supported: `Solución Factible
     <https://solucionfactible.com/contenido/productos/timbrado/general#dos>`_, `Quadrum
     <https://cfdiquadrum.com.mx/odoo/>`_, and `SW Sapien - Smarter Web
     <https://integracionodoo.sw.com.mx>`_.

   Refer to the :doc:`Mexico fiscal localization <../../../finance/fiscal_localizations/mexico>`
   documentation to configure them.

.. _payroll/mexico/company:

Company
-------

The payroll |CFDI| is issued with the same company information, certificates, and |PAC| as
electronic invoices. Configure them as described in the Mexico fiscal localization documentation:

- :ref:`Company information <l10n/mx/company>`: business name, address, |RFC|, and fiscal regime.
- :ref:`Digital seal certificates (CSD) <l10n/mx/certifications>`.
- :ref:`PAC credentials <l10n/mx/pac>`.

The payroll |CFDI| reports the following company information. Make sure it matches the company's
registration with the |SAT|:

- The business name in the :guilabel:`Company Name` field, without the legal entity abbreviation
  (e.g., `SA de CV`).
- The |RFC| in the :guilabel:`Tax ID` field.
- The fiscal regime.
- The ZIP code of the company's address, reported as the place of issue of the payroll |CFDI|.

.. _payroll/mexico/settings:

Payroll settings
----------------

Go to :menuselection:`Payroll --> Configuration --> Settings` and configure the following settings.

.. _payroll/mexico/employer:

Employer information
~~~~~~~~~~~~~~~~~~~~

The :guilabel:`CFDI` section holds the information that identifies the company as an employer
before the |SAT| and the |IMSS|. It is reported in every payroll |CFDI|. Configure the following
fields:

- :guilabel:`CURP`: Enter the company's |CURP|. This field only appears when the company's fiscal
  regime corresponds to an individual (persona física), such as the simplified trust regime
  (RESICO), as legal entities (personas morales) do not have a |CURP|.
- :guilabel:`Employer IMSS ID`: Enter the 11-character employer registration number (registro
  patronal) that the |IMSS| assigns to the company when it registers as an employer. The |IMSS|
  contributions of the employees are reported under this number.
- :guilabel:`Risk Type`: Select the work risk class (clase de riesgo) assigned to the company by the
  |IMSS|, from :guilabel:`Class I` (lowest risk) to :guilabel:`Class V` (highest risk). The class
  depends on the company's economic activity and is indicated in the company's |IMSS| registration.
  If no risk class applies, select :guilabel:`Does Not Apply`.

.. note::
   The work risk class identifies the risk level of the company's activity, while the work risk
   premium (prima de riesgo) is the rate used to compute the employer's work risk contribution. The
   premium is configured in the :ref:`Mexico: Risk Bonus Rate <payroll/mexico/risk-bonus-rate>`
   rule parameter.

Income tax
~~~~~~~~~~

In the :guilabel:`Mexican Localization` section, the :guilabel:`ISR (Income Tax)` setting defines
how the |ISR| is computed on each payslip. Select one of the following options in the :guilabel:`ISR
Calculation Method` field:

- :guilabel:`Period Table`: The |ISR| is computed on the taxable income of the payslip, using the
  tax table that matches the pay period (e.g., the weekly table for weekly payslips).
- :guilabel:`Monthly Table with Period Factor`: The taxable income of the payslip is converted to
  its monthly equivalent, the |ISR| is computed with the monthly tax table, and the result is
  converted back to the pay period. When this option is selected, the :guilabel:`ISR Days per
  Month` field appears; enter the number of days in a month used to convert the amounts (`30.4` by
  default).

.. important::
   Choosing the calculation method is the company's responsibility. Consult a qualified tax or
   payroll advisor to determine which method applies.

.. TODO image: mexico/payroll-settings.png
   The CFDI and income tax settings of the Mexico payroll localization.

.. _payroll/mexico/employees:

Employees
---------

Each employee must be configured with the information required to compute their payroll and sign
their payroll |CFDI|. To do so, open the :menuselection:`Employees` app, select the employee, and
configure the fields described in the following sections, in addition to the :doc:`general employee
configuration <../../employees/new_employee>`.

.. _payroll/mexico/personal-tab:

General information
~~~~~~~~~~~~~~~~~~~

At the top of the employee form, enter the employee's :guilabel:`Job Title`, :guilabel:`Work
Email`, and :guilabel:`Work Phone`. The job title is reported in the payroll |CFDI|, and the work
email is used to send the payslips to the employee.

Personal tab
~~~~~~~~~~~~

In the :guilabel:`Personal` tab, configure the following fields:

- :guilabel:`Legal Name`: Enter the employee's name exactly as registered with the |SAT|.
- :guilabel:`Private Address`: Enter the employee's full address, including the
  :guilabel:`Country`, :guilabel:`State`, and :guilabel:`ZIP` code. The ZIP code is required to
  sign the payroll |CFDI|.
- :guilabel:`Bank Accounts`: Add a :ref:`trusted bank account <employees/add-bank>`. Payslips
  cannot be paid, and the payroll |CFDI| cannot be signed, without a trusted bank account.
- :guilabel:`Nationality (Country)`: Select the employee's country of citizenship.
- :guilabel:`MX: Social Security Number`: Enter the employee's 11-digit |NSS|.
- :guilabel:`RFC`: Enter the employee's 13-character tax identification number.
- :guilabel:`CURP`: Enter the employee's 18-character population registry code.

.. image:: mexico/personal.png
   :alt: The personal information of an employee configured for the Mexico payroll localization.

.. _payroll/mexico/payroll-tab:

Payroll tab
~~~~~~~~~~~

The :guilabel:`Payroll` tab holds the information that drives the payroll computation. Configure
the following fields in the :guilabel:`Contract Overview` section:

- :guilabel:`Employee Type`: Select the type of employment contract, as defined in the |SAT|
  catalog (e.g., :guilabel:`Indefinite Term Employment Contract`). This value is reported in the
  payroll |CFDI|.
- :guilabel:`Contract`: Enter the start date of the contract and, if applicable, its end date. If
  the end date is left blank, the contract runs indefinitely. The start date of the employee's
  first contract is reported as the start date of the employment relationship in the payroll
  |CFDI|.
- :guilabel:`Wage Type` and :guilabel:`Wage`: Select how the employee is paid, then enter the wage
  and its pay frequency.
- :guilabel:`Pay Category`: Select :guilabel:`Mexico: Employee`. This defines the default salary
  structure, working schedule, and work entry type of the employee.
- :guilabel:`Minimum Wage Zone`: Select :guilabel:`General Zone` or :guilabel:`Northern Border
  Zone`, depending on where the employee works. Odoo uses the minimum wage of the selected zone to
  identify employees who earn the minimum wage, who are exempt from |ISR| and whose |IMSS|
  contributions are paid by the employer.
- :guilabel:`Regime Type`: Select the employee's contracting regime (régimen de contratación), as
  defined in the |SAT| catalog. This value is reported in the payroll |CFDI|.
- :guilabel:`Reference`: Enter the employee number, which is required to sign the payroll |CFDI|.
- :guilabel:`Seventh Day`: For employees paid weekly or every 14 days, tick this checkbox to break
  down the paid weekly rest day on the payslip. Refer to :ref:`payroll/mexico/seventh-day`.

In the :guilabel:`Schedule` section, configure the following fields:

- :guilabel:`Shift Type`: Select the type of working day, as defined in the |SAT| catalog (e.g.,
  :guilabel:`Daytime`). This value is reported in the payroll |CFDI|.
- :guilabel:`Working Hours`: Select the employee's :ref:`working schedule <employees/schedule>`.
- :guilabel:`Attendance Based`: Leave this checkbox unticked to create the employee's :doc:`work
  entries <../work_entries>` from the :guilabel:`Working Hours`. Tick it to create them from the
  employee's attendance records instead.

.. _payroll/mexico/seventh-day:

Seventh day
***********

According to the Federal Labor Law, employees are entitled to at least one paid day of rest for
every six days of work, known as the *seventh day* (séptimo día). When an employee does not work
all the working days of the week, they are entitled to the proportional part of the rest day's
salary.

By default, the weekly rest day is included in the employee's worked days and paid with the regular
salary. For employees paid weekly or every 14 days, the :guilabel:`Seventh Day` checkbox breaks it
down as follows:

- The rest days of the period appear as a :guilabel:`Seventh Day` line in the :guilabel:`Worked
  Days` tab of the payslip, separately from the worked days.
- The seventh day is paid in proportion to the paid days worked in the period. Unpaid absences
  reduce the worked days and the seventh day.
- The seventh day is reported in the payroll |CFDI| as a separate perception, with the |SAT| code
  `001`.

To use this option, the employee's work entries must be created from the working schedule: the
:guilabel:`Attendance Based` checkbox must be unticked.

.. example::
   An employee earns a weekly wage of $7,000, with a working schedule of six days of eight hours,
   and the :guilabel:`Seventh Day` checkbox ticked. Their daily salary is $1,000. During the week,
   they have one unpaid absence, so they work 40 of the 48 scheduled hours. The seventh day is paid
   in proportion to the hours worked: $1,000 × 40 / 48 = $833.33.

.. _payroll/mexico/options:

Options section
***************

These fields define the benefits that depend on the employee's salary. Odoo uses them to compute
the corresponding payslip lines and the integration factor of the employee's |SBC|.

- :guilabel:`Holiday Bonus Rate`: Enter the holiday bonus (prima vacacional) percentage paid on the
  vacation days the employee is entitled to. The Federal Labor Law sets a minimum of 25%.
- :guilabel:`Christmas bonus`: Enter the number of days of salary paid as the annual Christmas bonus
  (aguinaldo). The default value is 15 days, which is the legal minimum.
- :guilabel:`Savings Fund`: If the employee contributes to a savings fund, enter the *monthly*
  amount contributed. The employer contribution matches the employee contribution. Refer to
  :ref:`monthly amounts <payroll/mexico/monthly-amounts>`.

.. note::
   Companies that grant benefits above the legal minimum must update the :guilabel:`Holiday Bonus
   Rate` and :guilabel:`Christmas bonus` fields of each employee concerned. Otherwise, the
   payslips and the |SBC| are computed with the legal minimum.

.. _payroll/mexico/vouchers:

Vouchers section
****************

Some companies grant vouchers to their employees as a social welfare benefit (previsión social),
to cover food, transport, or gasoline expenses. Odoo adds the vouchers to the payslip and computes
the portion that is exempt from |ISR| and the portion that integrates the |SBC|, according to the
applicable limits. If the company grants vouchers, configure the following fields:

- :guilabel:`Payment Period`: Select :guilabel:`Last Day of the Month` to pay the vouchers on the
  last payslip of the month, or :guilabel:`In the period` to distribute them across every payslip of
  the month, according to the pay schedule.
- :guilabel:`Meal Vouchers`: Enter the monthly amount granted for food expenses.
- :guilabel:`Transport Vouchers`: Enter the monthly amount granted for transportation, such as bus
  fares or parking fees.
- :guilabel:`Gasoline Vouchers`: Enter the monthly amount granted for the employee's vehicle fuel.

.. _payroll/mexico/monthly-amounts:

.. important::
   The amounts entered in the :guilabel:`Savings Fund`, vouchers, |INFONAVIT|, and |FONACOT| fields
   are **monthly** amounts. For employees paid weekly, every 14 days, or biweekly, Odoo does not
   divide them by a fixed number of payslips: it prorates them on each payslip according to the
   days of the pay period, as follows:

   - Vouchers paid :guilabel:`In the period` and |FONACOT| credits: monthly amount × days of the
     pay period / days of the calendar month.
   - |INFONAVIT| credits: monthly amounts × paid days of the pay period / days of the calendar
     month. Unpaid absences reduce the deduction. Credits of the :guilabel:`Percentage` and
     :guilabel:`Discount Factor` types are computed on the paid days of the pay period.
   - :guilabel:`Savings Fund`: monthly amount × days of the pay period / 30.

.. example::
   An employee paid weekly receives $1,000 in :guilabel:`Meal Vouchers` per month, with the
   :guilabel:`Payment Period` set to :guilabel:`In the period`. For a week of a 31-day month, the
   payslip includes $1,000 × 7 / 31 = $225.81 of meal vouchers, not $250.

.. image:: mexico/payroll-tab.png
   :alt: The Payroll tab of an employee configured for the Mexico payroll localization.

.. _payroll/mexico/infonavit-fonacot:

Infonavit / Fonacot tab
~~~~~~~~~~~~~~~~~~~~~~~

Use this tab to deduct the employee's |INFONAVIT| housing credits and |FONACOT| consumer credits
from their payslips. The amounts are entered as monthly amounts, and Odoo prorates them on each
payslip according to the days of the pay period. Refer to :ref:`monthly amounts
<payroll/mexico/monthly-amounts>`.

INFONAVIT credits
*****************

To add an |INFONAVIT| credit, proceed as follows:

#. In the :guilabel:`Infonavit` section, click :guilabel:`Add a line`.
#. Select the :guilabel:`Type` of discount indicated in the notice issued by the |INFONAVIT|:
   :guilabel:`Fixed Monetary Fee`, :guilabel:`Percentage`, or :guilabel:`Discount Factor`. Then,
   enter the value in the corresponding field.
#. Enter the :guilabel:`Monthly Insurance` amount and, if applicable, the :guilabel:`Extra Fixed
   Monthly Contribution`.
#. Click :guilabel:`Save & Close`.

The :guilabel:`Status` of a new credit is :guilabel:`In Progress`, which means it is deducted from
every payslip.

.. image:: mexico/infonavit.png
   :alt: The Infonavit section of an employee with a credit in progress.

FONACOT credits
***************

To add a |FONACOT| credit, click :guilabel:`Add a line` in the :guilabel:`Fonacot` section, then
enter the monthly amount to deduct in the :guilabel:`Import` field and, if applicable, the
:guilabel:`Extra Monthly Contribution`.

.. important::
   When a credit is fully paid, or the |INFONAVIT| or |FONACOT| notifies its suspension, set the
   :guilabel:`Status` of the corresponding line to :guilabel:`Closed`. Otherwise, the amount
   continues to be deducted from every payslip.

.. _payroll/mexico/payslip-adjustments-tab:

Payslip adjustments tab
~~~~~~~~~~~~~~~~~~~~~~~

Use the :guilabel:`Payslip Adjustments` tab to add amounts that are not part of the employee's
regular wage, either once or on every payslip for a period of time. The Mexico payroll localization
includes adjustment types for :guilabel:`Commissions`, :guilabel:`Bonus`, :guilabel:`ISR
Adjustment`, and :guilabel:`Expenses`, among others. Each adjustment is added to the payslips of its
period and reported in the payroll |CFDI| with the concept of its salary rule.

To add an adjustment, click :guilabel:`Add Adjustment` in the tab, then refer to the :doc:`salary
adjustments <../salary_attachments>` documentation to configure it.

.. TODO image: mexico/payslip-adjustments.png
   The Payslip Adjustments tab of an employee with a bonus and commissions.

.. _payroll/mexico/settings-tab:

Settings tab
~~~~~~~~~~~~

In the :guilabel:`Settings` tab, open the employee's related contact and make sure its fiscal
information is correct, including the :guilabel:`State`, which is required to sign the payroll
|CFDI|.

.. _payroll/mexico_rules:

Salary structures, rules, and parameters
----------------------------------------

The Mexico payroll localization installs the :guilabel:`Mexico: Employee` structure type, which
contains two salary structures:

- :guilabel:`Mexico: Regular Pay`: Used for the regular payslips of the employees.
- :guilabel:`Mexico: Christmas Bonus`: Used to pay the annual :ref:`Christmas bonus
  <payroll/mexico/christmas-bonus>`.

Each structure contains the salary rules that compute the payslip, such as the |ISR|, the employment
subsidy, the |IMSS| contributions, the vouchers, and the savings fund. To review them, go to
:menuselection:`Payroll --> Configuration --> Structures`.

.. image:: mexico/structure-types.png
   :alt: The Mexico salary structures in the salary structures list.

.. _payroll/mexico/cfdi-concepts:

CFDI concepts
~~~~~~~~~~~~~

Each salary rule that appears in the payroll |CFDI| is linked to a *CFDI concept* in its
:guilabel:`CFDI Concept` field. The concept defines how the amount of the rule is reported to the
|SAT|: as a perception, a deduction, or another payment, with the corresponding |SAT| code.

Odoo provides the concepts of the |SAT| catalogs and updates them when the |SAT| changes its
catalogs. Companies can also create their own concepts. Review the concepts linked to the salary
rules and adapt them to the company's needs before signing the first payroll |CFDI|.

To create a concept, proceed as follows:

#. Go to :menuselection:`Payroll --> Configuration --> Concepts` and click :guilabel:`New`.
#. Enter the name of the concept. This name appears in the payroll |CFDI|, instead of the name of
   the salary rule, and is limited to 100 characters.
#. Select the :guilabel:`Type` of concept: perception, deduction, or other payment.
#. In the :guilabel:`SAT Code` field, enter the code of the corresponding |SAT| catalog (e.g., `002`
   for the Christmas bonus).
#. In the :guilabel:`Payroll Code` field, enter the company's internal code for the concept. This
   code is reported in the payroll |CFDI| and must contain between 3 and 15 characters.
#. For perceptions, tick the :guilabel:`Taxable` checkbox if the amount is subject to |ISR|. Leave
   it unticked if the amount is exempt.
#. Save the concept, then select it in the :guilabel:`CFDI Concept` field of the corresponding
   salary rule.

.. note::
   A perception that is partially exempt from |ISR| is reported with two concepts that share the
   same :guilabel:`SAT Code`: one for the exempt portion, with the :guilabel:`Taxable` checkbox
   unticked, and one for the taxable portion, with the checkbox ticked. Each concept is linked to
   its own salary rule.

.. example::
   The Christmas bonus is reported with the SAT code `002`. The :guilabel:`Christmas Bonus
   Exemption` rule is linked to an exempt concept, and the :guilabel:`Christmas Bonus (Taxable)`
   rule is linked to a taxable concept with the same SAT code.

.. _payroll/mexico/rule-parameters:

Rule parameters
~~~~~~~~~~~~~~~

The salary rules use *rule parameters* to store legal values that change over time, such as the
|UMA|, the minimum wages, or the |ISR| tables. Each rule parameter can hold several values, each
with the date from which it applies. Each payslip uses the values that apply on its dates, so
payslips of previous periods keep being computed with the values of their time.

To review the rule parameters, go to :menuselection:`Payroll --> Configuration --> Rule Parameters`.

Odoo maintains the national values, and adds new values when the authorities publish them. The
company must review and maintain the values that depend on its own situation.

.. list-table::
   :header-rows: 1
   :widths: 35 45 20

   * - Rule parameter
     - Purpose
     - Maintained by
   * - :guilabel:`Mexico: UMA`
     - Values of the |UMA|, used to compute the exemption limits and the |IMSS| contribution caps.
     - Odoo
   * - :guilabel:`Mexico: Daily Minimum Wage`
     - Daily minimum wage of each zone, used to identify the employees who earn the minimum wage.
     - Odoo
   * - :guilabel:`Mexico: ISR Table`
     - |ISR| tables for each pay period.
     - Odoo
   * - :guilabel:`Mexico: Salary Limit for Employment Subsidy` and :guilabel:`Mexico: UMA
       Percentage for Subsidy`
     - Eligibility limit and amount of the employment subsidy.
     - Odoo
   * - :guilabel:`Mexico: Ceav Percentages` and :guilabel:`Mexico: Ceav Lower / Upper Limits`
     - Employer contribution rates for retirement, severance at advanced age, and old age (CEAV),
       by salary range.
     - Odoo
   * - :guilabel:`Mexico: IMSS Limit with the UMA`
     - Maximum |SBC|, expressed in number of |UMA|.
     - Odoo
   * - :guilabel:`Mexico: Christmas Bonus Exemption`
     - Number of |UMA| exempt from |ISR| for the Christmas bonus.
     - Odoo
   * - :guilabel:`Mexico: Risk Bonus Rate`
     - The company's work risk premium.
     - Company
   * - :guilabel:`Mexico: Holiday Table`
     - Vacation days granted for each year of service.
     - Company

.. _payroll/mexico/risk-bonus-rate:

Work risk premium
*****************

The :guilabel:`Mexico: Risk Bonus Rate` rule parameter stores the company's work risk premium
(prima de riesgo de trabajo), which is the rate used to compute the employer's contribution to the
work risk insurance of the |IMSS|.

- When a company registers with the |IMSS| for the first time, it pays the average premium of its
  risk class.
- Afterward, the company must review its accident rate every year and determine its new premium
  during February. The new premium applies from March 1 to the last day of February of the
  following year.

To update the premium, proceed as follows:

#. Go to :menuselection:`Payroll --> Configuration --> Rule Parameters` and open the
   :guilabel:`Mexico: Risk Bonus Rate` rule parameter.
#. Add a line, and enter March 1 of the current year in the :guilabel:`From` field.
#. In the :guilabel:`Parameter Value` field, enter the premium as a decimal value (e.g., `0.0054355`
   for a premium of 0.54355%).

.. important::
   Do not overwrite the existing values. Adding a new line keeps the previous premium for the
   payslips of previous periods.

.. note::
   Rule parameters are shared by all the companies of the database. In a multi-company database,
   the :guilabel:`Mexico: Risk Bonus Rate` applies to all Mexican companies.

.. _payroll/mexico/holiday-table:

Holiday table
*************

The :guilabel:`Mexico: Holiday Table` rule parameter defines the number of vacation days granted for
each year of service. Odoo uses it to compute the holiday bonus and the integration factor of the
|SBC|. The default values follow the minimum set by the Federal Labor Law. Update them only if the
company grants more vacation days to all its employees.

.. important::
   Do not edit the other rule parameters unless a national regulation changes and the change is
   not yet included in Odoo. Any change is made under the company's responsibility; consult a
   qualified tax or payroll advisor beforehand.

.. _payroll/run_mexico:

Payroll processing
==================

To process the payroll of a pay period, proceed as follows:

#. :ref:`Review the work entries <payroll/mexico/work-entries>`.
#. :ref:`Create the payslips <payroll/mexico/payslips>`.
#. :ref:`Review the payslips <payroll/mexico/review>`.
#. :ref:`Validate the payslips and post the journal entries <payroll/journal-mx>`.
#. :ref:`Pay the employees <payroll/register-mx>`.
#. :ref:`Sign the payroll CFDI <payroll/mexico/cfdi>`.
#. :ref:`Close the payroll <payroll/mexico/close>`.

.. _payroll/mexico/work-entries:

Review the work entries
-----------------------

The work entries determine the worked days, the absences, and the paid leaves of each payslip.
Before creating the payslips, go to :menuselection:`Payroll --> Work Entries` and review the work
entries of the pay period:

- Make sure all time off requests are approved.
- Resolve any :ref:`conflicts <payroll/conflicts>`.
- If changes were made, :ref:`regenerate the work entries <payroll/regenerate-work-entries>`.

The Mexico payroll localization uses specific work entry types to compute the payslips, such as
unjustified absences, |IMSS| disabilities, and vacations. Unpaid work entry types reduce the worked
days and the |IMSS| contribution days of the payslip.

.. image:: mexico/mexico-work-entries.png
   :alt: The work entries of a pay period, including time off.

.. _payroll/mexico/payslips:

Create the payslips
-------------------

Create the payslips of the period either :ref:`individually <payroll/payslips/new-payslip>` or for a
group of employees with a :doc:`pay run <../pay_runs>`.

.. tip::
   Group the employees in pay runs by pay frequency (weekly, biweekly, monthly) to process them
   together.

.. _payroll/mexico/review:

Review the payslips
-------------------

Before validating the payslips, open each one and review the following information:

#. In the :guilabel:`Worked Days` tab, check that the worked days, absences, and paid leaves match
   the period.
#. Check that the employee's :ref:`payslip adjustments <payroll/mexico/payslip-adjustments-tab>`
   of the period, such as commissions or bonuses, appear on the payslip. To add an amount to this
   payslip only, click :guilabel:`Add Inputs`.
#. Check the :guilabel:`MX: Daily Salary` and :guilabel:`MX: Integration Factor` fields at the top
   of the payslip. The integration factor is used to compute the |SBC| and is computed from the
   employee's :guilabel:`Holiday Bonus Rate` and :guilabel:`Christmas bonus`, and from the
   :guilabel:`Mexico: Holiday Table` rule parameter.
#. Check the warnings displayed at the top of the payslip, and complete any missing information on
   the employee or company form, such as the employee's |RFC|, |CURP|, or :guilabel:`Reference`.
#. If any information was changed, click :guilabel:`Compute Sheet` to update the payslip.

.. image:: mexico/check-payslips.png
   :alt: The Worked Days tab of a payslip.

.. TODO image: mexico/payslip-review.png
   The daily salary and integration factor of a Mexican payslip.

.. note::
   The :guilabel:`MX: Integration Factor` can be modified manually on a payslip. In that case, a
   warning appears on the payslip, and the change is logged in the chatter. To restore the computed
   value, click the :icon:`fa-refresh` (:guilabel:`Reset integration factor`) icon next to the
   field.

.. _payroll/journal-mx:

Validate the payslips and post the journal entries
--------------------------------------------------

Once the payslips are correct, :ref:`validate them <payroll/payslips/validate>`, then :ref:`post the
journal entries <payroll/payslips/post>`.

The salary rules are linked to the following accounts of the Mexican chart of accounts:

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Code
     - Account
   * - `110.01.01`
     - Employment subsidy to apply
   * - `201.01.02`
     - Employee Reimbursement
   * - `205.06.02`
     - Other Various Short-Term Credits (Fonacot)
   * - `210.01.01`
     - Provision of wages and salaries to pay
   * - `210.02.01`
     - Provision for vacation to pay
   * - `210.03.01`
     - Provision for bonus to pay
   * - `210.04.01`
     - Provision for savings fund to pay
   * - `211.01.01`
     - Provision for employer IMSS to pay
   * - `211.02.01`
     - Provision for SAR to pay
   * - `211.03.01`
     - Provision for infonavit to pay
   * - `216.01.01`
     - Withholding or income tax for wages and salaries
   * - `216.11.01`
     - IMSS withholding tax
   * - `601.01.01`
     - Wages and salaries
   * - `601.06.01`
     - Vacation
   * - `601.07.01`
     - Vacation Premium
   * - `601.12.01`
     - Bonus
   * - `601.15.01`
     - Pantry
   * - `601.16.01`
     - Transport
   * - `601.16.02`
     - Transport (gasoline vouchers)
   * - `601.19.01`
     - Savings fund
   * - `601.26.01`
     - IMSS quota
   * - `601.27.01`
     - Contributions to infonavit
   * - `601.28.01`
     - Contributions to the SAR
   * - `601.74.01`
     - Commissions on sales

.. note::
   The account codes and names can be edited to suit the company's needs. Salary rules without an
   account use the default salary expense account.

.. image:: mexico/post-entries.png
   :alt: Posted journal entries of Mexican payslips.

.. _payroll/register-mx:

Pay the employees
-----------------

Once the journal entries are posted, pay the employees as follows:

#. :ref:`Generate a payment report <payroll/payslips/payment-report>` from the payslip or the pay
   run, selecting the :guilabel:`CSV` export format. The file contains the name, bank account, and
   net amount of each employee.
#. Adapt the CSV file to the layout required by the company's bank, then upload it to the bank's
   portal to transfer the payments.
#. Once the transfers are done, :ref:`mark the payslips as paid <payroll/payslips/pay-employee>`.

.. note::
   Each Mexican bank defines its own layout for payroll disbursement files. Check the format
   required by the bank, such as the column order, separator, and character encoding, before
   uploading the file.

.. TODO image: mexico/payment-report.png
   The CSV payment report generated on a payslip.

.. image:: mexico/paid.png
   :alt: Payslips with the Paid status.

.. _payroll/mexico/cfdi:

Sign the payroll CFDI
---------------------

Once a payslip is paid and its journal entry is posted, click :guilabel:`Generate CFDI` on the
payslip to sign its payroll |CFDI| with the |SAT| through the |PAC|. To sign the payroll |CFDI|
documents of several payslips at once, use the same button on the pay run.

Once the |SAT| signs the document, the fiscal folio (UUID) appears on the payslip, and the XML file
is available in the :guilabel:`CFDI` tab. Click :guilabel:`Print CFDI` to download its printed
representation.

.. TODO image: mexico/cfdi-signed.png
   A paid payslip with its signed payroll CFDI.

If the :guilabel:`Documents - Mexican Payroll` module is :ref:`installed <payroll/mexico_apps>`, the
XML and PDF files are attached to the payslip email sent to the employee.

.. important::
   According to rule 2.7.5.1 of the *Resolución Miscelánea Fiscal*, the payroll |CFDI| can be
   issued before the payment or within a number of business days after it, which depends on the
   number of employees of the company. Odoo displays a warning on paid payslips whose |CFDI| is not
   yet signed, with an estimated deadline for reference only. Complying with the legal deadline is
   the company's responsibility; consult a qualified tax advisor to confirm the deadline that
   applies.

.. _payroll/mexico/cfdi-status:

SAT status
~~~~~~~~~~

Odoo regularly checks the status of the signed payroll |CFDI| documents with the |SAT|. To check the
status of a payslip's |CFDI| immediately, click :guilabel:`Update SAT` on the payslip.

.. _payroll/mexico/close:

Close the payroll
-----------------

The payroll of the period is complete when all of the following conditions are met:

- All payslips are paid, and their journal entries are posted.
- All payroll |CFDI| documents are signed, and their fiscal folio appears on the payslips.
- No warning remains on the payslips.

.. _payroll/mexico/christmas-bonus:

Christmas bonus payroll
=======================

Employers must pay the annual Christmas bonus (aguinaldo) before December 20, according to the
Federal Labor Law. In Odoo, the Christmas bonus is paid with a separate payslip, using the
:guilabel:`Mexico: Christmas Bonus` salary structure, and its payroll |CFDI| is signed as an
extraordinary payroll.

Before paying the Christmas bonus, check the number of days set in the :guilabel:`Christmas bonus`
field of each employee's :ref:`Payroll tab <payroll/mexico/options>`.

To pay the Christmas bonus, proceed as follows:

#. Go to :menuselection:`Payroll --> Payslips` and click :guilabel:`Pay Run`.
#. In the :guilabel:`New Pay Run` window, select :guilabel:`Mexico: Christmas Bonus` in the
   :guilabel:`Pay Structure` field, and set the :guilabel:`Period` from December 31 to December 31.
   Then, click :guilabel:`Continue`.
#. Select the employees, then click :guilabel:`Select`.
#. Review the payslips, then follow the :ref:`payroll processing <payroll/run_mexico>` steps to
   validate them, post the journal entries, pay the employees, and sign the payroll |CFDI|.

.. important::
   Set the :guilabel:`Period` from December 31 to December 31, even when the Christmas bonus is
   paid earlier. Odoo computes the Christmas bonus for the days worked in the year up to the end of
   the period; a shorter period results in a proportional Christmas bonus.

.. TODO image: mexico/christmas-bonus-pay-run.png
   The New Pay Run window with the Mexico: Christmas Bonus structure.

On each payslip, Odoo computes the following lines:

- :guilabel:`Basic Christmas Bonus`: The employee's daily salary multiplied by the number of
  Christmas bonus days, in proportion to the days worked during the year.
- :guilabel:`Christmas Bonus Exemption`: The exempt portion of the Christmas bonus, up to 30 times
  the daily |UMA|, according to article 93, section XIV of the Income Tax Law.
- :guilabel:`Christmas Bonus (Taxable)`: The portion of the Christmas bonus that exceeds the
  exemption.
- :guilabel:`ISR (Income Tax)`: The |ISR| withheld on the taxable portion, computed according to
  article 174 of the Income Tax Law Regulations.
- :guilabel:`Net Christmas Bonus`: The amount paid to the employee.

.. TODO image: mexico/christmas-bonus-payslip.png
   The computed lines of a Christmas bonus payslip.

.. note::
   Absences registered after the Christmas bonus payslip is validated are not deducted
   automatically. If needed, deduct them manually in a later payslip.
