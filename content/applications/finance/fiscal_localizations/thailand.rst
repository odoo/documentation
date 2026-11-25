========
Thailand
========

.. _localizations/thailand/modules:

Modules
=======

The following modules are :ref:`installed <general/install>` automatically with the Thai
localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Thailand - Accounting`
     - `l10n_th`
     - Default :ref:`fiscal localization package <fiscal_localizations/packages>`, complete with
       the Thai chart of accounts and taxes.
   * - :guilabel:`Thailand - Accounting Reports`
     - `l10n_th_reports`
     - Thailand-specific report exports for RD Prep, the sales and purchase tax reports, and the
       P.N.D. 3 and 53 withholding tax reports.

.. note::
   In some cases, such as when upgrading to a version with additional modules, it is possible that
   modules may not be installed automatically. Any missing modules can be manually :doc:`installed
   <../../general/apps_modules>`.

.. _localizations/thailand/specifics:

Localization overview
=====================

The Thai localization package ensures compliance with Thailand's fiscal and accounting
regulations. It includes:

- A predefined :ref:`chart of accounts <accounting/get_started/coa>` tailored to Thai standards.
- Default :ref:`taxes <localizations/thailand/taxes>`, including value-added taxes (VAT) and
  withholding taxes (WHT).
- :ref:`Fiscal positions <localizations/thailand/fiscal_positions>`: automated tax mapping for
  domestic and foreign customers and vendors.
- :ref:`Tax invoices <localizations/thailand/tax_invoice>` and receipt/tax invoices generated
  automatically when VAT becomes due.
- :ref:`Withholding tax <localizations/thailand/withholding_tax>` management and
  :ref:`withholding tax certificates (50 Tawi) <localizations/thailand/reports/50tawi>`.
- :ref:`Tax reports <localizations/thailand/tax_reports>` that can be exported for e-Filing with
  the Revenue Department.
- :ref:`PromptPay QR codes <localizations/thailand/promptpay>` on invoices.

.. _localizations/thailand/taxes:

Taxes
-----

The following :doc:`taxes <../accounting/taxes>` are available by default with the Thai
localization package and are used to generate the :ref:`tax reports
<localizations/thailand/tax_reports>`.

.. tip::
   Some taxes are archived by default. To use an archived tax, go to :menuselection:`Accounting -->
   Configuration --> Taxes`, filter on :guilabel:`Inactive`, open the tax, and enable it.

.. _localizations/thailand/taxes/vat:

VAT
~~~

VAT on goods (:guilabel:`7%`) is due when the invoice is confirmed, while VAT on services
(:guilabel:`7% S`) is due when the payment is reconciled. The :guilabel:`7% RC` tax, used for the
P.P. 36 reverse charge on services purchased from abroad, is archived by default.

The following taxes are active by default with the Thai localization:

.. list-table::
   :header-rows: 1

   * - Tax name
     - Description
     - Tax type
   * - :guilabel:`7%`
     - :guilabel:`Output VAT 7%`
     - Sales
   * - :guilabel:`7%`
     - :guilabel:`Input VAT 7%`
     - Purchases
   * - :guilabel:`7% S`
     - :guilabel:`Output VAT 7% (Services)`
     - Sales
   * - :guilabel:`7% S`
     - :guilabel:`Input VAT 7% (Services)`
     - Purchases
   * - :guilabel:`0%`
     - :guilabel:`Output VAT 0%`
     - Sales
   * - :guilabel:`0%`
     - :guilabel:`Input VAT 0%`
     - Purchases
   * - :guilabel:`EXEMPT`
     - :guilabel:`Output VAT Exempt`
     - Sales
   * - :guilabel:`EXEMPT`
     - :guilabel:`Input VAT Exempt`
     - Purchases
   * - :guilabel:`7% ND`
     - :guilabel:`Undeductible Input VAT`
     - Purchases

.. _localizations/thailand/taxes/wht:

Withholding taxes
~~~~~~~~~~~~~~~~~

:doc:`Withholding taxes <../accounting/taxes/retention>` apply to payments where tax must be
deducted at the source by the payer. Their names show the rate, `WH`, and a short code for the
type of income (for example, :guilabel:`3% WH C SERV` for services):

- `WH C` taxes apply to payments to **companies** and are reported in the :ref:`P.N.D. 53
  <localizations/thailand/reports/pnd>`.
- `WH I` taxes apply to payments to **individuals** and are reported in the :ref:`P.N.D. 3
  <localizations/thailand/reports/pnd>`, except :guilabel:`3% WH I COMM`, which falls under the
  P.N.D. 1 and is not included in the P.N.D. 3 report.
- `WH` taxes without `C` or `I` are sales taxes for amounts withheld by customers
  (:guilabel:`WHT Creditable`).

.. tabs::

   .. tab:: Companies (P.N.D. 53)

      .. list-table::
         :header-rows: 1

         * - Tax name
           - Description
         * - :guilabel:`3% WH C SERV`
           - :guilabel:`WHT 3% (P.N.D. 53) Services`
         * - :guilabel:`3% WH C HIRE`
           - :guilabel:`WHT 3% (P.N.D. 53) Hire of Work`
         * - :guilabel:`5% WH C RENT`
           - :guilabel:`WHT 5% (P.N.D. 53) Rentals`
         * - :guilabel:`1% WH C TRAN`
           - :guilabel:`WHT 1% (P.N.D. 53) Transport/Logistics`
         * - :guilabel:`2% WH C ADVT`
           - :guilabel:`WHT 2% (P.N.D. 53) Advertising`
         * - :guilabel:`3% WH C PROF`
           - :guilabel:`WHT 3% (P.N.D. 53) Professional`
         * - :guilabel:`3% WH C CONT`
           - :guilabel:`WHT 3% (P.N.D. 53) Contract`
         * - :guilabel:`3% WH C COMM`
           - :guilabel:`WHT 3% (P.N.D. 53) Service Commission / Brokerage`
         * - :guilabel:`1% WH C INSR`
           - :guilabel:`WHT 1% (P.N.D. 53) Non-Life Insurance`

   .. tab:: Individuals (P.N.D. 3)

      .. list-table::
         :header-rows: 1

         * - Tax name
           - Description
         * - :guilabel:`3% WH I SERV`
           - :guilabel:`WHT 3% (P.N.D. 3) Services`
         * - :guilabel:`3% WH I HIRE`
           - :guilabel:`WHT 3% (P.N.D. 3) Hire of Work`
         * - :guilabel:`5% WH I RENT`
           - :guilabel:`WHT 5% (P.N.D. 3) Rentals`
         * - :guilabel:`2% WH I ADVT`
           - :guilabel:`WHT 2% (P.N.D. 3) Advertising Fees`
         * - :guilabel:`3% WH I PROF`
           - :guilabel:`WHT 3% (P.N.D. 3) Professional Fees (Doctors, Lawyers, Engineers)`
         * - :guilabel:`3% WH I CONT`
           - :guilabel:`WHT 3% (P.N.D. 3) Contract`
         * - :guilabel:`3% WH I COMM`
           - :guilabel:`WHT 3% (P.N.D. 1) Commission / Brokerage`

   .. tab:: Withheld by customers

      .. list-table::
         :header-rows: 1

         * - Tax name
           - Description
         * - :guilabel:`3% WH SERV`
           - :guilabel:`WHT Creditable - Services / Hire of Work`
         * - :guilabel:`5% WH RENT`
           - :guilabel:`WHT Creditable - Rentals`
         * - :guilabel:`1% WH TRAN`
           - :guilabel:`WHT Creditable - Transportation`
         * - :guilabel:`2% WH ADVT`
           - :guilabel:`WHT Creditable - Advertising`
         * - :guilabel:`3% WH PROF`
           - :guilabel:`WHT Creditable - Professional Fees`
         * - :guilabel:`3% WH COMM`
           - :guilabel:`WHT Creditable - Commission / Brokerage`
         * - :guilabel:`1% WH INSR`
           - :guilabel:`WHT Creditable - Non-Life Insurance`

Other withholding taxes, such as those for interest, royalties, dividends, prizes, or foreign
remittances (P.N.D. 54, for example), are available but archived by default.

.. _localizations/thailand/income_tax_type:

Income tax type (under Section 40)
**********************************

Income tax types are required to generate :ref:`withholding tax certificates (50 Tawi)
<localizations/thailand/reports/50tawi>` and :ref:`P.N.D. 3 & 53 reports
<localizations/thailand/reports/pnd>`, and to ensure compliance with regulatory requirements.

The income tax type is already set on the default withholding taxes. It is required on any tax
with the :guilabel:`Purchase` tax type and the :guilabel:`Withhold` option enabled. To configure
it, go to :menuselection:`Accounting --> Configuration --> Taxes`, open the tax, and select the
appropriate :guilabel:`Income Tax Type`. Select :guilabel:`Not Applicable` to exclude the tax from
the 50 Tawi certificate.

.. _localizations/thailand/fiscal_positions:

Fiscal positions
----------------

The following :doc:`fiscal positions <../accounting/taxes/fiscal_positions>` are available by
default to map taxes automatically depending on the customer or vendor:

- :guilabel:`Domestic Company`: for companies located in Thailand.
- :guilabel:`Domestic Individual`: for individuals located in Thailand.
- :guilabel:`Foreign Entity`: for companies located outside Thailand.
- :guilabel:`Foreign Individual`: for individuals located outside Thailand.
- :guilabel:`Government Entity`: for Thai government agencies and state enterprises.

Contacts in Thailand use the :guilabel:`Domestic Company` fiscal position by default if their
:ref:`tax ID <localizations/thailand/tax_id>` starts with `0`, and the :guilabel:`Domestic
Individual` fiscal position otherwise. Contacts outside Thailand use the :guilabel:`Foreign Entity`
fiscal position by default.

.. note::
   The :guilabel:`Government Entity` and :guilabel:`Foreign Individual` fiscal positions are not
   applied automatically. Set them manually in the :guilabel:`Fiscal Position` field of the
   contact's :guilabel:`Sales & Purchase` tab.

.. _localizations/thailand/company-contacts:

Company and contacts
====================

The Thai localization uses specific fields on the company and contact records to generate tax
invoices, Revenue Department reports, and submission files.

.. note::
   The :guilabel:`Company Type`, :guilabel:`Title`, and :guilabel:`Branch Code` fields, and the
   identification of the type of contact from the tax ID, are only available for contacts with an
   address in Thailand.

.. _localizations/thailand/tax_id:

Tax ID and contact type
-----------------------

Enter the 13-digit tax identification number in the :guilabel:`Tax ID` field. Odoo uses it to
identify the type of contact:

- If the tax ID starts with `0`, the contact is a company, and the :guilabel:`Company Type` field
  appears. Select :guilabel:`Company Limited`, :guilabel:`Public Company Limited`,
  :guilabel:`Limited Partnership`, :guilabel:`Foundation`, :guilabel:`Association`,
  :guilabel:`Joint Venture`, or :guilabel:`Others`.
- Otherwise, the contact is an individual, and the :guilabel:`Title` field appears. Select
  :guilabel:`Khun`, :guilabel:`Mr.`, :guilabel:`Ms.`, or :guilabel:`Mrs.`.

If no tax ID is entered, a new contact is an individual by default.

.. _localizations/thailand/address:

Address
-------

For contacts in Thailand, the address follows the Thai format:

- :guilabel:`Building/Village Room no. Floor`
- :guilabel:`House no. Moo Soi Yaek Road`
- :guilabel:`Sub-district District`
- :guilabel:`Province` and :guilabel:`ZIP`

.. _localizations/thailand/branch_code:

Branch code
-----------

The branch code is used in Revenue Department reports and submission files. It can be set on the
company record and on any company contact in the :doc:`/applications/essentials/contacts` app.

To add a branch code, open the company's contact form and click the :icon:`add` :guilabel:`(plus)`
icon next to the :guilabel:`Tax ID` field, and select :guilabel:`Branch Code`.

- If the company is a branch, enter its branch number in the :guilabel:`Branch Code` field.
- If the company is the headquarters, enter `00000` in the :guilabel:`Branch Code` field or leave
  it blank.

.. _localizations/thailand/vat_registered:

VAT registered
--------------

To generate :ref:`tax invoices <localizations/thailand/tax_invoice>`, the company must be
registered for VAT. To do so, go to the :guilabel:`Settings` app, scroll down to the
:guilabel:`Companies` section, and click :guilabel:`Update Info`. On the company form, enable the
:guilabel:`VAT Registered` checkbox.

.. _localizations/thailand/accounting:

Accounting
==========

.. _localizations/thailand/tax_invoice:

Tax invoice
-----------

A tax invoice is generated automatically, with its own numbering sequence, when VAT becomes due:

- **Goods** (:guilabel:`7%` tax): a tax invoice (for example, `TINV/2026/00001`) is generated
  when the customer invoice is confirmed.
- **Services** (:guilabel:`7% S` tax): a receipt/tax invoice (for example, `RCT/2026/00001`) is
  generated when the payment is reconciled, as VAT on services is due upon payment.

.. _localizations/thailand/tax_invoice/configuration:

Configuration
~~~~~~~~~~~~~

To generate tax invoices, the company must be :ref:`registered for VAT
<localizations/thailand/vat_registered>`.

.. _localizations/thailand/tax_invoice/goods:

Tax invoice for goods
~~~~~~~~~~~~~~~~~~~~~

To generate a tax invoice for goods, follow these steps:

#. :ref:`Create an invoice <accounting/invoice/creation>` with the :guilabel:`7%` tax on the
   invoice lines.
#. Click :guilabel:`Confirm`. The :guilabel:`Tax Invoice` tab appears on the invoice and lists the
   tax invoice number, total amount, and VAT amount.
#. In the :guilabel:`Tax Invoice` tab, click :guilabel:`Print Tax Invoice` to download the tax
   invoice as a `PDF` file.

.. _localizations/thailand/tax_invoice/services:

Receipt/tax invoice for services
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To generate a receipt or tax invoice for services, follow these steps:

#. :ref:`Create an invoice <accounting/invoice/creation>` with the :guilabel:`7% S` tax on the
   invoice lines, then click :guilabel:`Confirm`. No tax invoice is generated yet.
#. Click :guilabel:`Pay`, fill in the payment details, and click :guilabel:`Create Payment`. The
   payment is reconciled, and the :guilabel:`Tax Invoice` tab appears on the invoice. It lists
   the receipt/tax invoice number and the related cash basis entry in the :guilabel:`Reference`
   column.
#. In the :guilabel:`Tax Invoice` tab of the invoice, click :guilabel:`Print Tax Invoice` to
   download the receipt/tax invoice as a `PDF` file.

.. note::
   The :guilabel:`Print` button at the top of the invoice prints the regular (commercial) invoice,
   not the tax invoice.

.. _localizations/thailand/tax_invoice/partial:

Partial payments
~~~~~~~~~~~~~~~~

When a services invoice is paid in several payments, a separate receipt/tax invoice is generated
for each payment, with its own number (for example, `RCT/2026/00001` and `RCT/2026/00002`). Each
receipt/tax invoice includes only the VAT related to its payment. The printed document shows the
amount of the payment out of the invoice total (for example, *Partially Paid: 5,000.00 /
10,700.00*) and the remaining :guilabel:`Amount Due`.

.. _localizations/thailand/tax_invoice/cancellation:

Reset to draft and cancellations
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

If the customer invoice is reset to draft or cancelled, its tax invoices are also set to draft or
cancelled and keep their numbers.

A receipt/tax invoice for services can also be cancelled without cancelling the customer invoice,
in one of the following ways:

- Unreconcile the payment from the invoice.
- Open the related cash basis entry from the :guilabel:`Reference` column of the
  :guilabel:`Tax Invoice` tab, click :guilabel:`Reverse Entry`, then click :guilabel:`Reverse`.

The receipt/tax invoice's status changes to :guilabel:`Cancelled`. When a new payment is
reconciled, a new receipt/tax invoice is generated with a new number (for example,
`RCT/2026/00005`).

.. _localizations/thailand/withholding_tax:

Withholding tax
---------------

.. _localizations/thailand/withholding_tax/payment:

Payment workflow
~~~~~~~~~~~~~~~~

To pay a vendor bill that includes a :ref:`withholding tax <localizations/thailand/taxes/wht>`,
click :guilabel:`Pay` on the bill, select one of the following options, then click
:guilabel:`Create Payment`:

- :guilabel:`Withhold and Pay`: registers the withholding and the payment at the same time.
- :guilabel:`Withhold Only`: registers only the withholding. The remaining amount can be paid
  later.
- :guilabel:`Payment Only`: registers only the payment, without the withholding.

.. important::
   :guilabel:`Payment Only` is selected by default. Select :guilabel:`Withhold and Pay` or
   :guilabel:`Withhold Only` to register the withholding tax.

.. _localizations/thailand/withholding_tax/conditions:

Withholding conditions
~~~~~~~~~~~~~~~~~~~~~~

When withholding tax, select how the tax is paid in the :guilabel:`Withholding Condition` field of
the :guilabel:`Pay` window. The options match the conditions printed on the :ref:`50 Tawi
certificate <localizations/thailand/reports/50tawi>`:

- :guilabel:`Withhold at source`: the tax is deducted from the amount paid to the payee.
- :guilabel:`Paid by payer (Forever/Gross-up)`: the payer pays the tax on behalf of the payee for
  every payment.
- :guilabel:`Paid by payer (One-time)`: the payer pays the tax on behalf of the payee for this
  payment only.

.. _localizations/thailand/reports/50tawi:

Withholding tax certificate (50 Tawi)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The **50 Tawi**, or *Withholding Tax Certificate*, is a certificate issued by a payer to a payee
as official proof that tax has been withheld from a payment for remittance to the Revenue
Department.

To generate a 50 Tawi certificate as a `PDF` file, go to :menuselection:`Accounting --> Vendors
--> Payments`, open the payment subject to withholding tax, and click :guilabel:`Print 50 Tawi`.

To generate the certificates of several payments at once, follow these steps:

#. Go to :menuselection:`Accounting --> Vendors --> Payments` and select the payments.
#. Click :icon:`settings` :guilabel:`Actions`, then select :guilabel:`Thailand: Print 50 tawi`.

This downloads a :file:`50_Tawi_Reports.zip` file that contains one `PDF` certificate per
payment.

.. _localizations/thailand/tax_reports:

Tax reports
-----------

The relevant VAT and withholding tax (WHT) reports can be generated and exported as `CSV` files
compatible with RD Prep, the `Thai Revenue Department's official software
<https://efiling.rd.go.th/rd-cms/>`_ used to format tax data for e-Filing.

