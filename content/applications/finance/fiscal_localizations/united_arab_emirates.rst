====================
United Arab Emirates
====================

.. _localizations/uae/modules:

Modules
=======

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
The following modules related to the United Arab Emirates localization are available:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
:ref:`Install <general/install>` the following modules to get all the features of the **United Arab
Emirates** localization:
=======
The following modules are automatically installed with the Emirati localization:
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`United Arab Emirates - Accounting`
     - `l10n_ae`
     - Default :doc:`fiscal localization package </applications/finance/fiscal_localizations>` for
       the UAE.
   * - :guilabel:`United Arab Emirates - Accounting Reports`
     - `l10n_ae_reports`
     - Adds VAT and corporate tax reporting capabilities.
   * - :guilabel:`United Arab Emirates - Point of Sale`
     - `l10n_ae_pos`
     - Adds local compliance behavior for PoS receipts.

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
.. note::
   The localization's core modules are installed automatically with the localization. The rest can
   be manually :doc:`installed </applications/general/apps_modules>`.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. note::
   In some cases, such as when upgrading to a version with additional modules, it is possible that
   modules may not be installed automatically. Any missing modules can be manually :ref:`installed
   <general/install>`.
=======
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
       fields on contacts, products, taxes, invoices, and invoice lines.
   * - :guilabel:`United Arab Emirates - ClearTax`
     - `l10n_ae_cleartax`
     - Module for the `ClearTax integration <https://www.cleartax.com/ae/lp/e-invoicing>`_ with
       Odoo. Requires the :guilabel:`United Arab Emirates - UBL PINT` module.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

.. seealso::
<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
   :doc:`United Arab Emirates Payroll localization documentation <../../hr/payroll/payroll_localizations/united_arab_emirates>`
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
   :doc:`United Arab Emirates Payroll localization documentation
   <../../hr/payroll/payroll_localizations/united_arab_emirates>`
=======
   :doc:`United Arab Emirates payroll localization documentation
   <../../hr/payroll/payroll_localizations/united_arab_emirates>`
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
.. _localizations/uae/loc-review:

Localization overview
=====================

The UAE fiscal localisation provides a fully configured accounting setup aligned with national VAT
and corporate tax regulations. It includes a localised chart of accounts, VAT-compliant tax groups,
standard journals, fiscal year configurations, and reporting features that ensure accuracy and
compliance with the Federal Tax Authority (FTA).

The UAE localization package provides the following key features to ensure compliance with local
fiscal and accounting regulations:

- :ref:`Chart of accounts <localizations/uae/coa>`: a predefined structure aligned with UAE
  accounting standards
- :ref:`Taxes <localizations/uae/taxes>`: preconfigured tax groups and templates based on UAE VAT
  rules
- :doc:`../accounting/taxes/fiscal_positions`: automated tax adjustments to handle local and
  cross-border transactions
- :ref:`VAT return <localizations/uae/tax-return>`: structured according to the UAE VAT return
  format, as issued by the :abbr:`FTA (Federal Tax Authority)`
- :ref:`Corporate Tax Report <localizations/uae/corporate-tax-report>`: structured according to the
  UAE Corporate Tax Report, as issued by the :abbr:`FTA (Federal Tax Authority)`

.. _localizations/uae/coa:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. _localizations/uae/chart-of-accounts:
=======
.. _localizations/uae/overview:

Localization overview
=====================

The Emirati localization package ensures compliance with the Emirati fiscal and accounting
regulations. It includes tools for managing taxes, fiscal positions, reporting, and a predefined
chart of accounts tailored to the United Arab Emirates' standards.

- :ref:`Chart of accounts <localizations/uae/chart-of-accounts>`: a predefined structure
  tailored to Emirati accounting standards.
- :ref:`Taxes <localizations/uae/taxes>`: pre-configured tax rates, including standard VAT,
  zero-rated, exempt, and reverse charge taxes for each emirate.
- :ref:`Fiscal positions <localizations/uae/fiscal-positions>`: automated tax adjustments based on
  the emirate or country of the customer.
- :ref:`Electronic document solution <localizations/uae/edi>`: generation of PINT AE e-invoices,
  sent to the :abbr:`FTA (Federal Tax Authority)` through the :ref:`ClearTax
  <localizations/uae/cleartax>` integration to meet electronic document regulations.

.. _localizations/uae/chart-of-accounts:
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

Chart of accounts
-----------------

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
The UAE :doc:`chart of accounts <../accounting/get_started/chart_of_accounts>` is aligned with
:abbr:`IFRS (International Financial Reporting Standards)` and :abbr:`FTA (Federal Tax Authority)`
tax requirements. This includes classified accounts for assets, liabilities, equity, income, and
expenses, as well as separate accounts for VAT payable and VAT receivable.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
Go to :menuselection:`Accounting --> Configuration --> Chart of Accounts` to view all default
accounts available for the UAE localization package. You can filter by :guilabel:`Code` using the
numbers on the far left, or click into the search bar and group by :guilabel:`Account Type`.
You can :guilabel:`Enable`/:guilabel:`Disable` reconciliation or **configure** specific accounts
according to your needs.
=======
The :doc:`chart of accounts <../accounting/get_started/chart_of_accounts>` automatically maps
accounts to their corresponding taxes, default accounts payable, and accounts receivable fields.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
This structure ensures compatibility with UAE reporting obligations, VAT, and corporate income tax
filings.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. important::
   - Always keep at least one **receivable account** and one **payable account** active.
   - It is also advised to **keep the accounts below active**, as they are used either as transitory
     accounts by Odoo or are specific to the **UAE localization package**.

     .. list-table::
        :header-rows: 1

        * - Code
          - Account Name
          - Type
        * - 102011
          - Accounts Receivable
          - Receivable
        * - 102012
          - Accounts Receivable (POS)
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
          - Non-current Assets
        * - 101001
          - Bank Suspense Account
          - Current Liabilities
        * - 201017
          - VAT Output
          - Current Liabilities
        * - 202001
          - End of Service Provision
          - Current Liabilities
        * - 202003
          - VAT Payable
          - Non-current Liabilities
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
          - End of Service Indemnity
          - Expenses
