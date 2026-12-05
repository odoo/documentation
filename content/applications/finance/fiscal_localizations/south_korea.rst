===========
South Korea
===========

.. _localizations/south_korea/modules:

Modules
=======

The following modules are :ref:`installed <general/install>` automatically with the South Korean
localization:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Republic of Korea - Accounting`
     - `l10n_kr`
     - Default :ref:`fiscal localization package <fiscal_localizations/packages>`. This module
       includes the chart of accounts, taxes, fiscal positions, and the VAT reports for general and
       simplified taxpayers.
   * - :guilabel:`Republic of Korea - Accounting Reports`
     - `l10n_kr_reports`
     - This module includes the Balance Sheet and Profit and Loss reports, and the VAT returns for
       South Korea.
   * - :guilabel:`Republic of Korea - Sales`
     - `l10n_kr_sale`
     - This module adds the :ref:`proof of issuance <localizations/south_korea/proof_of_issuance>`
       to sales orders. It is installed automatically when the :guilabel:`Sales` app is installed.

.. note::
   In some cases, such as when upgrading to a version with additional modules, it is possible that
   modules may not be installed automatically. Any missing modules can be manually :doc:`installed
   <../../general/apps_modules>`.

The following modules are used for :ref:`e-issuance through Barobill
<localizations/south_korea/e-issuance>` and are not installed by default:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Republic of Korea - E-invoicing`
     - `l10n_kr_edi`
     - Issues e-tax invoices, e-tax-exempt invoices, and cash receipts to the National Tax Service
       (NTS) through Barobill. It is installed when :ref:`activating Barobill
       <localizations/south_korea/e-issuance/odoo-configuration>` from the settings.
   * - :guilabel:`Republic of Korea - E-invoicing with Deliveries`
     - `l10n_kr_edi_sale_stock`
     - Fills in the :ref:`supply date <localizations/south_korea/e-issuance/supply-date>` of invoice
       lines from the delivery date. It is installed automatically when `l10n_kr_edi` and the Sales
       and Inventory apps are installed.

.. _localizations/south_korea/loc-overview:

Localization overview
=====================

The South Korean localization package ensures compliance with South Korean fiscal and accounting
regulations. It includes tools for managing taxes, fiscal positions, reporting, and a predefined
chart of accounts tailored to South Korea's standards.

The South Korean localization package provides the following key features to ensure compliance
with local fiscal and accounting regulations:

- :ref:`Chart of accounts <localizations/south_korea/chart_of_accounts>`: a predefined structure
  based on the Korean Generally Accepted Accounting Principles (K-GAAP)
- :ref:`Reporting <localizations/south_korea/reporting>`
- :ref:`Taxes <localizations/south_korea/taxes>`: pre-configured VAT rates, including standard,
  zero-rated, and exempt options, as well as taxes for simplified taxpayers
- :ref:`Fiscal positions <localizations/south_korea/fiscal_positions>`: automated tax mapping for
  domestic and foreign customers and vendors
- :ref:`E-issuance <localizations/south_korea/e-issuance>`: e-tax invoices, e-tax-exempt invoices,
  and cash receipts issued to the NTS through Barobill

.. _localizations/south_korea/chart_of_accounts:

Chart of accounts
-----------------

The :doc:`chart of accounts <../accounting/get_started/chart_of_accounts>` follows K-GAAP, and uses
six-digit account codes, organized in a parent-account hierarchy.

Fixed asset accounts are pre-configured with their depreciation and expense accounts. The following
:doc:`depreciation models <../accounting/vendor_bills/assets>` are also available: no depreciation,
and 5, 20, or 40 years of straight-line depreciation.

.. _localizations/south_korea/reporting:

Reporting
---------

The localization includes dedicated :ref:`Balance Sheet <accounting/reporting/balance-sheet>` and
:ref:`Profit and Loss <accounting/reporting/profit-and-loss>` reports that follow K-GAAP, based on
the :ref:`chart of accounts <localizations/south_korea/chart_of_accounts>`.

To access these reports, go to :menuselection:`Accounting --> Reporting` and select
:guilabel:`Balance Sheet` or :guilabel:`Profit and Loss`.

.. note::
   By default, the South Korean :guilabel:`(KR)` versions of these two reports are selected.

.. _localizations/south_korea/taxes:

Taxes
-----

The localization includes pre-configured :doc:`taxes <../accounting/taxes>`. To view them, go to
:menuselection:`Accounting --> Configuration --> Taxes`.

The taxes are designed to feed the :ref:`VAT reports
<localizations/south_korea/accounting/tax_report>`. Each tax is assigned to a tax grid, so that
amounts are automatically classified and totaled. The box in which an amount is reported also
depends on the :ref:`proof of issuance <localizations/south_korea/proof_of_issuance>` of the invoice
or bill.

.. _localizations/south_korea/taxes/sales:

Sales taxes
~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Tax name
     - When it applies
   * - :guilabel:`10%`
     - Standard taxable domestic sales
   * - :guilabel:`0%`
     - Zero-rated sales, such as direct exports and sales under a local letter of credit
   * - :guilabel:`Exempt`
     - VAT-exempt sales

.. _localizations/south_korea/taxes/purchases:

Purchase taxes
~~~~~~~~~~~~~~

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Tax name
     - When it applies
   * - :guilabel:`10%`
     - Standard taxable domestic purchases. The input VAT is deductible.
   * - :guilabel:`10% FA`
     - Purchases of fixed assets, such as machinery or vehicles, reported separately from other
       purchases. The input VAT is deductible.
   * - :guilabel:`10% ND`
     - Purchases for which the input VAT is not deductible, such as entertainment expenses. The VAT
       is added to the cost of the expense instead of being recorded as receivable.
   * - :guilabel:`10% FA ND`
     - Purchases of fixed assets for which the input VAT is not deductible, such as non-business
       passenger cars. The VAT is added to the cost of the asset.
   * - :guilabel:`0%`
     - Zero-rated purchases, such as purchases under a local letter of credit
   * - :guilabel:`Exempt`
     - Purchases of tax-exempt goods, supported by a tax-exempt invoice
   * - :guilabel:`10% IM (Tax Only)`
     - Import tax invoices issued by customs. Only the 10% VAT is recorded as payable, as the base
       amount is deducted from the total of the bill.
   * - :guilabel:`4% DP`
     - **Deemed input tax**: purchases of exempt agricultural, livestock, or fishery products used
       to supply taxable goods or services. The deductible input VAT is extracted from the price at
       the rate of 4/104.
   * - :guilabel:`3% RP`
     - Purchases of recycled waste or used goods from non-business persons. The deductible input
       VAT is extracted from the price at the rate of 3/103.

.. _localizations/south_korea/taxes/purchases/deemed_input:

Deemed input tax at another rate
********************************

