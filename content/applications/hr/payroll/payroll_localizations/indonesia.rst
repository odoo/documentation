.. _payroll/indonesia:

=========
Indonesia
=========

.. |BPJS| replace:: :abbr:`BPJS (Badan Penyelenggara Jaminan Sosial)`
.. |DJP| replace:: :abbr:`DJP (Directorate General of Taxes)`
.. |TER| replace:: :abbr:`TER (Tarif Efektif Rata-Rata)`
.. |PTKP| replace:: :abbr:`PTKP (Penghasilan Tidak Kena Pajak)`
.. |PKP| replace:: :abbr:`PKP (Penghasilan Kena Pajak)`
.. |JKK| replace:: :abbr:`JKK (Jaminan Kecelakaan Kerja)`
.. |JKM| replace:: :abbr:`JKM (Jaminan Kematian)`
.. |JHT| replace:: :abbr:`JHT (Jaminan Hari Tua)`
.. |JP| replace:: :abbr:`JP (Jaminan Pensiun)`
.. |NPWP| replace:: :abbr:`NPWP (Nomor Pokok Wajib Pajak)`
.. |NIK| replace:: :abbr:`NIK (Nomor Induk Kependudukan)`

The Indonesian payroll localization ensures that salary and tax computations strictly comply with
the |DJP| and local labor regulations. Key features include:

- **Income tax (PPh 21)**: Includes automated Gross-Up calculations and is fully updated to reflect
  the new |TER| tax mechanisms.
- **BPJS contributions**: Seamlessly deducts |BPJS| Kesehatan with advanced cut-off logic. If an
  employee's contract starts after the |BPJS| Kesehatan cut-off date, the system can be configured
  to either roll the |BPJS| charge over to the following month or set the current month's charge to
  zero.
- **Overtime management**: Automatically calculates hourly wages and overtime rates. For overtime on
  a working day, this includes applying a 1.5x multiplier to the hourly rate for the first hour of
  overtime, and a 2x multiplier for any subsequent hours worked.

.. note::
   Before configuring the Indonesia localization, refer to the general :doc:`payroll
   <../../payroll>` documentation. It covers foundational information applicable to all
   localizations, including universal settings, salary structures, and global payroll fields.

.. _payroll/id/apps_modules:

Apps & modules
==============

