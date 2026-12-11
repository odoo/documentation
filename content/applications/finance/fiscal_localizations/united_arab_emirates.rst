====================
United Arab Emirates
====================

.. _localizations/uae/modules:

Modules
=======

The following modules are automatically installed with the Emirati localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`United Arab Emirates - Accounting`
     - `l10n_ae`
     - Default :doc:`fiscal localization package </applications/finance/fiscal_localizations>`.
       Includes all accounts, taxes, and reports.
   * - :guilabel:`United Arab Emirates - Corporate Tax Report`
     - `l10n_ae_corporate_tax_report`
     - Adds the Corporate Tax report.
   * - :guilabel:`United Arab Emirates - Accounting Reports`
     - `l10n_ae_reports`
     - Accounting reports for UAE.

Additionally, the following modules are available but must be manually :doc:`installed
</applications/general/apps_modules>`.

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`United Arab Emirates - Payroll`
     - `l10n_ae_hr_payroll`
     - Includes the necessary rules for United Arab Emirates payroll.
   * - :guilabel:`United Arab Emirates - Payroll with Accounting`
     - `l10n_ae_hr_payroll_account`
     - Contains the necessary accounting data for the payroll rules.
   * - :guilabel:`United Arab Emirates - UBL PINT`
     - `l10n_ae_ubl_pint`
     - Generates documents in the UBL XML PINT AE format and adds the United Arab Emirates-specific
       fields on contacts, products, taxes, invoices and invoice lines.

.. seealso::
   :doc:`United Arab Emirates Payroll localization documentation
   <../../hr/payroll/payroll_localizations/united_arab_emirates>`

.. _localizations/uae/overview:

Localization overview
=====================

The Emirati localization package ensures compliance with the Emirati fiscal and accounting
regulations. It includes tools for managing taxes, fiscal positions, reporting, and a predefined
chart of accounts tailored to the United Arab Emirates' standards.

- :doc:`Chart of accounts <../accounting/get_started/chart_of_accounts>`: a predefined structure
  tailored to Emirati accounting standards.
- :ref:`Taxes <localizations/uae/taxes>`: pre-configured tax rates, including standard VAT,
  zero-rated, exempt, and reverse charge taxes for each emirate.
- :ref:`Fiscal positions <localizations/uae/fiscal-positions>`: automated tax adjustments based on
  the emirate or country of the customer.
- :ref:`Electronic document solution <localizations/uae/edi>`: integration with PINT AE to meet
  electronic document regulations.

.. _localizations/uae/chart-of-accounts:

Chart of accounts
-----------------

The :doc:`chart of accounts <../accounting/get_started/chart_of_accounts>` automatically maps
accounts to their corresponding taxes, default accounts payable, and accounts receivable fields.

.. important::
   It is advised to **keep the accounts below active**, as they are used as transitory accounts by
   Odoo or are specific to the UAE localization package.

   .. list-table::
      :header-rows: 1

      * - Code
        - Account name
        - Type
      * - 102011
        - Accounts Receivable
        - Receivable
      * - 102012
        - Accounts Receivable (PoS)
        - Receivable
      * - 201002
        - Payables
        - Payable
      * - 101004
        - Bank
        - Bank and Cash
      * - 105001
        - Cash
        - Bank and Cash
      * - 100001
        - Liquidity Transfer
        - Current Assets
      * - 101002
        - Outstanding Receipts
        - Current Assets
      * - 101003
        - Outstanding Payments
        - Current Assets
      * - 104041
        - VAT Input
        - Current Assets
      * - 100103
        - VAT Receivable
        - Receivable
      * - 101001
        - Bank Suspense Account
        - Current Assets
      * - 201017
        - VAT Output
        - Current Liabilities
      * - 202001
        - End of Service Provision
        - Non-current Liabilities
      * - 202003
        - VAT Payable
        - Payable
      * - 999999
        - Undistributed Profits/Losses
        - Current Year Earnings
      * - 400003
        - Basic Salary
        - Expenses
      * - 400004
        - Housing Allowance
        - Expenses
      * - 400005
        - Transportation Allowance
        - Expenses
      * - 400008
        - End Of Service Indemnity
        - Expenses
      * - 400012
        - Staff Other Allowances
        - Expenses