The :guilabel:`4% DP` tax is provided as a sample for deemed input tax. To create a deemed input
tax at another statutory rate, follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Taxes`.
#. Open the :guilabel:`4% DP` tax.
#. Click the :icon:`fa-ellipsis-v` :guilabel:`(vertical ellipsis)` icon and select
   :guilabel:`Duplicate`.
#. Update the :guilabel:`Tax Name` and the :guilabel:`Amount`, for example, `6` for a 6/106 rate.
#. Keep the tax grids unchanged, so that the amounts are reported with the other deemed input
   purchases.

.. _localizations/south_korea/taxes/simplified:

Taxes for simplified taxpayers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A **simplified taxpayer** calculates VAT on the total price (supply value and
VAT), using the value-added rate of their industry. The following taxes are inactive by default. To
use them, :ref:`activate <taxes/list_activation>` them from the list of taxes.

.. list-table::
   :header-rows: 1
   :widths: 20 15 65

   * - Tax name
     - Value-added rate
     - Industry
   * - :guilabel:`10% RETAIL`
     - 15%
     - Retail, restaurants, and similar businesses
   * - :guilabel:`10% MFG`
     - 20%
     - Manufacturing, agriculture, forestry, and fishing
   * - :guilabel:`10% STAY`
     - 25%
     - Accommodation
   * - :guilabel:`10% CONST`
     - 30%
     - Construction, information and communications, and similar businesses
   * - :guilabel:`10% PPT`
     - 40%
     - Real estate rental, finance, and similar businesses

Each of these sales taxes computes 10% of the supply value. Only the share that corresponds to the
value-added rate is recorded as VAT payable, and the rest is recorded as revenue.

.. example::
   For a retail sale with a supply value of 100,000 won, the :guilabel:`10% RETAIL` tax computes
   10,000 won. The VAT payable is 1,650 won (110,000 × 15% × 10%), and the remaining 8,350 won is
   recorded as revenue.

For purchases, use the :guilabel:`10% Simplified` tax. A simplified taxpayer can only deduct 0.5%
of the total price of purchases supported by a tax invoice, a credit card slip, or a cash receipt.
This tax records 5.5% of the VAT as deductible, which equals 0.5% of the total price. The remaining
VAT is added to the cost of the expense or asset.

.. note::
   - Simplified taxpayers must use :guilabel:`10% Simplified` for purchases of fixed assets, instead
     of :guilabel:`10% FA`.
   - For purchases with non-deductible input VAT, continue using :guilabel:`10% ND` or
     :guilabel:`10% FA ND`.
   - Simplified taxpayers must also use the :ref:`VAT Return (Simplified Taxpayer)
     <localizations/south_korea/accounting/tax_report>`.

.. _localizations/south_korea/fiscal_positions:

Fiscal positions
----------------

The following :doc:`fiscal positions <../accounting/taxes/fiscal_positions>` are available:

.. list-table::
   :header-rows: 1
   :widths: 25 20 55

   * - Fiscal position
     - Applied automatically
     - Use
   * - :guilabel:`Domestic`
     - Yes, for South Korean partners
     - Standard domestic transactions. The fixed asset, non-deductible, deemed input, and recycled
       purchase taxes are only available with this fiscal position.
   * - :guilabel:`Overseas (Export/Import)`
     - Yes, for foreign partners
     - Exports and imports. Sales taxes are set to :guilabel:`0%`, and purchase taxes to
       :guilabel:`Exempt`. The :guilabel:`10% IM (Tax Only)` tax is available for import tax
       invoices.
   * - :guilabel:`Indirect Export`
     - No
     - Zero-rated domestic transactions, such as supplies under a local letter of credit or a
       purchase confirmation. Taxes are set to :guilabel:`0%`.
   * - :guilabel:`Domestic Exempt`
     - No
     - VAT-exempt domestic transactions. Taxes are set to :guilabel:`Exempt`.

.. _localizations/south_korea/contacts:

Contacts
========

To configure contact information, open the :doc:`Contacts <../../essentials/contacts>` app, search
for the contact, and access its form. Then, configure the following fields:

- :guilabel:`Name`
- :guilabel:`Phone`
- :guilabel:`Email`
- :guilabel:`Address`: When the :guilabel:`Country` is South Korea, the address fields follow the
  Korean address format, in the following order:

  - :guilabel:`Country`
  - :guilabel:`State`: The province or metropolitan city (-do).
  - :guilabel:`City`: The city, county, or district (-si, -gun, -gu), followed by the town or
    township (-eup, -myeon), if any.
  - :guilabel:`Street 2`: The road name and building number.
  - :guilabel:`Street`: The apartment or building name, and the unit details, such as the building
    (-dong) and floor.
  - :guilabel:`Zip Code`

- :guilabel:`BRN`: Business registration number, the 10-digit number issued by the National Tax
  Service to identify a business for tax purposes, for example, `123-45-67890`.
- :guilabel:`Representative Name`: The name of the representative of the business. This field is
  displayed for companies once the :ref:`e-issuance module <localizations/south_korea/modules>` is
  installed. It is required to issue e-tax invoices.

.. tip::
   For :ref:`e-issuance <localizations/south_korea/e-issuance>`, the same fields must also be filled
   in for the company itself. Open the Settings app, in the :guilabel:`Companies` section, click
   :guilabel:`Update Info`, and fill in its :guilabel:`Representative Name`, :guilabel:`BRN`,
   address, :guilabel:`Email`, and :guilabel:`Phone`.

In the :guilabel:`Invoicing` tab, under the :guilabel:`Customer Invoices` section, select the
contact's default :ref:`Proof of Issuance <localizations/south_korea/proof_of_issuance>`. It
automatically applies to their sales orders, invoices, and bills.

.. _localizations/south_korea/accounting:

Accounting
==========

.. _localizations/south_korea/proof_of_issuance:

Proof of issuance
-----------------

A **proof of issuance** is the government-verified document that supports a
transaction, such as a tax invoice or a cash receipt. It determines in which box of the :ref:`VAT
report <localizations/south_korea/accounting/tax_report>` the transaction is reported.

The :guilabel:`Proof of Issuance` field is displayed on invoices and bills, and is filled in by
default from the :ref:`contact <localizations/south_korea/contacts>`. The following options are
available:

- :guilabel:`Tax Invoice`
- :guilabel:`Tax-exempt Invoice`
- :guilabel:`Credit Card`
- :guilabel:`Cash Receipt`
- :guilabel:`Other`
- :guilabel:`Tax Invoice issued by Purchaser`: only available on invoices and bills, not as a
  default on contacts.

In the :guilabel:`Other Info` tab of an invoice or bill, enter the :guilabel:`e-Document Number`:
the approval number given by HomeTax or the payment provider. It has 24 digits for e-tax invoices,
and 9 digits for cash receipts.

.. note::
   When the documents are :ref:`issued through Barobill <localizations/south_korea/e-issuance>`, the
   :guilabel:`e-Document Number` of customer invoices and credit notes is displayed in the
   :guilabel:`E-issuance` tab instead, and is filled in automatically.

.. note::
   Invoices or bills without proof of issuance cannot be reported in the correct VAT box. In this
   case, the :ref:`VAT report <localizations/south_korea/accounting/tax_report>` displays a warning
   banner. Click the link within the warning to display the list of unassigned documents.

.. _localizations/south_korea/accounting/tax_report:

Tax report
----------

To access the South Korean VAT reports, go to :menuselection:`Accounting --> Reporting --> Tax
Report`, and select one of the following:

- :guilabel:`VAT Report - General Taxpayer`
- :guilabel:`VAT Report - Simplified Taxpayer`

.. note::
   The reports are automatically filled in from the taxes and tax grids applied to transactions, and
   the total lines are calculated. Amounts that cannot be computed must be entered manually by
   clicking the :icon:`fa-pencil` :guilabel:`(pencil)` icon next to the amount.

Each report has its own :doc:`tax return <../accounting/reporting/tax_returns>`:

- :guilabel:`VAT Return`: for general taxpayers, quarterly by default. It is active by default.
- :guilabel:`VAT Return (Simplified Taxpayer)`: for simplified taxpayers, yearly by default. It is
  inactive by default.

To use the simplified taxpayer return instead of the general one, follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Settings`.
#. In the :guilabel:`Tax Return Periodicity` section, click :icon:`east` :guilabel:`Configure your
   tax returns`.
#. Enable the :guilabel:`Active` toggle for :guilabel:`VAT Return (Simplified Taxpayer)` and disable
   the one for :guilabel:`VAT Return`.

.. _localizations/south_korea/e-issuance:

E-issuance through Barobill
---------------------------

Businesses in South Korea must issue electronic tax invoices and cash receipts, and transmit them to
the National Tax Service (NTS). They are issued from customer invoices through `Barobill
<https://www.barobill.co.kr>`_, an NTS-certified e-invoicing service provider.