:ref:`Install <general/install>` the following modules to get the latest features of the Indonesia
localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Indonesia - Payroll`
     - `l10n_id_hr_payroll`
     - Indonesia payroll rules
   * - :guilabel:`Indonesia - Payroll with Accounting`
     - `l10n_id_hr_payroll_account`
     - Accounting data for Indonesian payroll rules

.. _payroll/id/general_configurations:

General configuration
=====================

Odoo supports multicompany management. First, the company must be configured. Navigate to
:menuselection:`Settings app --> Companies --> Manage Companies`. Select an existing company or
create a new company. Configure the following fields:

- :guilabel:`Company Name`: Enter the business name in this field.
- :guilabel:`Address`: Complete the full address, including the :guilabel:`City`, :guilabel:`State`,
  :guilabel:`Zip Code`, and :guilabel:`Country`.
- :guilabel:`NPWP/NIK`: Enter the company's tax identification number (|NPWP|) or national identity
  number (|NIK|). This information is needed for generating E-Faktur (electronic tax invoices) and
  ensuring full compliance with Indonesian tax reporting requirements.

.. image:: indonesia/general-configuration.png
   :alt: The company information form with the NPWP/NIK field.

.. _payroll/id/payroll_configuration:

Payroll configuration
=====================

.. _payroll/id/settings:

Settings
--------

Indonesia Localization section
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To configure the default |BPJS| |JKK| rate for the entire company, go to :menuselection:`Payroll app
--> Configuration --> Settings`. Under the :guilabel:`Indonesia Localization` section, fill in the
:guilabel:`Company Information`:

- Locate the :guilabel:`BPJS JKK (%)` field and enter the appropriate percentage (e.g., `0.24%` to
  `1.74%`).

.. _payroll/id/employee_configuration:

Employees & payroll configuration
=================================

The following sections in the configuration menu are directly related to the Indonesian
localization.

Employees configuration
-----------------------

To create an employee record:

#. Go to :menuselection:`Employees app --> Employees`.
#. Click :guilabel:`New` in the upper-left corner.
#. Fill in the primary contact details (name, email, work phone, and mobile phone), then configure
   the following tab.

.. _payroll/id/payroll_tab:

Payroll tab
~~~~~~~~~~~

Under the :guilabel:`Payroll` tab, configure the contract and localization details.

- :guilabel:`Contract Overview`: Configure the general contract information, including the
  :guilabel:`Employee Type` and :guilabel:`Wage`. For the Indonesian localization, there are two
  specific employee types available:

  - :guilabel:`Permanent Employee`: Select this type for employees who receive a regular income.
    This includes full-time employees on a fixed-term contract (PKWT), who are considered permanent
    employees (*Pegawai Tetap*) for PPh 21 purposes.
  - :guilabel:`Non-Permanent Employee`: Select this type for employees who are only paid when they
    work, such as freelance or daily workers.

  .. note::
     The selected employee type directly impacts annual tax calculations. Odoo automatically
     calculates and deducts the occupational tax deduction (*Biaya Jabatan*) from the gross income
     for :guilabel:`Permanent Employee`\s, whereas this deduction is excluded from the calculation
     for :guilabel:`Non-Permanent Employee`\s.

- :guilabel:`Schedule` section:

  - :guilabel:`Working Hours`: Work entries are generated automatically based on the employee's
    working schedule. Select :guilabel:`40 hours/week Indonesia` or any :ref:`newly created working
    schedule <payroll/new-working-schedule>`.
  - :guilabel:`Attendance Based`: Work entries are generated automatically based on the
    check-in/check-out period logged in the **Attendances** app.

- :guilabel:`Indonesian Payroll`: Fill in the specific local requirements.

  - :guilabel:`PTKP Code`: Select the appropriate non-taxable income status (|PTKP|) for the
    employee.
  - :guilabel:`BPJS JKK`: Enter the applicable percentage for the occupational accident security
    program.
  - :guilabel:`Fixed Allowance`: Input the amount for any fixed allowance, if applicable.
  - :guilabel:`Payroll Type`: Select the calculation method (e.g., :guilabel:`Gross` or
    :guilabel:`Gross Up`).

    - The :guilabel:`Gross Up` method is a tax calculation approach where the company provides a tax
      allowance to cover the employee's PPh 21 obligation. Since this allowance is considered
      taxable income, the system iteratively recalculates the tax amount until the generated
      allowance perfectly matches the employee's tax liability. This method is commonly used to
      ensure employees receive their agreed-upon net salary while the company absorbs the income tax
      expense through standard payroll processing.
    - The :guilabel:`Gross` method is an approach where the employees bear the burden of their own
      income tax (PPh 21) and statutory deductions. The take-home pay is calculated as the gross
      salary minus the employee's share of taxes, |BPJS| Kesehatan, and |BPJS| Ketenagakerjaan.

Odoo provides both the :guilabel:`Gross` and :guilabel:`Gross Up` calculation methods, which are
selected under the :guilabel:`Payroll` tab in the **Employees** app.

.. image:: indonesia/payroll-tab.png
   :alt: The Payroll tab of an employee form, with the Indonesian Payroll section.

.. _payroll/id/time_types_working_schedule:

Time types & working schedule
-----------------------------

.. _payroll/id/time_types:

Time types
~~~~~~~~~~

Go to :menuselection:`Payroll app --> Configuration --> Time Management --> Time Types` to check
time types or :doc:`create a new one <../work_entries>`.

In defining a new time type, employers can also define:

- :guilabel:`Pay Rate`: The rate that is used to calculate the pay for each leave (e.g., `100%` for
  sick leave).

.. image:: indonesia/time-types.png
   :alt: The Work time type, with the Pay Rate field in the Payroll tab.

Odoo supports 16 time type records, which are used in conjunction with the **Time Off** and
**Attendances** apps:

#. :guilabel:`Legal Leave Employee`
#. :guilabel:`Guaranteed wage illness`
#. :guilabel:`Compensatory Time Off`
#. :guilabel:`Work`
#. :guilabel:`Overtime Hours non recoverable - 150%`
#. :guilabel:`Out of Contract`
#. :guilabel:`Generic Time Off`
#. :guilabel:`Work from home`
#. :guilabel:`Bereavement Leave`
#. :guilabel:`Marriage Leave`
#. :guilabel:`Maternity Leave`
#. :guilabel:`Paternity Leave`
#. :guilabel:`Public Holiday`
#. :guilabel:`Overtime 1`
#. :guilabel:`Overtime 2`
#. :guilabel:`Leave without pay`

.. note::
   The :guilabel:`Overtime 1` and :guilabel:`Overtime 2` time types are specifically used to
   automatically calculate overtime pay based on hourly rates, in compliance with Indonesian labor
   regulations.

.. _payroll/id/working_schedule:

Working schedule
~~~~~~~~~~~~~~~~

Go to :menuselection:`Payroll app --> Configuration --> Time Management --> Working Schedules` to
check working schedules or :doc:`create a new one <../working_schedules>`.

.. image:: indonesia/working-schedule.png
   :alt: The six-day version of the 40 Hours / Week Indonesia working schedule.

.. _payroll/id/structures_rules:

Structures & rules
------------------

Go to :menuselection:`Payroll app --> Configuration --> Salary --> Rules` to check salary rules or
:doc:`configure new company-specific salary rules <../salary_rules>`.

Indonesia: Regular Pay
~~~~~~~~~~~~~~~~~~~~~~

Odoo provides the :guilabel:`Indonesia: Regular Pay` salary structure to ensure compliant payroll
calculations for all regular employees. This unified structure is used regardless of whether the
employee is paid on a :guilabel:`Gross` or :guilabel:`Gross Up` basis.

The following mandatory salary rules are automatically calculated during a pay run. The purpose and
calculation method for each rule are explained below:

#. :guilabel:`Basic Salary`: This rule defines the fixed base salary amount provided to the employee
   for the pay period.
#. :guilabel:`Unpaid Leave`: This rule integrates with the **Time Off** app to automatically
   calculate and apply salary deductions for any approved unpaid leave taken during the pay period.
#. :guilabel:`Fixed Allowance`: This rule represents the standard fixed allowance (*Tunjangan
   Tetap*) granted to the employee on a regular basis, independent of their attendance.
#. :guilabel:`Transport Allowance`: This rule calculates and displays any transportation allowance
   provided by the employer.
#. :guilabel:`BIK/Natura (House Rent Allowance)`: This rule records the value of housing provided in
   kind by the company for the employee's individual use, such as an apartment or a house. The first
   IDR 2,000,000 per month is non-taxable, and any excess is taxable. A housing allowance paid in
   cash is fully taxable and must not be recorded with this rule.
#. :guilabel:`Insurance (Flat-Rate)`: This rule calculates a fixed monthly insurance amount by
   dividing the total annual insurance premium evenly across 12 months.
#. :guilabel:`Insurance (Pro-Rate)`: This rule calculates a proportional insurance amount based on
   the exact number of days in the specific billing month, calculated as `(Total Insurance / 365) *
   number of days in the month`.
#. :guilabel:`Laptop`: This rule calculates the allowance provided to the employee for the use or
   purchase of a laptop.
#. :guilabel:`Insentif`: This rule calculates and applies variable, performance-based incentives or
   bonuses awarded to the employee.
#. :guilabel:`THR`: This rule calculates the *Tunjangan Hari Raya* (religious holiday allowance),
   the mandatory annual bonus provided to employees prior to major religious holidays.
#. :guilabel:`Meal Allowance`: This rule calculates cash-based meal allowances provided when the
   company does not supply physical catering. Because it is distributed in cash, this specific
   component is treated as **taxable income**.
#. :guilabel:`Overtime`: This rule automatically calculates and applies the total compensation for
   any logged overtime hours based on the legally mandated multipliers.
#. :guilabel:`(Allowance) BPJS JKK`: This rule calculates the company's contribution for the
   occupational accident security program (|JKK|). The contribution rate ranges from 0.24% to 1.74%,
   depending on the occupational risk level associated with the employee's role.
#. :guilabel:`(Allowance) BPJS JKM`: This rule calculates the company's contribution for the death
   benefit security program (|JKM|). It automatically applies a 0.3% rate.
#. :guilabel:`(Allowance) BPJS Kesehatan`: This rule calculates the company's contribution for the
   mandatory health insurance program. It automatically applies a 4% rate, up to the applicable wage
   ceiling.
#. :guilabel:`Previous Month: (Allowance) BPJS Kesehatan`: This rule calculates the retroactive 4%
   company contribution for health insurance. It is used when an employee joins after the
   registration cut-off date, allowing the missed initial month's contribution to be deferred and
   processed in the following month's payroll cycle.
#. :guilabel:`(Allowance) BPJS Kesehatan (Employee)`: This rule represents an allowance provided by
   the company to cover the employee's mandatory 1% health insurance contribution, effectively
   absorbing the deduction cost on the employee's behalf.
#. :guilabel:`Previous Month: (Allowance) BPJS Kesehatan (Employee)`: This rule calculates the
   retroactive allowance for the employee's mandatory 1% health insurance contribution.
#. :guilabel:`JHT (Company)`: This rule calculates the company's contribution for the old-age
   security program (|JHT|). It automatically applies a 3.7% rate.
#. :guilabel:`JP (Company)`: This rule calculates the company's contribution for the pension
   security program (|JP|). It automatically applies a 2% rate, up to the applicable wage ceiling.
#. :guilabel:`Tax Allowance`: This rule calculates the income tax (PPh 21) allowance.
#. :guilabel:`Taxable Salary`: This rule represents the total taxable gross income.
#. :guilabel:`Meal Allowance (Catering)`: This rule calculates the value of meals directly provided
   by the company. Because the benefit is provided in kind (as catering) rather than in cash, this
   component is classified as non-taxable and is recorded solely to track the total value of
   benefits received by the employee.
#. :guilabel:`JHT`: This rule calculates the employee's mandatory contribution to the old-age
   security program. It automatically applies a 2% deduction from the employee's wage.
#. :guilabel:`JHT (Allowance)`: This rule represents an allowance provided by the company to cover
   the employee's mandatory 2% contribution to the old-age security program (|JHT|), effectively
   absorbing the deduction cost on the employee's behalf.
#. :guilabel:`BPJS Kesehatan Deduction`: This rule calculates the mandatory 1% employee deduction
   for |BPJS| Kesehatan coverage, up to the applicable wage ceiling.
#. :guilabel:`Previous Month: BPJS Kesehatan Deduction`: This rule calculates the retroactive 1%
   employee deduction for health insurance. It is applied during the following month's payroll cycle
   for new hires who missed the initial registration cut-off, ensuring the deferred deduction is
   accurately captured.
#. :guilabel:`JP`: This rule calculates the employee's mandatory contribution to the pension
   security program. It automatically applies a 1% deduction from the employee's wage, up to the
   applicable wage ceiling.
#. :guilabel:`JP (Allowance)`: This rule represents an allowance provided by the company to cover
   the employee's mandatory 1% contribution to the pension security program (|JP|), absorbing the
   deduction cost on the employee's behalf.
#. :guilabel:`Biaya Jabatan`: This rule calculates occupational expenses, a standard tax deduction
   recognized under Income Tax Article 21 (PPh 21). It accounts for the assumed costs incurred by an
   employee to earn, collect, and maintain their income.
#. :guilabel:`PTKP`: This rule defines the *Penghasilan Tidak Kena Pajak* (non-taxable income). It
   represents the baseline threshold of an individual taxpayer's income that is legally exempt from
   income tax in Indonesia based on their marital and dependent status.
#. :guilabel:`PKP`: This rule determines the *Penghasilan Kena Pajak* (taxable income). It is
   calculated by subtracting occupational expenses (*Biaya Jabatan*), pension contributions, and the
   non-taxable threshold (|PTKP|) from the total gross income. The resulting balance is the amount
   subjected to Indonesia's progressive tax rates (ranging from 5% to 35%).
#. :guilabel:`Reimbursement`: This rule processes approved operational expenses reimbursed to the
   employee. Because these are strictly operational business expenses returning to the employee
   rather than compensation, this component is entirely non-taxable.
#. :guilabel:`PPH 21`: This rule calculates the mandatory income tax (*Pajak Penghasilan Pasal 21*)
   that is deducted from the employee's salary and remitted to the government.
#. :guilabel:`Net Salary`: This rule represents the actual amount transferred to the employee after
   all additions (such as allowances) and mandatory deductions have been applied to the gross
   income.
#. :guilabel:`Gross Total`: This rule calculates the comprehensive sum of all salary components,
   incorporating the basic salary alongside all taxable and non-taxable elements.

.. note::
   - The :guilabel:`Tax Allowance` salary rule is only calculated if the employee's
     :guilabel:`Payroll Type` is configured as :guilabel:`Gross Up`.
   - Several salary rules (e.g., :guilabel:`(Allowance) BPJS Kesehatan (Employee)`,
     :guilabel:`Previous Month: (Allowance) BPJS Kesehatan (Employee)`, :guilabel:`JHT (Allowance)`,
     :guilabel:`JP (Allowance)`) are archived by default. Manually unarchive these rules before they
     can be applied to payslips.

.. _payroll/id/run_id_payroll:

Processing Indonesian payroll
=============================

Prior to processing payroll, administrators must validate employee :doc:`work entries
<../work_entries>` to ensure accurate calculations. This validation process involves confirming that
all recorded time off is approved and overtime hours are properly logged.

Work entries are automatically generated based on the employee's :doc:`contract <../contracts>`
configuration. The system aggregates data from the assigned working schedule, attendance logs,
planning shifts, and approved time-off requests.

Once all work entries are verified, draft payslips can be generated for individual employees or
processed in batches using pay runs.

.. note::
   If an employee's work entries or salary inputs are modified after the draft payslip is created,
   click :guilabel:`Compute` to refresh the data within the :guilabel:`Worked Days` and
   :guilabel:`Salary Inputs` tabs.

.. _payroll/id/individual_payslip:

Individual payslip
------------------

To create an individual payslip in the **Payroll** app:

#. Go to :menuselection:`Payroll app --> Payslips --> Payslips`.
#. Click :guilabel:`New Off-Cycle` to create a payslip for a single employee.
#. Select the :guilabel:`Employee` and the pay :guilabel:`Period`.

   .. tip::
      Odoo automatically manages pro-rata salary calculations for new employees. There is no need to
      manually adjust the payslip period to match the employee's joining date. Odoo automatically
      identifies the days prior to the contract start date as :guilabel:`Out of Contract` and
      deducts them from the basic salary accordingly.

   .. image:: indonesia/payslip-computation.png
      :alt: A draft payslip with the Worked Days tab.

   .. tip::
      After generating the draft payslips, review them to ensure all calculations are accurate.
      Verify the data within the :guilabel:`Worked Days`, :guilabel:`Salary Inputs`, and
      :guilabel:`Other Info` tabs to confirm that the recorded working hours and automated variables
      are correct. At this stage, optional salary inputs, such as bonuses or religious holiday
      allowances, can be added manually.

#. Click the :guilabel:`Compute` button.
#. Click the :guilabel:`Validate` button.
#. Check the accounting process (journal entries and registering payments).
#. If there are no errors, payroll is completed for the pay period.

.. important::
   Once a payslip is validated, the corresponding work entries are locked to prevent further
   modification. To adjust any data, first cancel the payslip and set it back to draft.

.. _payroll/id/payroll_type:

Payroll type configuration (Gross vs. Gross Up)
-----------------------------------------------

To determine how an employee's taxes are calculated, configure the payroll type directly on their
employee record.

#. Go to :menuselection:`Payroll app --> Employees --> Employees` and select the relevant employee.
#. Under the :guilabel:`Indonesian Payroll` section, locate the :guilabel:`Payroll Type` field.
#. Select either :guilabel:`Gross` or :guilabel:`Gross Up` from the drop-down menu.

   - :guilabel:`Gross`: The employee's income tax (PPh 21) is deducted directly from their base
     salary.
   - :guilabel:`Gross Up`: The company covers the employee's income tax by providing a
     :guilabel:`Tax Allowance` that offsets the PPh 21 deduction.

.. image:: indonesia/payroll-type.png
   :alt: The Payroll Type field set to Gross Up on the contract.

.. note::
   The :guilabel:`Tax Allowance` salary rule is only calculated if the employee's :guilabel:`Payroll
   Type` is configured as :guilabel:`Gross Up`. A detailed explanation of each field can be found in
   the :ref:`Payroll tab section <payroll/id/payroll_tab>`.

.. _payroll/id/salary_calculation:

Salary calculation
~~~~~~~~~~~~~~~~~~

Once the employee configuration is complete, process the gross or gross-up calculations by following
these steps:

#. Go to :menuselection:`Payroll app --> Payslips --> Payslips` and create or select a payslip.
#. Open the :guilabel:`Salary Inputs` tab.
#. Click :guilabel:`Add a line` to fill in any necessary manual fields related to PPh 21 objects.

.. image:: indonesia/salary-inputs.png
   :alt: The Salary Inputs tab of a payslip.

The yearly calculation applies to the employee's last tax period (*Masa Pajak Terakhir*): December,
or the month in which the employee stops working for the company. To perform the yearly calculation,
select :guilabel:`Include PTKP and PKP calculation` under the :guilabel:`Salary Inputs` tab for the
system to annualize the non-taxable income (|PTKP|) and taxable income (|PKP|) for the final
calculation.

.. image:: indonesia/yearly-calculation.png
   :alt: The Include PTKP and PKP calculation option enabled in the Salary Inputs tab.

Once the process is complete, the results appear under the :guilabel:`Salary Computation` tab. This
tab provides a detailed breakdown of allowances, deductions, and benefits in kind (BIK).

.. image:: indonesia/salary-computation.png
   :alt: The Salary Computation tab of a payslip, with the Net Salary line.

Once the monthly or yearly calculation has been completed, the final take-home pay is displayed on
the :guilabel:`Net Salary` line.

.. _payroll/id/overtime:

Overtime rules
==============

Overtime pay is regulated by articles 116 and 125 of *Undang-Undang (UU) Nomor 27 Tahun 2026*, in
effect since October 28, 2026. *Peraturan Pemerintah (PP) Nomor 35 Tahun 2021* continues to apply
where it does not conflict with this law. Overtime components are excluded from the basic salary
calculation and are computed independently under dedicated salary rules.

Odoo automatically manages the underlying compliance logic, including:

- **Hourly rate derivation**: Automatically calculating the standard hourly rate based on the
  legally mandated divisor.
- **Tiered multipliers**: Automatically applying the correct compensation rates for the first hour
  of overtime (:guilabel:`Overtime 1`) versus subsequent hours (:guilabel:`Overtime 2`) worked on a
  single working day. Work on a weekly rest day or a public holiday is subject to higher multipliers
  (2x, 3x, and 4x). Verify the overtime amount of these hours before validating the payslip.

Overtime tracking & logging
---------------------------

In Odoo, overtime hours can be recorded automatically or adjusted manually to ensure accurate
payroll calculations.

- **Attendance-based logging**: When using the **Attendances** app, overtime is automatically
  calculated and logged based on the employee's exact clock-in and clock-out times.
- **Manual adjustments**: HR administrators or responsible managers can manually review, adjust, or
  input overtime hours directly from the backend to correct any discrepancies before generating
  payslips.

.. _payroll/id/bpjs_kesehatan:

BPJS Kesehatan
==============

Understanding registration cut-offs
-----------------------------------

The official |BPJS| portal enforces a strict registration cut-off window, typically between the 1st
and 7th of every month (with a hard deadline on the 10th). If an employee joins after this cut-off
window closes, the institution does not accept new registrations for the current month.

Because of this limitation, HR administrators must handle mid-month joiners using one of two
approaches. Odoo can be configured to accommodate either scenario:

- **Scenario 1: Contributions from the joining month (paid retroactively)**: The employee's |BPJS|
  contribution is zeroed out for their joining month. In the following month's payroll cycle, the
  |BPJS| deduction is processed retroactively to cover both the missed initial month and the current
  month (effectively charging two months of |BPJS| contributions on a single payslip).
- **Scenario 2: Contributions from the following month**: The employer bypasses the joining month
  entirely. The |BPJS| contribution remains at zero for the initial payslip, and standard
  single-month |BPJS| contributions officially commence in the following month's payroll cycle.

How to manage BPJS for mid-month joiners
----------------------------------------

To properly reflect the company's chosen |BPJS| scenario for a new employee who joins after the
cut-off date, follow these steps before confirming their first payslip:

#. Generate the draft payslip for the new employee via :menuselection:`Payroll app --> Payslips -->
   Payslips`.
#. Navigate to the :guilabel:`Salary Inputs` tab.
#. If Odoo has automatically calculated a |BPJS| charge for the current month but the employee
   missed the registration cut-off, manually adjust the |BPJS| input to `0`.

   - **For Scenario 1 (retroactive)**: During the following month's pay run, use the
     :guilabel:`Salary Inputs` tab (by clicking :guilabel:`Add a line`) to insert the retroactive
     |BPJS| charge alongside the standard monthly charge.
   - **For Scenario 2 (next month)**: No further action is required. Odoo automatically calculates
     the standard, single-month |BPJS| contribution during the next month's pay run.