The localization also creates two miscellaneous journals: :guilabel:`Tax Adjustments` (`TA`) and
:guilabel:`IFRS 16` (`IFRS`). Accounts 100101, 100102, and 400070 can only be used in the
:guilabel:`IFRS 16` journal.

.. _localizations/uae/taxes:

Taxes
-----

To access the taxes, go to :menuselection:`Accounting --> Configuration --> Taxes`. Activate,
deactivate, or :doc:`configure <../accounting/taxes>` the taxes relevant to the business by clicking
on them.

The default sales tax of the company depends on the emirate set in its address (for example,
:guilabel:`5% DB` for a company in Dubai). Each emirate has its own 5% sales tax, so that
standard-rated supplies are reported per emirate in the VAT return.

The tax groups (:guilabel:`VAT 5%`, :guilabel:`VAT 0%`, and :guilabel:`VAT Exempted`) are
pre-configured with the **VAT Receivable** (100103) and **VAT Payable** (202003) accounts used by
the tax closing. To review them, enable the :doc:`developer mode <../../general/developer_mode>`
and go to :menuselection:`Accounting --> Configuration --> Tax Groups`.

.. _localizations/uae/einvoice-tax-reporting:

E-invoice line tax reporting
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The tax applied to each invoice line determines how the line is reported in the e-invoice. Each
Odoo tax is converted to one of the PINT AE tax category codes listed below, as set in the tax's
:guilabel:`Tax Category Code` field.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Tax examples
     - Tax category
     - Effect on the e-invoice
   * - 5% DB, 5% AD, 5% S, 5% A, 5% UAQ, 5% RAK, 5% F, 5% T R (sales); 5%, 5% EX (purchases)
     - S: Standard rate
     - The rate sent is 5.00%. The VAT amount of the line is converted to AED.
   * - 0%, 0% EX
     - Z: Zero rate
     - The goods or services are taxed at 0%. The line is reported with a rate of 0%.
   * - 0% Exempt
     - E: Exempt from tax
     - No rate and no VAT amount are sent. An exemption reason is required on the tax.
   * - 5% R C (purchases)
     - AE: VAT Reverse Charge
     - The VAT amount sent for the line is zero; the buyer accounts for the VAT. Requires an
       :ref:`RCM goods type <localizations/uae/rcm>`.
   * - None by default
     - O: Not subject to tax
     - For supplies outside the scope of VAT. Used on :ref:`commercial invoices
       <localizations/uae/commercial-invoice>`, which must not contain tax details. Set this
       category on a dedicated tax.
   * - None by default
     - N: Standard rate additional VAT
     - Indicates that the VAT is calculated on an additional taxable base that is not included in
       the totals of the document.

.. note::
   Taxes that use the :guilabel:`E: Exempt from tax` category must have one of the following
   values in the :guilabel:`Tax Exemption Reason Code` field:

   .. list-table::
      :header-rows: 1
      :stub-columns: 1

      * - Code
        - Description
      * - DL8.46.1
        - Certain financial services
      * - DL8.46.2
        - Supply of residential units (lease or sale)
      * - DL8.46.3
        - Bare land
      * - DL8.46.4
        - Local passenger transport

.. _localizations/uae/rcm:

Reverse charge mechanism (RCM)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The :abbr:`RCM (reverse charge mechanism)` shifts the responsibility for reporting and paying VAT
from the supplier to the buyer. In the UAE, this applies to a limited list of goods. Set the
:guilabel:`RCM Goods Type` in the :guilabel:`FTA` section of the product's :guilabel:`Accounting`
tab, or directly on the invoice line.

A line that uses a reverse charge tax must have an RCM goods type, and the buyer's TRN must be
filled in.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Code
     - Description
   * - DL8.48.8.1
     - Gold and Diamonds
   * - DL8.48.8.2
     - Electronic Devices
   * - DL8.48.3.1
     - Crude or refined oil
   * - DL8.48.3.2
     - Unprocessed or processed natural gas
   * - DL8.48.3.3
     - Pure hydrocarbons

.. _localizations/uae/fiscal-positions:

Fiscal positions
----------------

