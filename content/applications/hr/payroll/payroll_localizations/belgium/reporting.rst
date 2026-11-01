================
Social reporting
================

This page covers the legal social documents generated from the payroll data. They are available
under :menuselection:`Payroll app --> Reporting --> Belgium`, and are computed from the validated
and paid payslips.

.. _payroll/l10n_be/individual_accounts:

Individual accounts
===================

The *individual account* gives, for each worker and for a calendar year, a detailed overview of the
remuneration (earnings, social security contributions, withholding taxes, etc.) and of the working
days, per pay period. It also contains the administrative data related to the remuneration.

Content of the individual account
---------------------------------

The individual account must include the following details, determined by Royal Decree:

- *Employer identification*: Name, address, :abbr:`ONSS (National Social Security Office)` number,
  joint committee, holiday fund of the workers, insurer of the work accidents, approved social
  secretariat, and the related affiliation numbers.
- *Worker identification*: Name, address, date of birth, sex, tax status, type of employment
  contract, job title, professional qualification, workplace, start and end dates of the employment,
  national number, salary, and payment frequency.
- *Remuneration, per pay period*: Number of working days and hours, days of interruption of the work
  and their reason (illness, holidays, public holidays, etc.), all the components of the
  remuneration (fixed and variable salary, bonuses, benefits in kind, meal vouchers, eco-vouchers,
  holiday pay, indemnities, etc.), gross amount, social and tax deductions, net amount paid, and the
  other payments made by the employer (expense reimbursements, allowances, etc.).
- *Totals per quarter and per year*: Working days, days of interruption, remuneration subject to
  social security contributions, employee contributions, taxable remuneration, and withholding
  taxes.

The individual account only contains the payments registered in Odoo: make sure that the year-end
bonuses, holiday pay, :ref:`eco-vouchers <payroll/l10n_be/eco_vouchers>`, and travel expenses of the
year are paid through payslips.

Storage and communication
-------------------------

The employer keeps the individual accounts for five years after the closing of the account, at the
address registered at the ONSS, at a workplace, at the registered office, or at the approved social
secretariat.

Each worker must receive a copy of their individual account:

- *During employment*: Before March 1 of the following year.
- *At the end of employment*: Within two months following the end of the quarter in which the
  contract ended.
- *For additional payments after the end of the contract*: Within two months of the payment.

Generate the individual accounts
--------------------------------

#. Navigate to :menuselection:`Payroll app --> Reporting --> Belgium --> Individual Accounts`, and
   click :guilabel:`New`.
#. Select the :guilabel:`Year`. The :guilabel:`Description` is filled in automatically.
#. To list the employees with validated or paid payslips during the year, in the company and its
   branches, click :guilabel:`Populate`.

   .. image:: reporting/individual-accounts.png
      :alt: The individual accounts of a year.

#. To open the list of employees, click the :icon:`group_f` :guilabel:`Eligible Employees` smart
   button.
#. Select the employees, and click :guilabel:`Generate Reports` (followed by the number of selected
   employees).

Odoo generates the PDF files in the background, in batches of 30 employees, so this can take some
time for a large company. Once generated, each file can be downloaded from the :guilabel:`PDF File`
column.

If the **Documents** app is installed, post the generated files to the payroll folder of each
employee:

#. Select the employees.
#. Click the :icon:`settings_f` :guilabel:`Actions` button, and select :guilabel:`Post PDFs`.

The employees can then access the files from their employee portal.

The first page of the PDF file gives the *Employer Information* and the *Employee Information*.

.. image:: reporting/individual-account-03.png
   :alt: The employer and employee information of an individual account.

The next pages detail the worked days and the payslip lines, month by month, split per salary
structure (for example, the monthly pay and the double holiday pay). The last pages give the same
data per quarter, and the totals of the year.

.. image:: reporting/individual-account-04.png
   :alt: The worked days and payslip lines of an individual account, month by month.

.. _payroll/l10n_be/social_balance_sheet:

Social balance sheet
====================

The *social balance sheet* (:dfn:`bilan social / sociale balans`) is a part of the annual accounts
of a company. It describes the workforce, its turnover, and its training during the fiscal year.