=======
.. important::
   It is advised to **keep the accounts below active**, as they are used as transitory accounts by
   Odoo or are specific to the Emirati localization package.

   .. list-table::
      :widths: 15 20 20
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
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

.. _localizations/uae/taxes:

Taxes
-----

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
The UAE localization includes preconfigured VAT rates and :doc:`taxes <../accounting/taxes>` as
defined by the :abbr:`FTA (Federal Tax Authority)`:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
To access your taxes, go to :menuselection:`Accounting --> Configuration --> Taxes`.
Activate/deactivate, or :doc:`configure </applications/finance/accounting/taxes/>` the
taxes relevant to your business by clicking on them. Remember to only set tax accounts on the **5%**
tax group, as other groups do not need closing. To do so, enable the :doc:`developer mode
<../../general/developer_mode>` and go to :menuselection:`Accounting --> Configuration --> Tax
Groups`. Then, set a :guilabel:`Tax current account (payable)`, :guilabel:`Tax current account
(receivable)`, and an :guilabel:`Advance Tax payment account` for the **5%** group.
=======
To access the taxes, go to :menuselection:`Accounting --> Configuration --> Taxes`. Activate,
deactivate, or :doc:`configure <../accounting/taxes>` the relevant taxes by clicking on them.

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

The tax applied to each invoice line determines how the line is reported in the
:ref:`e-invoice <localizations/uae/e-invoicing>`. Each Odoo tax is converted to one of the PINT AE
tax category codes listed below, as set in the :guilabel:`Tax Category Code` field of the tax's
:guilabel:`Advanced Options` tab. Each invoice line must have exactly one tax.

.. list-table::
   :header-rows: 1
   :widths: 15 20 20
   :stub-columns: 1

   * - Tax examples
     - Tax category
     - Effect on the e-invoice
   * - 5% DB, 5% AD, 5% S, 5% A, 5% UAQ, 5% RAK, 5% F, 5% T R (sales); 5%, 5% EX (purchases)
     - S - Standard rate
     - The rate sent is 5%. The VAT amount of the line is converted to AED.
   * - 0%, 0% EX
     - Z - Zero rate
     - The goods or services are taxed at 0%. The line is reported with a rate of 0%.
   * - 0% Exempt
     - E - Exempt from tax
     - No rate and no VAT amount are sent. An exemption reason is required on the tax.
   * - 5% R C (purchases)
     - AE - VAT Reverse Charge
     - The VAT amount sent for the line is zero; the buyer accounts for the VAT. Requires an
       :ref:`RCM goods type <localizations/uae/rcm>`.
   * - None by default
     - O - Services outside scope of tax
     - For supplies outside the scope of VAT. Used on :ref:`commercial invoices
       <localizations/uae/commercial-invoice>`, which must not contain tax details.
   * - None by default
     - N - Standard rate additional VAT
     - Indicates that the VAT is calculated on an additional taxable base that is not included in
       the totals of the document.

.. important::
   The sales reverse charge taxes (:guilabel:`5% R C D`, :guilabel:`5% R C AD`, etc.) do not have
   a tax category by default. If they are used on customer invoices, set their :guilabel:`Tax
   Category Code` to :guilabel:`AE - Vat Reverse Charge`.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
- | Standard VAT (5%): The prevailing VAT rate applied to most taxable goods and services supplied
    within the UAE.
  | The supplier charges 5% VAT on the sale (Output VAT). VAT-registered businesses may generally
    recover the VAT paid on eligible business purchases (Input VAT).
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. note::
   The :abbr:`RCM (Reverse Charge Mechanism)` is supported by Odoo.
=======
.. note::
   - No taxes in the Emirati localization are configured with the :guilabel:`O -
     Services outside scope of tax` or :guilabel:`N - Standard rate additional VAT` tax category
     codes by default. To use these codes, :doc:`create a tax <../accounting/taxes>` and set the
     :guilabel:`Tax Category Code` accordingly.
   - Taxes that use the :guilabel:`E - Exempt from Tax` category (e.g., :guilabel:`0% Exempt` taxes)
     must have one of the following values in the :guilabel:`Tax Exemption Reason Code` field.
     Configure them before sending e-invoices.

   .. list-table::
      :header-rows: 1
      :widths: 15 40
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
from the supplier to the buyer. In the UAE, this applies to a limited `list of goods <https://docs.peppol.eu/poac/ae/v1.0.1/pint-ae/trn-invoice/codelist/GoodsType/>`_
(see table below). To configure a product subject to RCM, set the :guilabel:`RCM Goods Type` in the :guilabel:`FTA`
section of the product's :guilabel:`Accounting` tab, or directly on the invoice line in the
:guilabel:`RCM Goods Type` field.