The localization includes the following :doc:`fiscal positions
<../accounting/taxes/fiscal_positions>`, which are applied automatically based on the customer's
address:

- one fiscal position per emirate (:guilabel:`Dubai`, :guilabel:`Abu Dhabi`, :guilabel:`Sharjah`,
  :guilabel:`Ajman`, :guilabel:`Umm Al Quwain`, :guilabel:`Ras Al-Khaima`, and
  :guilabel:`Fujairah`), which replaces the default sales tax with the 5% sales tax of the
  customer's emirate;
- :guilabel:`Non-UAE`, which replaces the 5% sales tax with the 0% tax for customers outside the
  UAE.

.. _localizations/uae/currency-exchange-rates:

Currency exchange rates
-----------------------

To update the currency exchange rates, go to :menuselection:`Accounting --> Configuration -->
Settings`, scroll down to the :guilabel:`Currencies` section, and enable :guilabel:`Automatic
Currency Rates`. Then, click the :icon:`fa-refresh` (:guilabel:`Update now`) icon next to the
:guilabel:`Next Run` field.

To launch the update automatically at set intervals, change the :guilabel:`Interval` from
:guilabel:`Manually` to the desired frequency.

.. note::
   - By default, the :guilabel:`[AE] Central Bank of the UAE` service is used. Several other
     providers are available under the :guilabel:`Service` field.
   - The :guilabel:`Automatic Currency Rates` setting is only displayed when several currencies are
     active.

When an invoice is in a foreign currency, the e-invoice also includes the exchange rate to AED, the
total including VAT in AED, and the VAT amounts in AED. The PDF invoice shows an additional
:guilabel:`Amount (AED)` column and the :guilabel:`Exchange Rate`.

.. _localizations/uae/edi:

Electronic document solution
----------------------------

.. note::
   The :ref:`United Arab Emirates - UBL PINT <localizations/uae/modules>` module must be installed
   to generate FTA-compliant e-invoices.

The United Arab Emirates is introducing mandatory electronic invoicing for :abbr:`B2B
(business-to-business)` and :abbr:`B2G (business-to-government)` transactions. The system uses the
Peppol network and a decentralized five-corner model: the seller issues the invoice from their
accounting software, and the seller's :abbr:`ASP (Accredited Service Provider)` validates the
invoice and sends it to the buyer's ASP. Then, the buyer's ASP delivers the invoice to the buyer,
and both ASPs report the tax data to the :abbr:`FTA (Federal Tax Authority)`. Only ASPs accredited
by the Ministry of Finance can send and receive documents in this network.

The Emirati localization ensures compliance with the FTA requirements by:

- generating invoices, credit notes, and self-billed invoices as a **UBL XML** file in the **PINT
  AE** format, which is the :abbr:`PINT (Peppol International)` billing model adapted for the
  United Arab Emirates and required by the Ministry of Finance;
- adding the fields required by the PINT AE format on contacts, products, taxes, invoices, and
  invoice lines.

.. important::
   - While Odoo continues to progress through its native ASP accreditation journey in preparation
     for the upcoming mandates, Odoo is not an Accredited Service Provider in the United Arab
     Emirates. Therefore, it does not exchange documents with the Peppol network or the FTA
     directly. Odoo generates a PINT AE-compliant document and hands it to the ASP.
   - A connection to an ASP is required to send electronic documents.You can either use the ClearTax
     module or develop a custom integration with another ASP of your choice. Custom code is subject
     to maintenance fees, and the charges of the ASP apply on top.

.. seealso::
   - `United Arab Emirates Ministry of Finance portal <https://mof.gov.ae/en/about-us/initiatives/einvoicing/>`_
   - `PINT AE Billing <https://docs.peppol.eu/poac/ae/pint-ae/>`_

.. _localizations/uae/e-invoicing:

Electronic invoicing
====================

The UAE localization adds the following to the PDF invoices of a company with a tax ID:

- the word **TAX** in the title of customer invoices and credit notes;
- a :guilabel:`VAT` column and a :guilabel:`VAT Amount` column for each invoice line;
- the :guilabel:`Amount (AED)` column and the :guilabel:`Exchange Rate` for invoices in a foreign
  currency;