The document issued for an invoice depends on its :ref:`proof of issuance
<localizations/south_korea/proof_of_issuance>`:

.. list-table::
   :header-rows: 1
   :widths: 35 65

   * - Proof of issuance
     - Document issued through Barobill
   * - :guilabel:`Tax Invoice`
     - :ref:`E-tax invoice <localizations/south_korea/e-issuance/tax-invoices>`, for 10% and 0%
       sales
   * - :guilabel:`Tax-exempt Invoice`
     - :ref:`E-tax-exempt invoice <localizations/south_korea/e-issuance/tax-invoices>`, for
       VAT-exempt sales
   * - :guilabel:`Cash Receipt`
     - :ref:`Cash receipt <localizations/south_korea/e-issuance/cash-receipts>`
   * - :guilabel:`Credit Card`, :guilabel:`Other`
     - None. Card slips are issued by the card payment provider.

.. note::
   When the :guilabel:`Proof of Issuance` of an invoice is empty, the :guilabel:`Issue tax invoice`
   option is proposed by default in the :guilabel:`Send` window, and the :guilabel:`Proof of
   Issuance` field is set to :guilabel:`Tax Invoice` once the invoice is issued.

.. _localizations/south_korea/e-issuance/barobill-setup:

Barobill setup
~~~~~~~~~~~~~~

The connection to Barobill requires three pieces of information:

- **Business registration number**: the company's :guilabel:`BRN`
- **Barobill ID**: the login ID of a user registered under the company on Barobill
- **Certificate key**: the key of a Barobill **partner** to which the company is linked

On Barobill, a **member** is a business that issues documents, and a **partner** is an account that
connects software to Barobill. A member can only be used through a partner it is linked to.
Therefore, the company must be registered as a member first, then as a partner, to obtain a
certificate key.

.. _localizations/south_korea/e-issuance/barobill-member:

Register as a member
********************

#. Go to the `Barobill website <https://www.barobill.co.kr>`_ and click the sign-up button.
#. Follow the steps to register the company as a member, with its business registration number.

The account created during sign-up is the administrator account of the company on Barobill. Its
login ID can be used as the :guilabel:`Barobill ID` in Odoo.

.. tip::
   Any Barobill ID registered under the company works. To use a dedicated account for Odoo, add a
   user from the contact management page of the Barobill website.

.. _localizations/south_korea/e-issuance/barobill-partner:

Register as a partner and get the certificate key
*************************************************

#. Go to the `Barobill developer center <https://dev.barobill.co.kr>`_ and create a developer center
   account.
#. Click the button to register a new partner, and register the company as a partner.

   .. image:: south_korea/barobill-new-partner.png
      :alt: Registering a new partner in the Barobill developer center.

#. Select the partner, and in the left menu of the console, open the certificate key and partnership
   information page.