.. _localizations/thailand/reports/pp30:

P.P. 30 - VAT report
~~~~~~~~~~~~~~~~~~~~

The **P.P. 30** is a monthly value-added tax (VAT) return report required by the Revenue
Department of Thailand. It summarizes the output and input VAT for the period.

To export the P.P. 30 report in `CSV` format for RD Prep, follow these steps:

#. Go to :menuselection:`Accounting --> Reporting --> Tax Report`, click :icon:`book`
   :guilabel:`Report`, and select :guilabel:`P.P. 30 - VAT Report (TH)`.
#. Filter by the appropriate date or date range.
#. Click the :icon:`settings` :guilabel:`(gear)` icon and select :guilabel:`Export for RD Prep
   (CSV)`.

The P.P. 30 report follows the structure of the official form, with the :guilabel:`Output Tax`,
:guilabel:`Input Tax`, :guilabel:`Value Added Tax`, and :guilabel:`Net Tax` sections.

.. _localizations/thailand/reports/sales_purchase:

Sales and purchase tax reports
******************************

The sales and purchase tax reports detail all input and output VAT transactions for a specific
period. VAT-registered businesses must keep these reports as compliance documents and present
them to the Revenue Department during tax audits.

To export the sales and purchase tax reports as `XLSX` files, follow these steps:

#. Open the :ref:`P.P. 30 - VAT report <localizations/thailand/reports/pp30>`.
#. Filter by the appropriate month.
#. Click the :icon:`settings` :guilabel:`(gear)` icon and select :guilabel:`Sales Tax Report (xlsx)`
   or :guilabel:`Purchase Tax Report (xlsx)`.

.. _localizations/thailand/reports/pnd:

P.N.D. 3 & 53 - WHT report
~~~~~~~~~~~~~~~~~~~~~~~~~~

The **P.N.D. 3** and **P.N.D. 53** reports list all transactions within the period that are
subject to income tax withholding on vendor bills. This applies when a company pays for services
(such as rental, hiring, transportation, insurance, management fees, or consulting) and must
withhold personal (P.N.D. 3) or corporate (P.N.D. 53) income tax.

To access them, go to :menuselection:`Accounting --> Reporting --> Tax Report`, click
:icon:`book` :guilabel:`Report`, and select :guilabel:`P.N.D. 3 & 53 - WHT Report (TH)`.

To export the P.N.D. 3 or P.N.D. 53 report in `CSV` format for RD Prep, follow these steps:

#. Filter by the appropriate month.
#. Click the :icon:`settings` :guilabel:`(gear)` icon and select :guilabel:`PND 3 - Export for RD
   Prep (CSV)` or :guilabel:`PND 53 - Export for RD Prep (CSV)`.

This generates the :file:`Tax Report PND 3.csv` or :file:`Tax Report PND 53.csv` file, which
lists all vendor bill lines with the applicable withholding tax.

.. _localizations/thailand/promptpay:

PromptPay QR code
-----------------

A PromptPay QR code can be added to customer invoices so customers can pay with any
PromptPay-supported banking or e-wallet app.

.. _localizations/thailand/promptpay-configuration:

Configuration
~~~~~~~~~~~~~

To enable PromptPay QR codes on invoices, go to :menuselection:`Accounting --> Configuration -->
Settings`. In the :guilabel:`Customer Payments` section, enable the :guilabel:`PromptPay QR Code`
setting, then click :guilabel:`Save`.

Then, configure the bank account:

#. Go to :menuselection:`Accounting --> Configuration --> Journals` and open the journal linked to
   the relevant bank account.
#. Under the :guilabel:`Journal Entries` tab, fill in the :guilabel:`Bank Account Number`:

   - For an existing account: hover over the account number and click the
     :icon:`arrow_forward` :guilabel:`(Internal link)` icon.
   - For a new account: type the account number and click :guilabel:`Create`.

#. In the :guilabel:`Bank Information` tab, make sure the :guilabel:`Country` is set to `Thailand`.
#. Open the :guilabel:`Payment QR Settings` tab and select the :guilabel:`Account Identifier
   Type`:

   - :guilabel:`Mobile Number`: the 10-digit mobile number registered with PromptPay, e.g.,
     `0812345678`.
   - :guilabel:`Merchant Tax ID`: the 13-digit Tax ID registered with PromptPay.
   - :guilabel:`Ewallet ID`: the e-wallet ID registered with PromptPay.

#. Enter the corresponding :guilabel:`Identifier Value`.
#. To include the invoice reference in the QR code, enable :guilabel:`Include Reference`.
#. Click :guilabel:`Trust Bank Account` to mark the bank account as trusted. Invoices using an
   untrusted bank account cannot be confirmed.

.. note::
   The :guilabel:`Payment QR Settings` tab is only visible once the :guilabel:`PromptPay QR Code`
   setting is enabled (:menuselection:`Accounting --> Settings`) and the bank account's
   :guilabel:`Country` is Thailand.

.. seealso::
   :doc:`../accounting/bank`

.. _localizations/thailand/issue-qr-invoice:

Issue QR code invoice
~~~~~~~~~~~~~~~~~~~~~

#. Create a customer invoice in :guilabel:`THB` currency.
#. Open the :guilabel:`Other Info` tab, set the :guilabel:`Recipient Bank` to the account with
   :ref:`PromptPay configured <localizations/thailand/promptpay-configuration>`, and set the
   :guilabel:`Payment QR-code` field to :guilabel:`PromptPay QR Code`.
#. Confirm the invoice, then click :guilabel:`Print` or :guilabel:`Send`. The QR code is
   displayed on the invoice PDF, below the payment communication.

.. note::
   The QR code is only displayed if:

   - the invoice is in :guilabel:`THB`;
   - the invoice has an amount due (no QR code is printed on fully paid invoices);
   - the printed document is the invoice. The QR code does not appear on
     :ref:`tax invoices or receipts <localizations/thailand/tax_invoice>`.