- the mention **Supply between United Arab Emirates and** the customer's country, for customers
  located in another :abbr:`GCC (Gulf Cooperation Council)` country.

.. _localizations/uae/product-configuration:

Product configuration
---------------------

The FTA requires specific information to be set on products for an e-invoice to be compliant. To
configure these fields, follow these steps:

#. Go to :menuselection:`Accounting --> Customers --> Products`.
#. Open a product and go to the :guilabel:`Accounting` tab.
#. In the :guilabel:`FTA` section, configure the following fields:

   - :guilabel:`Is Both Good and Service`: Enable this option for products that combine both goods
     and services. If disabled, Odoo uses the :doc:`product type
     <../../inventory_and_mrp/inventory/product_management/configure/type>` set on the product.
   - :guilabel:`RCM Goods Type`: Only for goods subject to the :ref:`reverse charge mechanism
     <localizations/uae/rcm>`. Select a type from the dropdown menu.
   - :guilabel:`HS Code`: The :abbr:`HS (Harmonized System)` code of the product. Only displayed
     for goods, or if :guilabel:`Is Both Good and Service` is enabled.
   - :guilabel:`Service Accounting Code`: The :abbr:`SAC (Service Accounting Code)` of the product.
     Only displayed for services, or if :guilabel:`Is Both Good and Service` is enabled.

These values are copied to the invoice lines while the invoice is in draft.

.. _localizations/uae/hs-sac-codes:

HS and SAC codes
~~~~~~~~~~~~~~~~

Each invoice line is classified with an :guilabel:`Item Type` that determines the code required: an
HS code for *Goods* and a SAC for *Services*. Products that are both *Goods* and *Services* require
both codes.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Item type
     - Code required
   * - Goods (G)
     - HS Code
   * - Services (S)
     - Service Accounting Code
   * - Both (B)
     - HS Code and Service Accounting Code

.. admonition:: Examples of HS codes

   .. list-table::
      :header-rows: 1
      :stub-columns: 1

      * - Level
        - Digits
        - Example
      * - Chapter
        - 2
        - 72: Iron and steel
      * - Heading
        - 4
        - 7214: Other bars and rods of iron or non-alloy steel
      * - Subheading
        - 6
        - 7214.10: Forged
      * - National tariff line
        - 8
        - Used by customs in the country. Refer to the code on the customs documents.

.. note::
   - Odoo only sets the item type of a line if its product has an HS code, a Service Accounting
     Code, or the :guilabel:`Is Both Good and Service` option enabled. Lines without an item type
     (for example, discounts or down payments) do not require any code.
   - The PINT AE rule **IBR-187-AE** does not define a minimum number of digits for HS and SAC
     codes. As of 03/12/2026, the Ministry of Finance has not published an official list of SAC
     values.

.. _localizations/uae/company-contacts:

Company and contacts
--------------------

The following information must be filled in for the company *and* for its customers and vendors.
Go to :menuselection:`Settings --> Users & Companies --> Companies` for the company, and to the
**Contacts** app for customers and vendors.

.. _localizations/uae/tax-identifiers:

Tax identifiers
~~~~~~~~~~~~~~~

- :guilabel:`Tax ID`: the :abbr:`TRN (Tax Registration Number)` of the contact (15 digits).
- :guilabel:`Peppol e-address (EAS)` and :guilabel:`Peppol Endpoint`: in the contact's
  :guilabel:`Accounting` tab, under the :guilabel:`Customer Invoices` section. For contacts located
  in the UAE, Odoo automatically selects the :guilabel:`0235 - UAE Tax Identification Number (TIN)`
  scheme and fills in the endpoint with the first 10 digits of the TRN. If the contact has no TRN,
  select the scheme and enter the 10-digit TIN manually.
- :guilabel:`eInvoice format`: in the same section, select :guilabel:`United Arab Emirates (Peppol
  PINT AE)`. It is selected by default for contacts located in the UAE.

.. important::
   For contacts located *outside* the UAE, the :guilabel:`eInvoice format` defaults to the format
   of their country. Set it to :guilabel:`United Arab Emirates (Peppol PINT AE)` to generate a PINT
   AE e-invoice for them. If they have a Peppol endpoint, enter it with their own scheme.