#. Copy the production certificate key. The test certificate key is used for :ref:`testing
   <localizations/south_korea/e-issuance/staging>`.

   .. image:: south_korea/barobill-certificate-key.png
      :alt: The certificate keys of a partner in the Barobill developer center.

.. important::
   If the company is already linked to another Barobill partner, for example, an accounting firm or
   another software provider, the certificate key of that partner can be used instead. In this case,
   make sure the company's member account is registered under that partner. Otherwise, Barobill
   rejects the documents. A partner can add a member from the member management menu of its console.

.. _localizations/south_korea/e-issuance/barobill-prerequisites:

Prerequisites on Barobill
*************************

Before issuing documents, complete the following steps on the Barobill website, while logged in with
the company's member account:

- **Joint certificate**: Register the company's joint certificate from the joint certificate
  registration page. It is used to sign e-tax invoices and e-tax-exempt invoices, and is not needed
  for cash receipts.
- **Balance**: Barobill charges a fee for each document. Make sure the company has enough prepaid
  balance from the payment page, unless the partner pays the fees.
- **NTS transmission settings**: Choose when Barobill transmits e-tax invoices to the NTS.

.. _localizations/south_korea/e-issuance/nts-transmission:

NTS transmission settings
*************************

An e-tax invoice is legally issued when Barobill issues it and emails it to the customer. Barobill
then transmits it to the NTS, which accepts or rejects it. Both options below meet the legal
deadline, which is the day after issuance.

To choose when e-tax invoices are transmitted, go to the NTS transmission settings of the tax
invoice menu on the Barobill website, and select one of the following options:

- **Next-day transmission**: Barobill transmits the invoice at 14:00 on the next business day. This
  is the default. Until then, the invoice can be :ref:`canceled
  <localizations/south_korea/e-issuance/cancel-tax-invoice>` if it was issued by mistake.
- **Immediate transmission**: Barobill transmits the invoice right after it is issued. The invoice
  can never be canceled, even before the NTS replies. Any correction requires an :ref:`amended e-tax
  invoice <localizations/south_korea/e-issuance/amendments>`.

.. tip::
   - With next-day transmission, an :ref:`amended e-tax invoice
     <localizations/south_korea/e-issuance/amendments>` can only be issued after the NTS has
     accepted the original one, at the earliest on the next business day. Choose immediate
     transmission if amendments are often issued soon after the original invoice.
   - E-tax invoices and e-tax-exempt invoices have separate settings. Check both.

The same page also has a late issuance setting. If late issuance is blocked, Barobill rejects any
e-tax invoice issued after the 10th of the month following the invoice date, even after the
:ref:`late issuance warning <localizations/south_korea/e-issuance/issue-tax-invoice>` has been
accepted.

Cash receipts have no transmission setting: Barobill transmits them at midnight on the day after
issuance, including weekends.

.. _localizations/south_korea/e-issuance/odoo-configuration:

Configuration in Odoo
~~~~~~~~~~~~~~~~~~~~~

#. Go to :menuselection:`Accounting --> Configuration --> Settings`, and scroll down to the
   :guilabel:`Korean e-Issuance` section.
#. In the :guilabel:`e-Tax Invoices & Cash Receipts` setting, click :guilabel:`Activate Barobill`.
   This installs the :guilabel:`Republic of Korea - E-invoicing` module, and reloads the page.
#. In the :guilabel:`Barobill Integration` setting, fill in the following fields:

   - :guilabel:`Barobill ID`: The login ID of a user registered under the company on Barobill.
   - :guilabel:`Certificate Key`: The :ref:`certificate key
     <localizations/south_korea/e-issuance/barobill-partner>` of the partner.

#. Click :guilabel:`Save`.

The Barobill credentials are set per company. In a multi-company database, configure each company
separately.

.. _localizations/south_korea/e-issuance/staging:

Test environment
****************

To test the integration without sending documents to the NTS, enable :guilabel:`Staging Mode` and
use the test certificate key. Documents are then sent to Barobill's test environment, which never
transmits them to the NTS.

.. important::
   - Barobill's test and production environments are separate. The member account and the joint
     certificate must also be registered on the `Barobill test website
     <https://test.barobill.co.kr>`_.
   - When a database is duplicated, for example, to create a test database, :guilabel:`Staging Mode`
     is enabled automatically.

.. _localizations/south_korea/e-issuance/required-information:

Required information
********************

Before issuing documents, make sure the following information is filled in:

.. list-table::
   :header-rows: 1
   :widths: 20 40 40

   * - Record
     - E-tax invoices and e-tax-exempt invoices
     - Cash receipts
   * - Company
     - :guilabel:`BRN`, :guilabel:`Representative Name`, address, and :guilabel:`Email`
     - A valid :guilabel:`BRN`, :guilabel:`Representative Name`, address, and :guilabel:`Phone`
   * - Customer
     - :guilabel:`BRN`, :guilabel:`Representative Name`, and address
     - A valid :guilabel:`BRN`, or a South Korean mobile phone number. See
       :ref:`localizations/south_korea/e-issuance/cash-receipt-identity`.
   * - Invoice
     - At least one product line, and at most 99 lines. All lines must have a tax.
     - At least one product line. The invoice must be fully paid.

The company currency must be KRW, with no decimals.

.. tip::
   Barobill emails the documents to the customer. Make sure the :guilabel:`Email` of the customer,
   or of the invoice contact, is filled in.

.. _localizations/south_korea/e-issuance/status:

E-issuance status
~~~~~~~~~~~~~~~~~

Once a document is issued, its status is displayed in the :guilabel:`E-issuance` tab of the invoice,
and in the :guilabel:`e-Issuance Status` column of the list of invoices. The following statuses are
available:

.. list-table::
   :header-rows: 1
   :widths: 20 45 35

   * - Status
     - Meaning
     - Available actions
   * - :guilabel:`Issued`
     - Issued on Barobill, not yet transmitted to the NTS
     - :ref:`Cancel <localizations/south_korea/e-issuance/cancel-tax-invoice>` an e-tax invoice or
       e-tax-exempt invoice.
   * - :guilabel:`Sent to NTS`
     - Waiting to be transmitted, or being transmitted, to the NTS. The NTS can still reject it.
     - Wait for the NTS result.
   * - :guilabel:`NTS Success`
     - Accepted by the NTS
     - Correct it with an :ref:`amended e-tax invoice
       <localizations/south_korea/e-issuance/amendments>`, or :ref:`cancel the cash receipt
       <localizations/south_korea/e-issuance/cancel-cash-receipt>`.
   * - :guilabel:`NTS Error`
     - Rejected by the NTS. The reason is logged in the chatter.
     - Reset the invoice to draft, correct it, confirm it, and issue it again.
   * - :guilabel:`Canceled`
     - Canceled on Barobill before transmission to the NTS
     - Reset the invoice to draft, correct it, confirm it, and issue it again.

While a document is :guilabel:`Issued`, :guilabel:`Sent to NTS`, or :guilabel:`NTS Success`, the
invoice cannot be reset to draft.

When the document reaches the NTS, the :guilabel:`NTS Submission Date` is displayed in the
:guilabel:`E-issuance` tab. The :guilabel:`e-Document Number` (the NTS approval number) is filled in
as soon as Barobill provides it.

.. important::
   An e-tax invoice rejected by the NTS is considered never issued. Correct and issue it again as
   soon as possible.

The statuses are updated from Barobill every hour. The NTS usually replies within 20 minutes of
transmission, and within 24 hours at most. Replies are slower between the end of the month and the
10th of the next month.

To update the status immediately, click :guilabel:`Refresh e-Issuance Status` on the invoice. To
update several invoices at once, select them in the list of customer invoices, and click
:guilabel:`Refresh e-Issuance Status`.

.. tip::
   In the list of invoices, use the :guilabel:`e-Issuance Status` group-by option to follow the
   documents that are not accepted yet. The :guilabel:`NTS Submission Date` column can be added from
   the :icon:`tune` :guilabel:`(tune)` icon.

.. _localizations/south_korea/e-issuance/tax-invoices:

E-tax invoices and e-tax-exempt invoices
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An e-tax invoice is issued for taxable sales (10% and 0%), and an e-tax-exempt invoice for
VAT-exempt sales. Both follow the same process.

.. _localizations/south_korea/e-issuance/issue-tax-invoice:

Issue an e-tax invoice
**********************