.. note::
   A line that uses a reverse charge tax must have an RCM goods type, and the buyer's TRN must be
   filled in.

.. tip::
   To enable the :guilabel:`RCM Goods Type` field on an invoice line, click the
   :icon:`oi-settings-adjust` :guilabel:`(dropdown toggle)` icon, tick :guilabel:`RCM Goods Type`.

.. list-table::
   :header-rows: 1
   :widths: 15 40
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

The localization includes the following Emirati :doc:`fiscal positions
<../accounting/taxes/fiscal_positions>`, which are applied automatically based on the customer's
address:

- One fiscal position per emirate (:guilabel:`Dubai`, :guilabel:`Abu Dhabi`, :guilabel:`Sharjah`,
  :guilabel:`Ajman`, :guilabel:`Umm Al Quwain`, :guilabel:`Ras Al-Khaima`, and
  :guilabel:`Fujairah`), which replaces the :guilabel:`5% DB` sales tax with the 5% sales tax of the
  customer's emirate.
- :guilabel:`Non-UAE`, for customers and vendors outside the UAE, which replaces the :guilabel:`5%
  DB` sales tax with the :guilabel:`0%` tax and the :guilabel:`5%` purchase tax with the
  :guilabel:`5% R C` reverse charge tax.

.. important::
   - The fiscal positions are configured for a company located in Dubai: they only replace the
     default :guilabel:`5% DB` sales tax. For a company located in another emirate, whose default
     sales tax is that emirate's tax (e.g., :guilabel:`5% S` for Sharjah), add a :ref:`mapping
     <fiscal_positions/mapping>` from that tax in each fiscal position.
   - Set the emirate in the address of UAE contacts. A UAE contact without an emirate is assigned
     the :guilabel:`Non-UAE` fiscal position, so the 0% tax and the **Exports** :ref:`transaction
     type <localizations/uae/transaction-types>` are applied to its invoices.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

  .. example::
     Most commercial sales, retail goods, telecommunication services, non-exempt private education,
     and non-exempt private healthcare.

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
- | Zero-Rated VAT (0%): Taxable supplies on which VAT is applied at a rate of 0%.
  | No VAT is collected on the sale, but the supplier remains fully entitled to recover input VAT
    related to making these supplies.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
Currency exchange rates
=======================
=======
Currency exchange rates
-----------------------
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
  .. example::
     - Exports of goods and services (subject to qualifying conditions)
     - International transport and related services
     - Designated sectors such as specific healthcare and education services
     - First supply of residential property (subject to conditions)
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
To update the currency exchange rates, go to :menuselection:`Accounting --> Configuration -->
Settings` and scroll down to the :guilabel:`Currencies` section. Then, click the :icon:`fa-refresh`
:guilabel:`(refresh)` icon in the :guilabel:`Next Run` field.
=======
To update the currency exchange rates, go to :menuselection:`Accounting --> Configuration -->
Settings`, scroll down to the :guilabel:`Currencies` section, and enable :guilabel:`Automatic
Currency Rates`. Then, click the :icon:`fa-refresh` (:guilabel:`Update now`) icon next to the
:guilabel:`Next Run` field.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

- | Exempt VAT: Supplies that fall outside the taxable category and are not subject to VAT.
  | The supplier does not charge VAT and cannot recover input VAT on costs related to exempt
    activities.

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
  .. example::
     - Financial services: Interest on loans, bank account operations, and life insurance (when no
       explicit fee is charged).
     - Local passenger transport: Taxis, buses, metro services, and domestic flights within the UAE.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. note::
   By default, the UAE Central Bank exchange rates web service is used. Several other providers are
   available under the :guilabel:`Service` field.
=======
.. note::
   - By default, the :guilabel:`[AE] Central Bank of the UAE` service is used. Several other
     providers are available under the :guilabel:`Service` field.
   - The :guilabel:`Automatic Currency Rates` setting is only displayed when several currencies are
     active.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
- | Import VAT: VAT that is applied to goods imported into the UAE.
  | Import VAT is recorded at the applicable rate (generally 5%). In UAE VAT reporting, only the VAT
    amount is declared; the import base amount is not required in the tax report.
  | Applied when recording customs-import transactions or imports recognized through the VAT return.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. _localizations/uae/salary-rules:
=======
When an invoice is in a foreign currency, the e-invoice also includes the exchange rate to AED, the
total including VAT in AED, and the VAT amounts in AED. The PDF invoice shows an additional
:guilabel:`Amount (AED)` column and the :guilabel:`Exchange Rate`.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
- | Out of Scope: Transactions that fall outside the scope of UAE VAT legislation.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
Salary rules
------------
=======
.. _localizations/uae/edi:
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
  .. example::
     - Transactions entirely outside the UAE
     - Internal accounting adjustments
     - Certain government-mandated transfers

  .. note::
     These taxes can be applied directly to products or managed dynamically through fiscal
     positions.

.. _localizations/uae/reverse-charge-mechanism:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
To apply these rules to an employee's contract, go to :menuselection:`Payroll --> Contracts -->
Contracts` and select the employee's contract. In the :guilabel:`Salary Structure Type` field,
select :guilabel:`UAE Employee`.

Under the :guilabel:`Salary Information` tab, you can find details such as the:

- :guilabel:`Wage`;
- :guilabel:`Housing Allowance`;
- :guilabel:`Transportation Allowance`;
- :guilabel:`Other Allowances`;
- :guilabel:`Number of Days`: used to calculate the :ref:`end of service provision
  <localizations/uae/end-of-service-provision>`.
=======
Electronic document solution
----------------------------
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
Reverse charge mechanism (RCM)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. note::
   - **Leave deductions** are calculated using a salary rule linked to the **unpaid leave** time-off
     type.
   - Any other deductions or reimbursements are made *manually* using other inputs.
   - **Overtimes** are added *manually* by going to :menuselection:`Payroll --> Work Entries -->
     Work Entries`.
   - **Salary attachments** are generated by going to :menuselection:`Payroll --> Contracts -->
     Salary Attachments`. Then, :guilabel:`Create` an attachment and select the :guilabel:`Employee`
     and the :guilabel:`Type (Attachment of Salary, Assignment of Salary, Child Support)`.
=======
.. note::
   The :ref:`United Arab Emirates - UBL PINT <localizations/uae/modules>` (`l10n_ae_ubl_pint`)
   module must be installed to generate FTA-compliant e-invoices.

The United Arab Emirates is introducing mandatory :ref:`electronic invoicing
<localizations/uae/e-invoicing>` for :abbr:`B2B (business-to-business)` and :abbr:`B2G
(business-to-government)` transactions. The system uses the Peppol network and a decentralized
five-corner model: the seller issues the invoice from their accounting software, and the seller's
:abbr:`ASP (Accredited Service Provider)` validates the invoice and sends it to the buyer's ASP.
Then, the buyer's ASP delivers the invoice to the buyer, and both ASPs report the tax data to the
FTA. Only ASPs accredited by the Ministry of Finance can send and receive documents in this network.

The Emirati localization ensures compliance with the FTA requirements by:

- generating invoices, credit notes, and self-billed invoices as a **UBL XML** file in the **PINT
  AE** format, which is the :abbr:`PINT (Peppol International)` billing model adapted for the
  United Arab Emirates and required by the Ministry of Finance;
- adding the fields required by the PINT AE format on contacts, products, taxes, invoices, and
  invoice lines.

.. important::
   - While Odoo continues to progress through its native ASP accreditation journey in preparation
     for the upcoming mandates, Odoo is not an ASP in the United Arab Emirates. Therefore, it does
     not exchange documents with the Peppol network or the FTA directly. Odoo generates a PINT
     AE-compliant document and provides it to the ASP.
   - A connection to an ASP is required to send electronic documents. Use the :ref:`ClearTax
     <localizations/uae/cleartax>` integration, or develop a custom integration with another ASP.
     Custom code is subject to maintenance fees, and the charges of the ASP apply on top.

.. seealso::
   - `United Arab Emirates Ministry of Finance portal <https://mof.gov.ae/en/about-us/initiatives/einvoicing/>`_
   - `PINT AE Billing <https://docs.peppol.eu/poac/ae/pint-ae/>`_