Companies that file annual accounts with the :abbr:`NBB (National Bank of Belgium)` include it in
these accounts. Some entities that do not file annual accounts must still file a separate social
balance sheet with the NBB, in particular hospitals and private legal entities employing at least 20
full-time equivalents. Associations and foundations with fewer than 20 full-time equivalents are not
required to complete it. The required model (full or abridged) depends on the size of the entity.

For the models, the rules, and the filing of the social balance sheet, refer to the `National Bank
of Belgium website <https://www.nbb.be>`_.

Content of the social balance sheet
-----------------------------------

The social balance sheet contains:

- *Status of the employed persons*: The average number of workers (full-time, part-time, and
  full-time equivalents), the hours actually worked, and the staff costs during the fiscal year; the
  number of workers at the end of the fiscal year, by type of contract, by sex and level of
  education, and by professional category.
- *Temporary staff*: The temporary staff and the personnel made available to the company.
- *Staff movements*: The entries and exits during the fiscal year, by type of contract, and the
  exits by reason.
- *Training*: The training initiatives for the workers during the fiscal year.

Generate the social balance sheet
---------------------------------

#. Navigate to :menuselection:`Payroll app --> Reporting --> Belgium --> Social Balance Sheet`.
#. Select the :guilabel:`Period` (by default, the previous calendar year) and the
   :guilabel:`Company`. The social balance sheet covers the company and its branches.

.. image:: reporting/social-balance-sheet-01.png
   :alt: The Social Balance Sheet dialog.

The dialog offers the following buttons:

- :guilabel:`Export to PDF`: Generates the social balance sheet as a PDF file, which is then
  available for download in the dialog. The figures are split by sex and by working schedule
  (full-time, part-time, and full-time equivalents), with the total of the previous fiscal year when
  available.
- :guilabel:`Export to XLSX`: Downloads the same data as a spreadsheet, with the codes of the NBB
  model, to import it into the software used to prepare the annual accounts.
- :guilabel:`Validate`: When the **Documents** app is installed, saves the PDF file (if generated)
  and the spreadsheet in the folder of the payroll managers in the **Documents** app, then closes
  the dialog.

.. image:: reporting/social-balance-sheet-02.png
   :alt: The status of the employed persons in the social balance sheet.

.. note::
   When the **Accounting** app is installed with the Belgian accounting reports, the XBRL export of
   the annual accounts (:menuselection:`Accounting app --> Reporting --> Statement Reports -->
   Annual Statements`, then :guilabel:`XBRL`) includes the social balance sheet computed from the
   payroll data of the fiscal year.

Some data does not come from the payroll, such as the temporary staff costs and the training
initiatives. Complete it manually in the annual accounts.

.. _payroll/l10n_be/social_security_certificate:

Social security certificate
===========================

The *social security certificate* details all the social charges paid by the employees and the
employer during a period, per type of remuneration (monthly pay, double holiday pay, year-end bonus,
termination fees, students, benefits in kind, etc.). It is useful for audit companies, and to check
that the declared amounts match the accounting entries.

Navigate to :menuselection:`Payroll app --> Reporting --> Belgium --> Social Security Certificate`,
and fill in the following fields:

- :guilabel:`Period`: The period the certificate covers. By default, the previous calendar year.
- :guilabel:`Company`: The company of the certificate.
- :guilabel:`Aggregation Level`: :guilabel:`Whole Company`, :guilabel:`By Department`, or
  :guilabel:`By Employee`.

.. image:: reporting/social-security-certificate-01.png
   :alt: The Social Security Certificate dialog.

To generate a printable version of the certificate, click :guilabel:`Export to PDF`. To generate a
spreadsheet with the same data, click :guilabel:`Export to XLSX`. The generated files are available
for download in the dialog. The amounts are split between white-collar employees and blue-collar
workers.

When the **Documents** app is installed, click :guilabel:`Validate` to save the generated files in
the **Documents** app, in the folder of the payroll managers.

.. image:: reporting/social-security-certificate-02.png
   :alt: The amounts of a social security certificate.