#. :ref:`Create an invoice <accounting/invoice/creation>`, and make sure its :guilabel:`Proof of
   Issuance` is :guilabel:`Tax Invoice` or :guilabel:`Tax-exempt Invoice`.
#. Click :guilabel:`Confirm`, then :guilabel:`Send`.
#. In the :guilabel:`Send` window, make sure :guilabel:`Issue tax invoice` or :guilabel:`Issue
   tax-exempt invoice` is selected, and click :guilabel:`Send`.

The invoice is checked before it is sent to Barobill. If any information is missing or incorrect, an
error message lists what to correct, and nothing is sent. Once the invoice is issued, its status
changes to :guilabel:`Issued` or :guilabel:`Sent to NTS`, depending on the :ref:`NTS transmission
settings <localizations/south_korea/e-issuance/nts-transmission>`.

Keep the following rules in mind:

- **One tax type per invoice**: An e-tax invoice is either taxable (10%), zero-rated (0%), or
  exempt. Lines with different tax types cannot be issued together; create separate invoices
  instead. Exempt lines must be issued as a :guilabel:`Tax-exempt Invoice`.
- **Receipt or claim**: If the invoice is fully paid when it is issued, the e-tax invoice is marked
  as a receipt. Otherwise, it is marked as a claim. To issue it as a receipt, register the payment
  before sending the invoice.
- **Late issuance**: An e-tax invoice must be issued by the 10th of the month following the invoice
  date. After this date, a warning is displayed in the :guilabel:`Send` window, as late issuance
  incurs additional tax for both the supplier and the customer. The invoice can still be issued,
  unless late issuance is blocked in the :ref:`Barobill settings
  <localizations/south_korea/e-issuance/nts-transmission>`.
- **Foreign currency**: Barobill only accepts amounts in KRW. Amounts in foreign currency are
  converted at the rate of the invoice. Before confirming the invoice, make sure the rate matches
  the Korean standard exchange rate of the supply date, or the rate actually used if the amount was
  converted before the supply.

.. _localizations/south_korea/e-issuance/supply-date:

Supply date
***********

Each invoice line has a :guilabel:`Supply Date` field, which is sent to Barobill as the supply date
of the line. It is optional, and mainly used for consolidated tax invoices.

A **consolidated tax invoice** groups all the supplies made to a customer during a month, or during
a shorter period within a month. It is dated on the last day of the month or period, and must be
issued by the 10th of the following month. In this case, the :guilabel:`Supply Date` of each line
shows when that supply actually took place.

To display the column, click the :icon:`tune` :guilabel:`(tune)` icon in the invoice lines, and
enable :guilabel:`Supply Date`.

.. important::
   The :guilabel:`Supply Date` of every line must be in the same month as the invoice date.

.. note::
   - When invoicing a sales order with the Inventory app installed, the :guilabel:`Supply Date` is
     filled in automatically with the date of the latest delivery of the line.
   - The :guilabel:`Supply Date` is not copied when an invoice is duplicated or reversed.

.. _localizations/south_korea/e-issuance/cancel-tax-invoice:

Cancel an e-tax invoice
***********************

An e-tax invoice or e-tax-exempt invoice issued by mistake can be canceled as long as it has not
been transmitted to the NTS, that is, while its status is :guilabel:`Issued`. This is only possible
with next-day :ref:`NTS transmission <localizations/south_korea/e-issuance/nts-transmission>`.

#. Open the invoice, and click :guilabel:`Cancel e-Issuance`.
#. Click :guilabel:`Ok` to confirm.

The status changes to :guilabel:`Canceled`. The invoice can then be reset to draft, corrected, and
issued again. If Barobill has started the transmission in the meantime, the cancellation is refused,
and the status is updated.

.. tip::
   When possible, cancel the invoice rather than issue an amended e-tax invoice: the amendment can
   only be issued once the NTS has accepted the original invoice.

.. _localizations/south_korea/e-issuance/amendments:

Amended e-tax invoices
**********************

Once an e-tax invoice is transmitted to the NTS, it can only be corrected with an amended e-tax
invoice, issued from a credit note or a debit note.

To issue an amended e-tax invoice from a credit note, follow these steps:

#. Open the original invoice, and click :guilabel:`Credit Note`.
#. Select the :guilabel:`Tax Invoice Amendment Reason`. The :guilabel:`Reversal date` is set
   according to the reason.
#. Depending on the reason, click :guilabel:`Reverse` or :guilabel:`Reverse and Create Invoice`.
#. Confirm the credit note or the new invoice, then click :guilabel:`Send`, and make sure
   :guilabel:`Issue tax invoice` is selected.

The following reasons are available:

.. list-table::
   :header-rows: 1
   :widths: 20 35 25 20

   * - Amendment reason
     - When to use
     - Documents
     - Reversal date
   * - :guilabel:`Error in details`
     - A mandatory item, such as the customer, an amount, or the tax rate, was wrong.
     - :guilabel:`Reverse and Create Invoice`: full credit note and corrected invoice
     - Original invoice date
   * - :guilabel:`Change in supply value`
     - The price decreased after issuance, for example, a discount.
     - :guilabel:`Reverse`: credit note for the decrease
     - Date of the change
   * - :guilabel:`Returned goods`
     - Some or all of the goods were returned.
     - :guilabel:`Reverse`: credit note for the returned goods
     - Date of the return
   * - :guilabel:`Contract cancelled`
     - The contract was canceled, and the goods or services were not supplied.
     - :guilabel:`Reverse`: full credit note
     - Date of the cancellation
   * - :guilabel:`Local L/C opened afterwards`
     - A local letter of credit or a purchase confirmation was issued after the supply, within 25
       days after the end of the tax period.
     - :guilabel:`Reverse and Create Invoice`: full credit note and new invoice with 0% taxes
     - Original invoice date
   * - :guilabel:`Duplicate issuance`
     - The invoice was issued twice by mistake, or issued for a supply that did not require a tax
       invoice, such as an exempt supply.
     - :guilabel:`Reverse`: full credit note
     - Original invoice date

.. important::
   - For the :guilabel:`Error in details` and :guilabel:`Local L/C opened afterwards` reasons, the
     credit note and the new invoice are issued together. Send the new invoice: the credit note is
     issued automatically with it, and cannot be sent on its own.
   - The :guilabel:`Contract cancelled`, :guilabel:`Duplicate issuance`, and :guilabel:`Error in
     details` reasons require a credit note for the full amount of the original invoice.

.. warning::
   A credit note that is not linked to its original invoice, for example, one created manually from
   the list of credit notes, cannot be issued through Barobill.

When the price increases after issuance, create a :doc:`debit note
<../accounting/customer_invoices/credit_notes>` from the original invoice instead. Its
:guilabel:`Tax Invoice Amendment Reason` is set to :guilabel:`Change in supply value`, the only
reason allowed for debit notes.

.. _localizations/south_korea/e-issuance/cash-receipts:

Cash receipts
~~~~~~~~~~~~~

A cash receipt is issued for an invoice paid in cash or by bank transfer, once it is fully paid.

.. _localizations/south_korea/e-issuance/issue-cash-receipt:

Issue a cash receipt
********************

#. :ref:`Create an invoice <accounting/invoice/creation>`, and make sure its :guilabel:`Proof of
   Issuance` is :guilabel:`Cash Receipt`.
#. Click :guilabel:`Confirm`, then :doc:`register the payment <../accounting/payments>` for the full
   amount.
#. Click :guilabel:`Send`. In the :guilabel:`Send` window, make sure :guilabel:`Issue cash receipt`
   is selected, and click :guilabel:`Send`.

The transaction date of the cash receipt is the date of the latest payment of the invoice.

.. important::
   Barobill only accepts cash receipts for payments made today or yesterday. Issue the cash receipt
   as soon as the payment is received. For older payments, issue the cash receipt outside Odoo, for
   example, on HomeTax, and fill in the :guilabel:`e-Document Number` of the invoice manually.

.. _localizations/south_korea/e-issuance/cash-receipt-identity:

Customer identification
***********************

The cash receipt is issued to the customer based on the information of their contact:

- If the customer has a :guilabel:`BRN`, the cash receipt is issued as a proof of expenditure to
  that business registration number.
- If the customer only has a :guilabel:`Phone`, the cash receipt is issued as an income deduction to
  that number, which must be a South Korean mobile phone number, for example, `010-1234-5678`.
- If the contact has neither a :guilabel:`BRN` nor a :guilabel:`Phone`, the cash receipt is
  :ref:`self-issued <localizations/south_korea/e-issuance/self-issuance>`.

.. _localizations/south_korea/e-issuance/self-issuance:

Self-issued cash receipts
*************************

Businesses in some industries must issue a cash receipt for any cash payment of 100,000 KRW or more,
including VAT, even when the customer does not ask for one. When the customer does not provide their
information, the cash receipt is self-issued with the number `010-000-1234`. The customer can then
claim it on HomeTax.

When the customer has neither a :guilabel:`BRN` nor a :guilabel:`Phone`, the cash receipt is
self-issued with this number, and a warning is displayed in the :guilabel:`Send` window. To issue
the cash receipt to the customer instead, fill in their phone number before sending the invoice.

.. _localizations/south_korea/e-issuance/cancel-cash-receipt:

Cancel a cash receipt
*********************

To cancel all or part of a cash receipt, follow these steps:

#. Open the original invoice, and click :guilabel:`Credit Note`.
#. Click :guilabel:`Reverse`. To cancel part of the cash receipt, adjust the lines of the credit
   note.
#. Confirm the credit note, then click :guilabel:`Send`, and make sure :guilabel:`Issue cash
   receipt` is selected.

Barobill issues a cancellation receipt for the amount of the credit note. The original cash receipt
remains valid for the rest of the amount.

.. important::
   A debit note cannot be issued as a cash receipt. To charge an additional amount, create a new
   invoice instead.

.. _localizations/south_korea/e-issuance/print:

Print e-tax invoices and cash receipts
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Documents issued through Barobill can be printed in their official format.

- **From an invoice**: Click the :icon:`fa-ellipsis-v` :guilabel:`(vertical ellipsis)` icon, then
  select :menuselection:`Print --> e-Tax Invoice` or :menuselection:`Print --> Cash Receipt`.
- **From the list of invoices**: Select the invoices, click :icon:`fa-print` :guilabel:`Print`, and
  select :guilabel:`e-Tax Invoice` or :guilabel:`Cash Receipt`.

The Barobill print page opens in a new tab. The :guilabel:`e-Tax Invoice` option also prints
e-tax-exempt invoices.

.. note::
   - Only documents with the :guilabel:`Issued`, :guilabel:`Sent to NTS`, or :guilabel:`NTS Success`
     status can be printed.
   - The print page is opened with the company's :guilabel:`Barobill ID`. Do not share its link with
     customers, who receive the documents by email from Barobill.

.. _localizations/south_korea/payment_providers:

Payment providers
-----------------

The :doc:`Toss Payments <../payment_providers/tosspayments>` payment provider is available for
South Korea. It allows businesses to accept a wide variety of local payment methods online.

.. _localizations/south_korea/sales:

Sales
=====

With the Sales app installed, the :ref:`Proof of Issuance
<localizations/south_korea/proof_of_issuance>` field is also displayed in the :guilabel:`Other Info`
tab of sales orders. It is filled in by default from the :ref:`contact
<localizations/south_korea/contacts>`, and copied to the invoices created from the order.

When several sales orders are invoiced at once, orders with different proofs of issuance are
invoiced separately, as they are reported in different boxes of the :ref:`VAT report
<localizations/south_korea/accounting/tax_report>`.