.. _localizations/uae/cleartax:

ClearTax
~~~~~~~~

ClearTax is an :abbr:`ASP (Accredited Service Provider)` that sends the PINT AE documents generated
by Odoo on the Peppol network and reports them to the FTA. It also delivers the documents received
from vendors.

To connect Odoo to ClearTax, :ref:`install <general/install>` the :guilabel:`United Arab Emirates -
ClearTax` (`l10n_ae_cleartax`) module, then follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Settings` and scroll down to the
   :guilabel:`ClearTax Electronic Invoicing` section.
#. Enable :guilabel:`Use ClearTax`.
#. Click :guilabel:`Get ClearTax Credentials` to create a ClearTax account, then enter the secret
   (i.e., confidential private key) provided by ClearTax in the :guilabel:`Secret` field.
#. In the :guilabel:`Incoming Accounting Journal` field, select the purchase journal in which the
   documents received through ClearTax are created.
#. Click :guilabel:`Save`, then return to the :guilabel:`ClearTax Electronic Invoicing` section and
   click :icon:`fa-plug` :guilabel:`Test connection`.

Once ClearTax is configured, the :guilabel:`by ClearTax` option is available in the :guilabel:`Send`
window of confirmed customer invoices, credit notes, and :ref:`self-billed invoices
<localizations/uae/self-invoice>`. :ref:`Simplified invoices <localizations/uae/simplified-invoice>`
are *not* sent to ClearTax.

The :guilabel:`ClearTax Status` of the document is displayed next to the :guilabel:`Invoice Type`
field on the invoice form view:

- the delivery status: :guilabel:`To Send`, :guilabel:`Pending`, :guilabel:`Submitted to Exchange
  Network`, :guilabel:`Delivered to Buyer Network`, :guilabel:`Delivered to Buyer`, or
  :guilabel:`Failed`;
- the reporting status to the FTA, either :guilabel:`Authority Accepted` or :guilabel:`Authority
  Rejected`.

The statuses are updated automatically every 12 hours. To update them manually, click the
:icon:`fa-refresh` (:guilabel:`Synchronize with ClearTax`) icon. Documents received from vendors are
retrieved every 4 hours.

.. note::
   - If a sent document is reset to draft, it gets a new identifier (UUID) and is sent again as a
     new document.
   - :guilabel:`ClearTax Status` and :guilabel:`Authority Status` columns can be added to the
     invoice list view, and the invoices can be grouped by these statuses.

.. _localizations/uae/e-invoicing:

Electronic invoicing
====================

The Emirati localization adds the following to the PDF invoices of a company with a tax ID:

- the word **TAX** in the title of customer invoices and credit notes;
- a :guilabel:`VAT` column and a :guilabel:`VAT Amount` column for each invoice line;
- the :guilabel:`Amount (AED)` column and the :guilabel:`Exchange Rate` for invoices in a foreign
  currency;
- the mention **Supply between United Arab Emirates and** the customer's country, for customers
  located in another :abbr:`GCC (Gulf Cooperation Council)` country.

The :guilabel:`VAT Amount` of each line is also displayed as an optional column on the invoice
lines.

.. _localizations/uae/product-configuration:

Product configuration
---------------------

Each invoice line sent to the FTA must say what is being sold, using a classification code:

- an :abbr:`HS (Harmonized System)` code for **goods**: the customs code of the product, found on
  its customs documents;
- a :abbr:`SAC (Service Accounting Code)` for **services**;
- both codes for products that combine goods and services.

.. example::
   .. list-table::
      :header-rows: 1
      :widths: 15 20 20
      :stub-columns: 1

      * - Product
        - Sold as
        - Codes to set
      * - Laptop
        - Goods
        - HS code
      * - IT consulting
        - Service
        - SAC
      * - Air conditioner, installation included
        - Goods and service
        - HS code and SAC

To set the codes, follow these steps:

#. Go to :menuselection:`Accounting --> Customers --> Products` and open a product.
#. In the :guilabel:`FTA` section of the :guilabel:`Accounting` tab, enable :guilabel:`Is Both Good
   and Service` if the product combines goods and services. Otherwise, Odoo relies on the product's
   :doc:`type <../../inventory_and_mrp/inventory/product_management/configure/type>`.
#. Fill in the codes:

   - :guilabel:`HS Code`: shown for goods.
   - :guilabel:`Service Accounting Code`: shown for services.
   - :guilabel:`RCM Goods Type`: shown for goods; only for goods subject to the :ref:`reverse
     charge mechanism <localizations/uae/rcm>`.

.. note::
   - The codes are copied to the invoice lines while the invoice is in draft. Changing them on the
     product does not update confirmed invoices.
   - Lines without codes on their product, such as discounts or down payments, do not need any.
   - The PINT AE rule **IBR-187-AE** does not define a minimum number of digits for HS and SAC
     codes. As of December 3, 2026, the Ministry of Finance has not published an official list of
     SAC values.

.. _localizations/uae/company-contacts:

Company and contacts
--------------------

The following information must be filled in for the company *and* for its customers and vendors.
Go to :menuselection:`Settings --> Users & Companies --> Companies` for the company, and to the
**Contacts** app for customers and vendors.

.. _localizations/uae/tax-identifiers:

Tax identifiers
~~~~~~~~~~~~~~~

The UAE uses two tax identifiers:

- the :abbr:`TRN (Tax Registration Number)`: the 15-digit VAT registration number. Enter it in the
  :guilabel:`VAT` field of the contact or company form;
- the :abbr:`TIN (Tax Identification Number)`: the first 10 digits of the TRN. It is used as the
  contact's Peppol endpoint. Businesses that are not VAT-registered have a TIN but no TRN.

The e-invoicing fields are in the :guilabel:`Accounting` tab of the contact form
(:guilabel:`Invoicing` tab if the **Accounting** app is not installed), under the
:guilabel:`Customer Invoices` section:

- :guilabel:`eInvoice format`: select :guilabel:`United Arab Emirates (Peppol PINT AE)`. This field
  is empty by default, including for contacts located in the UAE.
- :guilabel:`UAE Tax Identification Number (TIN)`: the contact's 10-digit TIN, used as their Peppol
  endpoint. For contacts located in the UAE, Odoo fills it in automatically with the first 10 digits
  of the :guilabel:`VAT` field. If the contact has no TRN, enter the TIN manually.

  .. note::
     :guilabel:`UAE Tax Identification Number (TIN)` is the Peppol scheme. Click it to select
     another scheme, for example for a contact located outside the UAE.

- :guilabel:`Peppol status`: displayed once the endpoint is filled in. Click :guilabel:`Verify` to
  check whether the contact is registered on Peppol.

.. note::
   The :guilabel:`Accounting` tab is only displayed to users with access rights to invoicing, and
   only on companies and individuals not linked to a company. For a contact person of a company,
   set these fields on the company.

.. important::
   For contacts located *outside* the UAE, set the :guilabel:`eInvoice format` to :guilabel:`United
   Arab Emirates (Peppol PINT AE)` to generate a PINT AE e-invoice for them. If they have a Peppol
   endpoint, enter it with their own scheme.

When sending a customer an invoice or credit note, Odoo checks whether the customer is registered on
Peppol. If the customer is not registered (yet), their endpoint is replaced in the e-invoice by a
predefined endpoint, so the invoice is still reported to the FTA:

- `9900000097` for a **Deemed Supply**, whoever the customer is;
- `9900000099` for an **Exports** invoice to a customer not registered on Peppol;
- `9900000098` for any other customer not registered on Peppol.

.. note::
   There is no predefined endpoint for vendors. A :ref:`self-billed invoice
   <localizations/uae/self-invoice>` can only be sent to a vendor registered on Peppol.

.. admonition:: Definition

   **Deemed supply** is a transaction treated as a taxable sale for UAE VAT purposes (even when no
   payment is received), such as giving away business assets for free, using business goods for
   personal purposes, or holding unsold inventory upon VAT deregistration. It ensures VAT is
   accounted for when input tax was previously recovered.

.. _localizations/uae/legal-registration:

Legal registration
~~~~~~~~~~~~~~~~~~

The legal registration fields are found under the address on the contact form, and under the
:guilabel:`Company Registry` field on the company form.

- :guilabel:`Registration Identifier Type`: the type of document used to register the company:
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

Set the :guilabel:`Invoice Type` field (:guilabel:`Credit Note Type` on credit notes), below the
:guilabel:`Journal` field, to define the legal nature of the invoice. By default, Odoo selects
:guilabel:`Tax` for company customers and :guilabel:`Simplified` for individuals. The type can be
changed while the invoice is in draft.

.. list-table::
   :header-rows: 1
   :widths: 15 20 20
   :stub-columns: 1

   * - Type
     - Use it for
     - Sent through Peppol?
   * - :guilabel:`Tax`
     - Sales from a VAT-registered seller to a business or government customer.
     - Yes
   * - :guilabel:`Simplified`
     - Sales to consumers (B2C). Not allowed for B2B sales or reverse charge supplies.
     - No
   * - :guilabel:`Commercial`
     - Sales from a seller that is not VAT-registered, or supplies outside the scope of UAE VAT.
     - Yes

For **commercial** invoices:

- Set the :guilabel:`Registration Identifier Type` and :guilabel:`Registration Identifier` on the
  customer.
- Use a tax with the :guilabel:`O - Services outside scope of tax` category on every line.
- Only the **Free Trade Zone**, **Continuous Supply**, **Supply through e-commerce**, and
  **Disclosed Agent Billing** transaction types can be selected.

.. note::
   - When the type is :guilabel:`Simplified`, the :guilabel:`Transaction Type` field, the
     :guilabel:`FTA` section of the :guilabel:`Other Info` tab, and the e-invoicing columns of the
     invoice lines are hidden.
   - :ref:`Self-billed invoices <localizations/uae/self-invoice>` have no invoice type: they are
     always sent as tax invoices.
   - Some persons and transactions are excluded from e-invoicing by Ministerial Decision No. 243 of
     2025 (Article 4).
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
- Description: Mechanism that transfers the obligation to account for VAT from the non-resident
  supplier to the UAE VAT-registered recipient.
- Mechanism: The recipient declares VAT as both output VAT and input VAT in the VAT return. This
  typically results in a net-zero impact when fully recoverable.
- Application: Commonly used for imported services and cross-border B2B transactions where the
  supplier has no UAE VAT registration.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. tip::
   To prevent a rule from appearing on a paycheck, go to :menuselection:`Payroll --> Configuration
   --> Rules`. Click on :guilabel:`UAE Employee Payroll Structure`, select the rule to hide, and
   uncheck :guilabel:`Appears on Payslip`.
=======
.. tip::
   To display the :guilabel:`Item Type`, :guilabel:`HS Code`, :guilabel:`Service Accounting Code`,
   and :guilabel:`RCM Goods Type` columns on the invoice lines, click the
   :icon:`oi-settings-adjust` (:guilabel:`optional columns`) icon and select the columns to
   display.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
.. _localizations/uae/tax-return:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. _localizations/uae/end-of-service-provision:
=======
.. _localizations/uae/transaction-types:
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
VAT return (VAT201)
-------------------

The UAE :ref:`VAT Return report <accounting/tax-returns/vat-report>` includes:

- Output VAT
- Input VAT
- Reverse charge VAT
- Zero-rated and exempt sales

 .. note::
    The report structure follows the official :abbr:`FTA (Federal Tax Authority)` format and can
    be exported in both Excel and PDF formats for manual submission.

.. _localizations/uae/corporate-tax-report:

Corporate tax report
--------------------

The UAE Corporate Tax Report helps companies prepare for compliance with local corporate tax
regulations. The report is found under :menuselection:`Accounting --> Reporting --> Corporate Tax
Report` and includes:

- Net profit
- Exempt income
- Allowable deductions
- Adjustments for non-deductible (disallowed) expenses
- Corporate tax amount

As part of this report, users can set :ref:`exempt income
<localizations/uae/exempt-income-accounts>`, :ref:`allowable deductions
<localizations/uae/allowable-deductions-accounts>`, and :ref:`disallowed expenses accounts
<localizations/uae/disallowed-expenses>`.

.. important::
   No default fiscal categories, disallowed expenses, allowable deduction accounts, or exempt income
   accounts are configured. Users must classify them manually according to their tax situation.

.. _localizations/uae/exempt-income-accounts:

Exempt income accounts
~~~~~~~~~~~~~~~~~~~~~~

Exempt income generally refers to revenue that is not subject to corporate tax under UAE rules.
Examples may include:

- Dividends received from qualifying shareholdings
- Capital gains on the sale of qualifying shares

To classify exempt income, navigate to the :doc:`chart of accounts
<../accounting/get_started/chart_of_accounts>`, open the relevant account, and assign the tag
:guilabel:`Corporate Tax Report – Exempted Income Accounts`. Tagging these accounts ensures that
exempt income is reported accurately without being included in the taxable base.

.. _localizations/uae/allowable-deductions-accounts:

Allowable deductions accounts
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Allowable deductions are expenses that are incurred solely for business purposes. Examples
include:

- Employee salaries and benefits
- Office rent, utilities, and professional services

To classify allowable deductions, navigate to the :doc:`chart of accounts
<../accounting/get_started/chart_of_accounts>`, open the relevant expense account, and assign the
tag :guilabel:`Corporate Tax Report – Allowable Deductions Accounts`. Tagging these accounts ensures
that they effectively reduce taxable profits.

.. _localizations/uae/disallowed-expenses:

Disallowed expenses
~~~~~~~~~~~~~~~~~~~

Some expenses are not deductible for corporate tax purposes. Examples include:

- Fines and penalties (e.g., traffic or administrative violations)
- Non-business or personal expenses
- Excessive entertainment costs beyond permitted limits
- Certain related-party costs that do not meet transfer-pricing requirements

To configure these expenses, navigate to the :doc:`chart of accounts
<../accounting/get_started/chart_of_accounts>`, open the relevant account, and assign a fiscal
category. Then, in the :guilabel:`Fiscal Rates` tab, configure the start date and the fiscal rate.

.. _localizations/uae/automatic-currency-rates:

Automatic currency rates
------------------------
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
End of service provision
------------------------
=======
Transaction types
~~~~~~~~~~~~~~~~~
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
The UAE localization includes automatic synchronization of foreign :ref:`currency rates
<multi-currency/config-rates>` through a built-in connection with the Central Bank of the UAE.
Exchange rates are retrieved :ref:`automatically <multi-currency/automatic-update>` and applied
across transactions when the :guilabel:`Automatic Currency Rates` option is enabled.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
The provision is defined as the total monthly allowance *divided* by 30 and then *multiplied* by the
number of days set in the field :guilabel:`Number of days` at the bottom of a contract's form.

The provision is then calculated via a salary rule associated with two accounts: the **End Of
Service Indemnity (Expense account)** and the **End of Service Provision (Non-current Liabilities
account)**. The latter is used to pay off the **end of service amount** by settling it with the
**payables account**.
=======
The field next to the :guilabel:`Invoice Type` field contains the transaction type, if applicable.
Select one or several types describing the nature of the transaction, or leave it empty if none
applies. The transaction type is sent to the FTA as a sequence of eight flags, one per type, which
Odoo builds from the selected options.

.. list-table::
   :header-rows: 1
   :widths: 15 20 20
   :stub-columns: 1

   * - Transaction type
     - Meaning
     - Additional requirement
   * - Free Trade Zone
     - Supply of goods or services in a free trade zone.
     - Set the :guilabel:`Beneficiary ID` (TRN or TIN of the beneficiary) in the :guilabel:`Other
       Info` tab, under the :guilabel:`FTA` section.
   * - Deemed Supply
     - Supply of goods or services without payment (consideration).
     - No payment means are sent.
   * - Profit Margin Scheme
     - Supply of goods under the profit margin scheme.
     -
   * - Summary
     - Several supplies of goods or services to the same person within the same calendar month.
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
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

.. note::
<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
   Rates are updated automatically, but can also be :ref:`manually updated
   <multi-currency/manual-update>` when necessary.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
   The end of service amount is calculated based on the gross salary and the start and end dates of
   the employee’s contract.
=======
   The invoicing period is only sent for **Summary** invoices, or when the invoice's
   :ref:`payment terms <localizations/uae/billing-frequency>` have a billing frequency. When every
   line of the invoice has a start and end date, the period goes from the earliest start date to
   the latest end date. Otherwise, the delivery date, or the invoice date, is used.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
.. _localizations/uae/invoicing-language:
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
.. _localizations/uae/invoices:
=======
.. _localizations/uae/tax-invoice:
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
Invoicing language
==================
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
Invoices
--------
=======
Tax invoice
~~~~~~~~~~~
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04

<<<<<<< 11b5fca68b92db5188f210dc050612c242cf0401
Invoices can be issued in different languages to meet regional or customer-specific requirements at
two levels:

- Customer level: To assign a preferred language to a customer, go to :menuselection:`Accounting -->
  Customers --> Customers` or :menuselection:`Point of Sale --> Orders --> Customers`, and open the
  relevant customer form.  In the :guilabel:`Language` field, update the language preference. All
  documents for that customer are then automatically generated in the selected language.
- Company level: To add Arabic as a secondary language to meet business needs:

  - For :guilabel:`Tax Invoices`: Go to :menuselection:`Accounting --> Configuration --> Settings`,
    in the :guilabel:`Customer Invoices` section.
  - For Point of Sale receipts: Go to :menuselection:`Point of Sale --> Configuration --> Settings`,
    and navigate to the :guilabel:`Bills & Receipts` section.

  Then, enable the :guilabel:`Gulf Cooperation Council Format` option, and :guilabel:`Save`.

.. _localizations/uae/invoice-types:

Invoice types
=============

The type of invoice to be issued depends on the following criteria:

- :guilabel:`Tax Invoices (B2B)`: A :guilabel:`Tax Invoice`, used for business-to-business
  transactions, contains all the details required for VAT recovery, including the supplier and
  customer legal names, addresses, :abbr:`TRN (Tax Registration Number)` numbers (where applicable),
  itemized VAT amounts, and total amounts. This is the standard document required when a customer
  intends to reclaim VAT.
- :guilabel:`Simplified Tax Invoices (B2C)`: A :guilabel:`Simplified Tax Invoice` is primarily
  used for business-to-consumer (B2C) transactions, where the customer is not expected to reclaim
  VAT. It contains reduced customer information (customer :abbr:`TRN (Tax Registration Number)` is
  not required), focusing instead on supplier details, VAT charged, and the total amount payable.

.. important::
   A :guilabel:`Simplified Tax Invoice` is still a legally valid tax invoice under VAT law.
||||||| c0d081028a6f3f413a5187dd3349154a170b0520
The UAE localization package allows the generation of invoices in English, Arabic, or both. The
localization also includes a line to display the **VAT amount** per line.
=======
A tax invoice is the standard document for supplies by a VAT-registered seller to a B2B or B2G
customer. It includes VAT details and allows the buyer to recover input VAT. It is sent as a PINT AE
invoice with code 380. Credit notes that correct it use code 381.

The following fields are required:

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
- Lines: quantity, price, and a tax with the :guilabel:`O - Services outside scope of tax` category.
  The VAT amount in AED and the line amount in AED are not required.

Invoices of the :guilabel:`Commercial` type can only be combined with the **Free Trade Zone**,
**Continuous Supply**, **Supply through e-commerce**, and **Disclosed Agent Billing** transaction
types.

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

- :guilabel:`VAT`: the vendor's TRN. The :ref:`Peppol endpoint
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
   - Self-billed invoices do not have a :guilabel:`Bill Type`: they are always sent as tax invoices.
   - The :guilabel:`Send` button is only displayed on confirmed bills recorded in a self-billing
     journal. When sending, Odoo verifies that the vendor is registered on Peppol. If the vendor is
     not registered, the self-billed invoice is not sent to :ref:`ClearTax
     <localizations/uae/cleartax>`.