When sending an invoice, Odoo checks whether the customer is registered on Peppol. Customers that
are not registered (yet) are replaced in the e-invoice by a predefined endpoint, so the invoice is
still reported to the FTA:

- `9900000097` for a **Deemed Supply**, whoever the customer is;
- `9900000099` for an **Exports** invoice to a customer not registered on Peppol;
- `9900000098` for any other customer not registered on Peppol.

.. _localizations/uae/legal-registration:

Legal registration
~~~~~~~~~~~~~~~~~~

The legal registration fields are found under the address on the contact form, and under the
:guilabel:`Company Registry` field on the company form.

- :guilabel:`Registration Identifier Type`: the type of document used to register:
  :guilabel:`Commercial/Trade license`, :guilabel:`Emirates ID`, :guilabel:`Passport`, or
  :guilabel:`Cabinet Decision`.

  - :guilabel:`Authority Name`: if :guilabel:`Commercial/Trade license` is selected, enter the
    authority that issued the license.
  - :guilabel:`Passport Issuing Country`: if :guilabel:`Passport` is selected, enter the country
    that issued the passport.

- :guilabel:`Registration Identifier`: the number of the registration document.

These fields are required:

- on the **company**, for all invoices and credit notes;
- on the **customer**, for :ref:`commercial invoices <localizations/uae/commercial-invoice>`;
- on the **vendor** located in the UAE, for :ref:`self-billed invoices
  <localizations/uae/self-invoice>`.

.. _localizations/uae/invoice-types:

Invoice types
-------------

The :guilabel:`Invoice Type` field, next to the :guilabel:`Journal` field of an invoice, defines
the legal nature of the document. It determines the mandatory fields and whether VAT details appear
on the invoice. By default, Odoo selects :guilabel:`Tax` for customers that are companies, and
:guilabel:`Simplified` for individuals. The type can be changed while the invoice is in draft.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Type
     - Invoice code
     - Credit note code
     - In the e-invoicing system?
     - Subject to VAT?
   * - :ref:`Tax <localizations/uae/tax-invoice>`
     - 380
     - 381
     - Yes (B2B and B2G)
     - Yes
   * - :ref:`Simplified <localizations/uae/simplified-invoice>`
     - None
     - None
     - No: sales to consumers (B2C) are out of scope
     - Yes (VAT shown in the total)
   * - :ref:`Commercial <localizations/uae/commercial-invoice>`
     - 480
     - 81
     - Yes (B2B and B2G)
     - No: not a tax document (non-VAT-registered seller or supply out of the VAT scope)

:ref:`Self-billed invoices <localizations/uae/self-invoice>` do not have an invoice type: they are
always sent as tax invoices, with code 389 for invoices and 261 for credit notes.

.. tip::
   To display the :guilabel:`Item Type`, :guilabel:`HS Code`, :guilabel:`Service Accounting Code`,
   and :guilabel:`RCM Goods Type` columns on the invoice lines, click the
   :icon:`oi-settings-adjust` (:guilabel:`optional columns`) icon and select the columns to
   display.

.. note::
   Some persons and transactions are excluded from e-invoicing by Ministerial Decision No. 243 of
   2025 (Article 4).

.. _localizations/uae/transaction-types:

Transaction types
~~~~~~~~~~~~~~~~~

The :guilabel:`Transaction Type` field is next to the :guilabel:`Invoice Type` field. Select one or
several types describing the nature of the supply, or leave it empty if none applies. The
transaction type is sent to the FTA as a sequence of eight flags, one per type, which Odoo builds
from the selected options.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Transaction type
     - Meaning
     - Additional requirement
   * - Free Trade Zone
     - Supply of goods or services in a free trade zone.
     - Set the :guilabel:`Beneficiary ID` (TRN or TIN of the beneficiary) in the :guilabel:`Other
       Info` tab, under the :guilabel:`FTA` section.
   * - Deemed Supply
     - Supply of goods or services without consideration.
     - No payment means are sent.
   * - Profit Margin Scheme
     - Supply of goods under the profit margin scheme.
     -
   * - Summary
     - Several supplies to the same person within the same calendar month.
     - The invoicing period is sent.
   * - Continuous Supply
     - Goods or services supplied on a recurrent basis.
     -
   * - Disclosed Agent Billing
     - A registered agent supplies on behalf of a principal.
     - Set the :guilabel:`Principal ID` (TRN of the principal) in the :guilabel:`Other Info` tab,
       under the :guilabel:`FTA` section.
   * - Supply through e-commerce
     - Goods or services supplied through e-commerce.
     -
   * - Exports
     - Goods or services supplied outside the UAE.
     - Added automatically to draft invoices when a non-UAE fiscal position applies.

