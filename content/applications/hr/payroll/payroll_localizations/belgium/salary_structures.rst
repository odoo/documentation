==============================
Salary structures and benefits
==============================

The Belgian payroll localization provides the salary structures, the benefits, and the premium pays
used to compute the payslips of the Belgian employees. To set up the localization, refer to
:doc:`setup`.

.. _payroll/l10n_be/configuration/structures:

Salary structures
=================

The Belgian employees use the :guilabel:`Belgium Pay` structure type, whose default structure is
:guilabel:`Monthly Pay (BE)`. The other structures of this type are used for specific payments:

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Structure
     - Usage
   * - Monthly Pay (BE)
     - Monthly salary, including the December holiday pay balance and the eco-vouchers. See
       :doc:`payslip`.
   * - Double Holidays (BE)
     - Double holiday pay. See :ref:`payroll/l10n_be/double_holiday_pay`.
   * - 13th Month (BE)
     - Thirteenth month. See :ref:`belgium_payroll/end_of_year_bonus`.
   * - Termination Fees (BE), Termination Holidays N (BE), Termination Holidays N-1 (BE)
     - Departure of an employee. See :doc:`departure`.
   * - Advance Pay (BE)
     - Salary advance, recovered on the next monthly payslips.
   * - CCT90 (BE)
     - Non-recurring result-related bonus (collective labor agreement 90).
   * - Warrants (BE)
     - Warrants granted to the employee.
   * - Profit Sharing Bonus (BE)
     - Profit sharing bonus.

The salary rules of these structures are available in :menuselection:`Payroll app --> Configuration
--> Salary --> Rules`, and the legal amounts and rates they use (thresholds, ceilings, tax scales)
in :menuselection:`Payroll app --> Configuration --> Salary --> Rule Parameters`, with one value per
validity date.

.. seealso::
   - :doc:`../../salaries`
   - :doc:`../../salary_rules`

.. _payroll/l10n_be/configuration/benefits:

Benefits
========

Navigate to :menuselection:`Payroll app --> Configuration --> Salary --> Benefits` to see the
benefits that can be granted to the employees (company car, meal vouchers, lump sum allowances,
insurances, etc.). Each benefit is linked to its salary rules and to a field of the employee form:

- Archiving a benefit hides its field on the employee form and archives its salary rules.
  Unarchiving it shows the field and activates the rules again.
- Some secondary benefits are archived at installation (for example, *Temporary Car*, *Company
  Bike*, and the *Lump Sum Allowance* benefits). Activate the ones the company grants.
- A benefit linked to :guilabel:`Joint Committees` is activated with the first of these joint
  committees.
- With the **Salary Configurator (Belgium)** module, the benefits marked as configurable are
  proposed to the candidates and employees in the salary configurator.

.. _payroll/l10n_be/configuration/premium-pay:

Premium pay
===========

The Belgian payroll provides legal premium pays (*Premium Pay Night*, *Premium Pay Sunday*,
*Premium Pay Holiday*, *Premium Pay Team*, *Premium Pay Continuous Team*, and *Premium Pay
Miscellaneous*), paid by the *Premium Pay* salary rules of the monthly structure. To grant an extra
amount on top of the legal rate of one of them, create a custom premium pay in
:menuselection:`Payroll app --> Configuration --> Salary --> Premium Pay`. The night and team work
premiums also feed the withholding tax exemptions declared in the 274.XX sheets (see
:doc:`tax_declarations`).

.. _payroll/l10n_be/configuration/salary-configurator:

Salary configurator
===================

With the **Salary Configurator (Belgium)** module, the offers (:menuselection:`Payroll app -->
Configuration --> Salary Package Configurator --> Offers`, or from the **Recruitment** app) propose
the Belgian benefits: company car or bike (existing or new vehicle, temporary car), public
transport, mobility budget, meal vouchers, phone and internet subscriptions, insurances, etc. The
candidate fills in the Belgian personal information needed for the payroll (NISS, marital status,
spouse professional situation, dependent people, seniority at hiring).

On the offer, the seniority of the candidate and the salary scale are used to warn when the
proposed wage is below the minimum wage of the scale.

.. seealso::
   - :doc:`../../contracts`
   - :doc:`../../../recruitment/offer_job_positions`