To correct a self-billed invoice, create a :doc:`credit note
<../accounting/customer_invoices/credit_notes>` from the bill and set the :ref:`credit note
reason <localizations/uae/credit-notes>` before sending it.

On receiving a self-billed invoice, the supplier records it as their sale and does *not* issue
their own invoice for the same transaction. If something is incorrect, the supplier asks the
customer to correct it with a self-billed credit note and a new self-billed invoice.

.. _localizations/uae/credit-notes:

Credit notes
------------

To create a credit note, go to :menuselection:`Accounting --> Customers --> Credit Notes`, or click
:guilabel:`Credit Note` on a customer invoice. When creating a credit note from a customer invoice,
select a reason in the :guilabel:`Reason` field. The available reasons are listed below.

PINT AE credit notes, including self-billed ones, require the following fields in the
:guilabel:`Other Info` tab, under the :guilabel:`FTA` section:

- :guilabel:`Reason`: the reason for the credit note:

  - :guilabel:`Supply was cancelled`
  - :guilabel:`Tax treatment changed due to change in nature of supply`
  - :guilabel:`Previously agreed consideration was altered (e.g., bad debt relief)`
  - :guilabel:`Recipient returned goods or services in full or in part`
  - :guilabel:`Tax was charged or tax treatment was applied in error`
  - :guilabel:`Volume Discount`