.. note::
   The invoicing period is only sent for **Summary** invoices, or when the invoice's
   :ref:`payment terms <localizations/uae/billing-frequency>` have a billing frequency. When every
   line of the invoice has a start and end date, the period goes from the earliest start date to
   the latest end date. Otherwise, the delivery date, or the invoice date, is used.

.. _localizations/uae/tax-invoice:

Tax invoice
~~~~~~~~~~~

A tax invoice is the standard document for supplies by a VAT-registered seller to a B2B or B2G
customer. It carries VAT details and allows the buyer to recover input VAT. It is sent as a PINT AE
invoice with code 380. Credit notes that correct it use code 381.

Required fields:

- Seller: name, address, TRN (:guilabel:`VAT`), and legal registration identifier with its
  type. The TIN is used as the Peppol endpoint.
- Buyer: name, address, and TRN. The Peppol endpoint is filled in automatically from the TRN.
- Document: invoice number, date, due date, currency, payment means, and the :guilabel:`Transaction
  Type` (leave it empty when no special transaction applies).
- Item classification: HS code for goods and Service Accounting Code for services. Both are
  required for items of type *Both*.
- Reverse charge lines: RCM goods type and the buyer's TRN.

.. _localizations/uae/simplified-invoice:

Simplified tax invoice
~~~~~~~~~~~~~~~~~~~~~~

A simplified tax invoice is a short-form VAT invoice for B2C sales. It has no PINT AE document type
and is **not sent through Peppol**, as supplies to consumers are out of the scope of UAE
e-invoicing. It cannot be used for B2B sales: a supply to a business customer must be e-invoiced as
a tax invoice or commercial invoice. It also cannot be used for reverse charge supplies.

Required content under the VAT law: the words "Tax invoice"; the seller's name, address, and TRN;
the date of issue; a description of the goods and services; the total payable including VAT; and
the VAT amount in AED. The customer's details and a line-by-line breakdown are not mandatory.

.. _localizations/uae/commercial-invoice:

Commercial invoice
~~~~~~~~~~~~~~~~~~

A commercial invoice is the standard document when the seller is not VAT-registered, or when the
supply falls outside the scope of UAE VAT. It does not require tax details or tax registration
information. It is sent with code 480. Credit notes that correct it use code 81.

Required fields:

- Seller: name, address, and legal registration identifier with its type. If the seller has no
  TRN, the TIN is used as the tax identifier.
- Buyer: name, address, :guilabel:`Registration Identifier Type`, and :guilabel:`Registration
  Identifier`. These replace the buyer's TRN, which is not required.
- Document: the same general fields as a tax invoice (number, date, currency, payment means,
  transaction type).
- Lines: quantity, price, and a tax with the :guilabel:`O: Not subject to tax` category. The VAT
  amount in AED and the line amount in AED are not required.

A commercial invoice cannot be combined with the **Deemed Supply**, **Profit Margin Scheme**, or
**Exports** transaction types.

.. _localizations/uae/self-invoice:

Self-billed invoices
~~~~~~~~~~~~~~~~~~~~

In :ref:`self-billing <accounting/vendor_bills/self-billing>`, the customer creates the invoice on
behalf of the supplier from their own data and sends it to the supplier electronically. In the UAE,
a self-billed invoice is always a tax invoice (code 389), and a self-billed credit note is a tax
credit note (code 261). Self-billing of commercial invoices is not allowed.