- :guilabel:`Reversal of`: the invoice that the credit note corrects. It is filled in automatically
  when the credit note is created from the invoice. It is not required if the reason is
  :guilabel:`Volume Discount`.

.. _localizations/uae/payment-terms-methods:

Payment terms and methods
-------------------------

.. _localizations/uae/billing-frequency:

Billing frequency
~~~~~~~~~~~~~~~~~

In the UAE, an e-invoice can state how often a customer is billed (for example, monthly or
quarterly). To configure a billing frequency, go to :menuselection:`Accounting --> Configuration -->
Payment terms`, select or create a :doc:`payment terms
<../accounting/customer_invoices/payment_terms>`, and set a frequency in the :guilabel:`Billing
Frequency` field.

.. note::
   - The default payment terms already have billing frequencies configured (for example, the
     :guilabel:`30 Days` payment terms are already set to a `Monthly` :guilabel:`Billing
     Frequency`).
   - If the billing frequency is :guilabel:`Others`, define the frequency in the invoice's
     :doc:`terms and conditions <../accounting/customer_invoices/terms_conditions>`.
   - When payment terms have a billing frequency set, the related e-invoice sent includes both the
     invoicing period (start and end date) *and* the billing frequency of the invoice.

.. _localizations/uae/payment-means:

Payment means
~~~~~~~~~~~~~

The e-invoice includes a payment means code, determined by the invoice's :ref:`payment method
<accounting/payments/payment-methods>` and bank account. PINT AE supports more `payment means codes
<https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/codelist/UNCL4461/>`_, but Odoo only sends the
following ones:

- `30 - Credit transfer`: the payment method belongs to a bank journal, or a :guilabel:`Recipient
  Bank` is set on the invoice. If a :guilabel:`Recipient Bank` is set, its account number is also
  sent.
- `10 - In cash`: the payment method belongs to a cash journal.
- `1 - Instrument not defined`: in all other cases.

Credit notes and invoices with the **Deemed Supply** transaction type do not include payment means.
>>>>>>> d7edd0859727f764bda42e113f715adf6e2fcd04