To issue self-billed invoices, :ref:`configure a self-billing purchase journal
<accounting/vendor_bills/self-billing-config>`: go to :menuselection:`Accounting --> Configuration
--> Journals`, open or create a purchase journal, and enable :guilabel:`Self Billing` in the
:guilabel:`Advanced Settings` tab. A bill is only sent as a self-billed invoice if it is recorded in
such a journal. Bills created in this journal are numbered with a separate sequence for each
vendor.

Then, configure the vendor's contact form:

- :guilabel:`Tax ID`: the vendor's TRN. The :ref:`Peppol endpoint
  <localizations/uae/tax-identifiers>` is filled in automatically.
- :guilabel:`eInvoice format`: :guilabel:`United Arab Emirates (Peppol PINT AE)`.
- :guilabel:`Registration Identifier Type` and :guilabel:`Registration Identifier`: required for
  vendors located in the UAE.

To create a self-billed invoice, follow these steps:

#. Go to :menuselection:`Accounting --> Vendors --> Bills` and click :guilabel:`New`.
#. Select the self-billing journal in the :guilabel:`Journal` field.
#. Select the vendor and add the invoice lines. Each line must have a tax and, depending on its
   item type, an HS code and/or a Service Accounting Code.
#. If applicable, select the :ref:`Transaction Type <localizations/uae/transaction-types>`.
#. Click :guilabel:`Confirm`, then :guilabel:`Send`.

.. note::
   - Self-billed bills do not have a :guilabel:`Bill Type`: they are always sent as tax invoices.
   - The :guilabel:`Send` button is only displayed on confirmed bills recorded in a self-billing
     journal. When sending, Odoo verifies that the vendor is registered on Peppol and accepts
     self-billed documents.

To correct a self-billed invoice, create a :doc:`credit note
<../accounting/customer_invoices/credit_notes>` from the bill and set the :ref:`credit note
reason <localizations/uae/credit-notes>` before sending it.

On receiving a self-billed invoice, the supplier records it as their sale and does *not* issue
their own invoice for the same transaction. If something is incorrect, the supplier asks the
customer to correct it with a self-billed credit note and a new self-billed invoice.

.. _localizations/uae/credit-notes:

Credit notes
------------

PINT AE credit notes, including self-billed ones, require the following fields in the
:guilabel:`Other Info` tab, under the :guilabel:`FTA` section:

- :guilabel:`Reason`: the reason for the credit note:

  - :guilabel:`Supply was cancelled`;
  - :guilabel:`Tax treatment changed due to change in nature of supply`;
  - :guilabel:`Previously agreed consideration was altered (e.g. bad debt relief)`;
  - :guilabel:`Recipient returned goods or services in full or in part`;
  - :guilabel:`Tax was charged or tax treatment was applied in error`;
  - :guilabel:`Volume Discount`.

- :guilabel:`Reversal of`: the invoice that the credit note corrects. It is filled in automatically
  when the credit note is created from the invoice. It is not required if the reason is
  :guilabel:`Volume Discount`.

.. _localizations/uae/payment-terms-methods:

Payment terms and methods
-------------------------

.. _localizations/uae/billing-frequency:

Billing frequency
~~~~~~~~~~~~~~~~~

The :guilabel:`Billing Frequency` field of the :doc:`payment terms
<../accounting/customer_invoices/payment_terms>` is sent in the e-invoice, with the invoicing
period. It is pre-filled on the default payment terms (for example, :guilabel:`Monthly` for
:guilabel:`30 Days`) and can be set on other payment terms by going to :menuselection:`Accounting
--> Configuration --> Payment Terms`.

If the billing frequency is :guilabel:`Others`, describe the frequency in the invoice's
:doc:`terms and conditions <../accounting/customer_invoices/terms_conditions>`.

.. _localizations/uae/payment-means:

Payment means
~~~~~~~~~~~~~

The e-invoice includes a payment means code, determined by the invoice's :ref:`payment method
<accounting/payments/payment-methods>` and bank account:

- `30 - Credit transfer`: the payment method belongs to a bank journal, or a
  :guilabel:`Recipient Bank` is set on the invoice. The bank account is also sent.
- `10 - In cash`: the payment method belongs to a cash journal.
- `1 - Instrument not defined`: in all other cases.

Credit notes and invoices with the **Deemed Supply** transaction type do not include payment means.
