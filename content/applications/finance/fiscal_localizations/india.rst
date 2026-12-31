=====
India
=====

.. _localizations/india/modules:

Modules
=======

:ref:`Install <general/install>` the following modules to get all the features of the Indian
localization:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Indian - Accounting`
     - `l10n_in`
     - Default :ref:`fiscal localization package <fiscal_localizations/packages>`
   * - :guilabel:`Indian E-invoicing`
     - `l10n_in_edi`
     - :ref:`Indian e-invoicing integration <localizations/india/e-invoicing>`
   * - :guilabel:`Indian E-waybill`
     - `l10n_in_ewaybill`
     - :ref:`Indian E-way bill integration <localizations/india/e-waybill>`
   * - :guilabel:`Indian E-waybill Stock`
     - `l10n_in_ewaybill_stock`
     - :ref:`E-waybill creation from the Inventory app <localizations/india/e-waybill-stock>`
   * - :guilabel:`Indian - Accounting Reports`
     - `l10n_in_reports`
     - Adds the :ref:`Indian GST Return filing <localizations/india/gstr>` and the :ref:`Indian
       Tax reports <localizations/india/gstr_reports>`.
   * - :guilabel:`Indian - Bill Of Entry`
     - `l10n_in_boe`
     - :ref:`Bill of Entry (BOE) <localizations/india/bill-of-entry>` support for imports and
       customs duty landed costs.

.. seealso::
   :doc:`Indian Payroll localization documentation <../../hr/payroll/payroll_localizations/india>`

.. _localizations/india/overview:

Localization overview
=====================

The Indian localization provides various features to meet the accounting requirements and standard
business practices in India. The following features are available in the :guilabel:`Indian
Integration` section of the **Accounting** settings:

- :guilabel:`TDS` and :guilabel:`TCS`: Activate these to enable the :ref:`TDS and TCS
  <localizations/india/tds-tcs>` features.
- :guilabel:`Bill of Entry (BOE)`: Enable to record :ref:`Bill of Entry
  <localizations/india/bill-of-entry>` details for imports and customs duties.
- :guilabel:`GST Registration Details`: Select the company's :guilabel:`Registration Type`:

  - :guilabel:`Regular Scheme`: Select this option if the business is registered as a regular GST
    taxpayer.
  - :guilabel:`Composition Scheme`: Select this option if the business has opted for the
    :ref:`GST Composition Scheme <localizations/india/composition>`.
  - Leave the field empty if the business is not registered under GST.

  Once a registration type is selected, enter the company's :guilabel:`GST Number`. A registration
  type is required to use the e-invoice, e-waybill, GST e-filing, vendor e-invoiced document
  fetching, and GST number status check features.
- :guilabel:`E-Invoicing`: Connects to the :ref:`e-invoice <localizations/india/e-invoicing>`
  :abbr:`NIC (National Informatics Center)` portal to submit invoices.
- :guilabel:`E-Way bill`: Connects to the :ref:`e-waybill <localizations/india/e-waybill>`
  :abbr:`NIC (National Informatics Center)` portal to generate e-waybills.
- :guilabel:`GST Reports & E-Filing`: Enable the feature to facilitate :ref:`GST return filing
  <localizations/india/gstr>` and connect with the GST portal to submit GSTR-1 and retrieve GSTR-2B.
- :guilabel:`Check GST Number Status`: Enable to verify the :ref:`GSTIN Status
  <localizations/india/gstin_status>`.
- :guilabel:`Fetch Vendor E-Invoiced Document`: Helps in creating draft vendor bills using e-invoice
  data submitted by vendors on the GST portal.
- :guilabel:`Disable B2C HSN Reporting`: Excludes HSN details from B2C supplies. This is only
  allowed if the aggregate turnover in the preceding financial year did not exceed ₹5 crore.
- :guilabel:`HSN/SAC Validation`: Sets the number of HSN/SAC code digits to validate, based on the
  company's :abbr:`AATO (Aggregate Annual Turnover)`.

.. important::
   Tick the :guilabel:`Production Environment` checkbox to start using Indian services in the
   production environment. If you want to use the testing environment then keep the checkbox
   unchecked. :doc:`Developer mode <../../general/developer_mode>` must be activated to see the
   checkbox.

.. _localizations/india/company:

Company
-------

To configure your company information, open the **Settings** app, scroll down to the
:guilabel:`Companies` section, click :guilabel:`Update Info`, and configure the following:

- :guilabel:`Company Name`
- :guilabel:`Address`, including the :guilabel:`Street`, :guilabel:`City`, :guilabel:`State`,
  :guilabel:`ZIP`, and :guilabel:`Country`
- :guilabel:`PAN`: essential for determining the type of taxpayer.
- :guilabel:`GSTIN`: necessary for generating e-Invoices, E-waybills and filing GST returns.

.. _localizations/india/gsp_configuration:

GSP configuration
-----------------

To use the :ref:`e-Invoicing <localizations/india/e-invoicing>`,
:ref:`E-Way bill <localizations/india/e-waybill>`, and
:ref:`GST return filing <localizations/india/gstr>` services in Odoo, configure :guilabel:`BVM IT
Consulting Services India Private Limited` as the :abbr:`GSP (GST Suvidha Provider)`. To do so,
follow these steps:

#. If needed, :ref:`upgrade <general/upgrade>` the :guilabel:`Indian - Accounting` (`l10n_in`)
   module.
#. Go to :menuselection:`Accounting --> Configuration --> Settings`.
#. Scroll down to the :guilabel:`Select GSP Provider` section, and set the :guilabel:`GSP` field to
   :guilabel:`BVM IT Consulting`.
#. :ref:`Log into the NIC e-invoice portal <localizations/india/e-invoicing-api>` and the :ref:`NIC
   E-Way bill portal <localizations/india/e-waybill-api>` and create a new API user for each.
#. Go to :menuselection:`Accounting --> Configuration --> Settings`, scroll down to the
   :guilabel:`Indian Integration` section, and enter the new :guilabel:`Username` and
   :guilabel:`Password` for the :ref:`e-Invoicing <localizations/india/e-invoicing-configuration>`
   and :ref:`E-Way bill <localizations/india/e-waybill-configuration>` features.

.. _localizations/india/composition:

GST composition scheme
----------------------

The **GST Composition Scheme** is a simplified tax mechanism for small taxpayers whose aggregate
turnover does not exceed the limit set by the government (₹1.5 crore for suppliers of goods and ₹50
lakh for service providers). Unlike regular taxpayers, composition dealers:

- Pay tax at a fixed percentage of their turnover;
- Cannot claim :abbr:`ITC (Input Tax Credit)` on their purchases;
- Cannot collect tax from their customers or issue tax invoices. They issue a **Bill of Supply**
  instead;
- Cannot make inter-state outward supplies of goods.

Composition dealers file the following returns:

- **CMP-08**: quarterly statement used to declare and pay tax, due by the **18th of the month
  following the quarter**.
- **GSTR-4**: annual return, due by **30th June following the end of the financial year**.

.. seealso::
   :ref:`localizations/india/composition-returns`

.. _localizations/india/composition-configuration:

Configuration
~~~~~~~~~~~~~

To register a company under the composition scheme, follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Settings` and scroll down to the
   :guilabel:`Indian Integration` section.
#. Under the :guilabel:`GST Registration Details` setting, set the :guilabel:`Registration Type` to
   :guilabel:`Composition Scheme`.
#. Enter the company's :guilabel:`GST Number`.
#. Select the applicable composition :guilabel:`Tax Rate`:

   - :guilabel:`1% for Manufacturers and Traders`
   - :guilabel:`5% for Restaurants`
   - :guilabel:`6% for Service Providers`

#. Click :guilabel:`Save`.

When the :guilabel:`Composition Scheme` is selected, Odoo automatically:

- activates the taxes applicable to composition dealers: the purchase taxes without input tax
  credit :guilabel:`(No ITC)`, the reverse charge purchase taxes, and the nil-rated, exempt, and
  non-GST taxes. All other GST taxes are archived.
- removes the default sales tax and sets :guilabel:`5% GST P (No ITC)` as the default purchase
  tax.
- hides features that do not apply to composition dealers: :guilabel:`E-Invoicing`,
  :guilabel:`Fetch Vendor E-Invoiced Document`, :guilabel:`Disable B2C HSN Reporting`, and
  :guilabel:`HSN/SAC Validation`.
- sets the tax return periodicity to quarterly if the :guilabel:`Indian - Accounting Reports`
  (`l10n_in_reports`) module is :doc:`installed <../../general/apps_modules>`.

.. _localizations/india/composition-sales:

Customer invoices
~~~~~~~~~~~~~~~~~

As composition dealers cannot collect tax from customers, leave the :guilabel:`Taxes` field empty
on customer invoice lines. The tax due is computed on the turnover using the composition
:guilabel:`Tax Rate` in the :ref:`CMP-08 report <localizations/india/cmp-08_report>`.

When printed, the invoice PDF report is titled **Bill of Supply** and includes the mention
:guilabel:`Composition Taxable Person – Not Eligible to Collect Tax on Supplies` in the footer.

.. image:: india/composition-bill-of-supply.png
   :alt: Bill of Supply issued by a composition dealer

.. important::
   Customer invoices with GST taxes or with an inter-state place of supply are flagged by the
   :ref:`CMP-08 validation checks <localizations/india/cmp-08>`.

.. _localizations/india/composition-purchases:

Vendor bills
~~~~~~~~~~~~

As composition dealers cannot claim input tax credit, use the :guilabel:`(No ITC)` taxes on vendor
bills (e.g., :guilabel:`5% GST P (No ITC)`). The GST amount is added to the cost of the purchased
goods or services instead of being recorded as a recoverable tax.

For purchases subject to the reverse charge mechanism, use the reverse charge purchase taxes
(e.g., :guilabel:`5% GST RC`). The tax payable on these purchases is reported in the
:ref:`CMP-08 report <localizations/india/cmp-08_report>`.

.. _localizations/india/self-invoice:

Self-invoices
=============

Under the :abbr:`RCM (Reverse Charge Mechanism)`, the recipient must issue a **self-invoice** for
supplies received from an **unregistered** supplier or for **import of services** from an
**overseas** supplier.

To create a self-invoice, create a vendor bill and select :guilabel:`Self Invoice` as journal. Apply
the related **reverse charge** GST tax(es), and :guilabel:`Confirm`. Click :guilabel:`Print Self
Invoice` to print the invoice.

.. note::
   The :guilabel:`Self Invoice` journal is created by default with the Indian localization. To use
   another purchase journal, enable the :guilabel:`Self Invoice` option in the :guilabel:`Advanced
   Settings` tab of that journal.

.. _localizations/india/e-invoicing:

e-Invoice system
================

Odoo is compliant with the **Indian Goods and Services Tax (GST) e-Invoice system** requirements.

.. note::
   The e-Invoice system is not available for companies registered under the :ref:`GST Composition
   Scheme <localizations/india/composition>`, as composition dealers issue a **Bill of Supply**
   instead of a tax invoice.

Setup
-----

.. _localizations/india/e-invoicing-api:

NIC e-Invoice registration
~~~~~~~~~~~~~~~~~~~~~~~~~~

You must register on the :abbr:`NIC (National Informatics Centre)` e-Invoice portal to get your
**API credentials**. You need these credentials to :ref:`configure your Odoo Accounting app
<localizations/india/e-invoicing-configuration>`.

#. Log in to the `NIC e-Invoice portal <https://einvoice1.gst.gov.in/>`_ by clicking
   :guilabel:`Login` and entering your :guilabel:`Username` and :guilabel:`Password`;

   .. note::
      If you are already registered on the NIC portal, you can use the same login credentials.

#. From the dashboard, go to :menuselection:`API Registration --> User Credentials --> Create API
   User`;
#. After that, you should receive an :abbr:`OTP (one-time password)` code on your registered mobile
   number. Enter the OTP code and click :guilabel:`Verify OTP`;
#. Select :guilabel:`Through GSP` for the API interface, set :guilabel:`BVM IT Consulting Services
   India Private Limited` as GSP, and type in a :guilabel:`Username` and :guilabel:`Password` for
   your API. Once it is done, click :guilabel:`Submit`.

.. _localizations/india/e-invoicing-configuration:

Configuration in Odoo
~~~~~~~~~~~~~~~~~~~~~

To enable the e-Invoice service in Odoo, go to to the :guilabel:`Indian Integration` section of the
**Accounting** settings, activate the :guilabel:`E-Invoicing` feature, and enter the
:guilabel:`Username` and :guilabel:`Password` previously set for the API.

Additionally, make sure the :ref:`GSP field is configured <localizations/india/gsp_configuration>`.

.. _localizations/india/e-invoicing-workflow:

Workflow
--------

.. _localizations/india/generate-e-invoice:

Generate e-Invoice
~~~~~~~~~~~~~~~~~~

Once an invoice is confirmed, click the :guilabel:`Send` button to open the wizard. Select
:guilabel:`E-Invoicing`, then click the :guilabel:`Generate` button. Odoo will upload the
JSON-signed file of the invoice to the NIC e-Invoice portal.

.. note::
   You can find the JSON-signed file and check the e-Invoicing status in the chatter.

.. _localizations/india/invoice-pdf-report:

Invoice PDF report
~~~~~~~~~~~~~~~~~~

Once an invoice is validated and submitted, the invoice PDF report can be printed. The report
includes the :abbr:`IRN (Invoice Reference Number)`, :guilabel:`Acknowledgement` (number and date)
and QR code. These certify that the invoice is a valid fiscal document.

.. image:: india/invoice-report.png
   :alt: IRN and QR code

.. _localizations/india/edi-cancellation:

e-Invoice cancellation
~~~~~~~~~~~~~~~~~~~~~~

To cancel an e-Invoice, click the :guilabel:`Request Cancel` button on the related invoice. In the
:guilabel:`Cancel E-Invoice` window, fill out the :guilabel:`Cancel Reason` and :guilabel:`Cancel
Remarks`.

.. note::
   - You can find the e-Invoicing status in the chatter.

.. _localizations/india/e-invoice-negative-lines:

Management of negative lines in e-Invoices
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Negative lines are typically used to represent discounts or adjustments associated with specific
products or global discounts. The government portal prohibits the submission of data with negative
lines, which means they need to be converted based on the HSN code and GST rate. This is done
automatically by Odoo.

.. example::

   Consider the following example:

   +---------------------------------------------------------------------------------------------------+
   |                                     **Product Details**                                           |
   +=======================+==============+==================+==============+==============+===========+
   | **Product Name**      | **HSN Code** | **Tax Excluded** | **Quantity** | **GST Rate** | **Total** |
   +-----------------------+--------------+------------------+--------------+--------------+-----------+
   | Product A             |  123456      |  1,000           |  1           |  18%         |  1,180    |
   +-----------------------+--------------+------------------+--------------+--------------+-----------+
   | Product B             |  239345      |  1,500           |  2           |  5%          |  3,150    |
   +-----------------------+--------------+------------------+--------------+--------------+-----------+
   | Discount on Product A |  123456      |  -100            |  1           |  18%         |  -118     |
   +-----------------------+--------------+------------------+--------------+--------------+-----------+

   Here's the transformed representation:

   +-------------------------------------------------------------------------------------------------------------+
   |                                         **Product Details**                                                 |
   +==================+==============+==================+==============+==============+==============+===========+
   | **Product Name** | **HSN Code** | **Tax Excluded** | **Quantity** | **Discount** | **GST Rate** | **Total** |
   +------------------+--------------+------------------+--------------+--------------+--------------+-----------+
   | Product A        |  123456      |  1,000           |  1           |  100         |  18%         |  1,062    |
   +------------------+--------------+------------------+--------------+--------------+--------------+-----------+
   | Product B        |  239345      |  1,500           |  2           |  0           |  5%          |  3,150    |
   +------------------+--------------+------------------+--------------+--------------+--------------+-----------+

   In this conversion, negative lines have been transformed into positive discounts, maintaining
   accurate calculations based on the HSN Code and GST rate. This ensures a more straightforward and
   standardized representation in the E-invoice records.

.. _localizations/india/price-adjustment-credit-debit-notes:

Managing price adjustment credit/debit notes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

:ref:`Customer credit <accounting/credit_notes/issue-credit-note>` and :ref:`debit notes
<accounting/credit_notes/issue-debit-note>` can be issued either:

- to change the quantity, such as when goods are returned, additional goods are supplied, or refunds
  are issued.
- to change the amount, without changing the quantity.

.. important::
   Under GST, these two cases must be reported differently. For price-only corrections, no reduction
   or increase in quantity should be declared in e-Invoices or GST returns, since no goods were
   actually moved.

In the :guilabel:`Other Info` tab of the credit or debit note, select the appropriate
:guilabel:`Adjustment Type`:

- :guilabel:`Standard`: Select when the quantity changes.
- :guilabel:`Price Adjustment`: Use when only the amount changes. Odoo automatically:

  - reports both the quantity and unit price as zero in the e-Invoice, while the taxable value and
    GST amounts are reported as usual;
  - excludes the note's quantity from the HSN summary in the :ref:`GSTR-1 return
    <localizations/india/gstr-1>`;
  - leaves the invoiced quantity of the related sales order unchanged.

.. example::
   A customer is invoiced for 10 units at ₹1,000 each, plus 18% GST.

   - **Two units are returned**: Create a credit note for 2 units at ₹1,000 with the
     :guilabel:`Standard` adjustment type. The e-Invoice reports a quantity of 2, the HSN quantity
     in GSTR-1 is reduced by 2, and the sales order shows 8 units invoiced.
   - **Post-sales discount of ₹500**: Create a credit note for ₹500 with the
     :guilabel:`Price Adjustment` selected as the adjustment type. The e-Invoice reports both the
     quantity and unit price as zero, with a taxable value of ₹500 and GST of ₹90. The HSN quantity
     in GSTR-1 is not affected, and the sales order still shows 10 units invoiced.

.. _localizations/india/e-invoice-self-invoice:

Electronic self-invoice
~~~~~~~~~~~~~~~~~~~~~~~

To send :ref:`Self invoices <localizations/india/self-invoice>` and their related credit/debit
notes to the governmental e-Invoice portal, once **posted**, click :guilabel:`Send`, select
:guilabel:`E-Invoicing`, and click :guilabel:`Generate`.

.. _localizations/india/verify-e-invoice:

GST e-Invoice verification
~~~~~~~~~~~~~~~~~~~~~~~~~~

After submitting an e-Invoice, you can verify if the invoice is signed from the GST e-Invoice system
website itself.

#. Download the JSON file from the attached files. It can be found in the chatter of the related
   invoice;
#. Open the `NIC e-Invoice portal <https://einvoice1.gst.gov.in/>`_ and go to
   :menuselection:`Search --> Verify Signed Invoice`;
#. Select the JSON file and submit it. If the file is signed, the portal displays :guilabel:`This is
   Digitally Signed Invoice` along with the details of the digital signature certificate.

.. _localizations/india/e-waybill:

E-Way bill
==========

.. _localizations/india/e-waybill-setup:

Setup
-----

Odoo is compliant with the **Indian Goods and Services Tax (GST) E-waybill system** requirements.

.. _localizations/india/e-waybill-api:

API registration on NIC E-Way bill
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

You must register on the :abbr:`NIC (National Informatics Centre)` E-Way bill portal to create your
**API credentials**. You need these credentials to :ref:`configure your Odoo Accounting app
<localizations/india/e-waybill-configuration>`.

#. Log in to the `NIC E-Way bill portal <https://ewaybillgst.gov.in/>`_ by clicking
   :guilabel:`Login` and entering your :guilabel:`Username` and :guilabel:`Password`;
#. From your dashboard, go to :menuselection:`Registration --> For GSP`;
#. Click :guilabel:`Send OTP`. Once you have received the code on your registered mobile number,
   enter it and click :guilabel:`Verify OTP`;
#. Check if :guilabel:`BVM IT Consulting Services India Private Limited` is already on the
   registered GSP/ERP list. If so, use the username and password used to log in to the NIC portal.
   Otherwise, follow the next step.

#. Select :guilabel:`Add/New`, select :guilabel:`BVM IT Consulting Services India Private Limited`
   as the :guilabel:`GSP Name`, create a :guilabel:`Username` and a :guilabel:`Password` (maximum
   15 characters) for the API, and click :guilabel:`Add`.

.. _localizations/india/e-waybill-configuration:

Configuration in Odoo
~~~~~~~~~~~~~~~~~~~~~

To enable the E-Way bill service in Odoo, go to the :guilabel:`Indian Integration` section of the
**Accounting** settings, activate the :guilabel:`E-Way bill` feature, and enter the
:guilabel:`Username` and :guilabel:`Password`.

Additionally, make sure the :ref:`GSP field is configured <localizations/india/gsp_configuration>`.

.. _localizations/india/e-waybill-workflow:

Workflow
--------

.. _localizations/india/generate-e-waybill:

Create E-waybill from invoice
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To generate an E-Way bill, confirm the customer invoice/vendor bill and click :guilabel:`Create
e-Waybill`. Enter the necessary details and click :guilabel:`Generate e-Waybill` to proceed.

If the :ref:`e-Invoice <localizations/india/generate-e-invoice>` of the invoice is already
generated, the E-Way bill is generated from its :abbr:`IRN (Invoice Reference Number)`. In this
case, only the transportation details are required, as the document details are taken from the
e-Invoice.

.. note::
   - You can find the JSON-signed file in the attached files in the chatter.
   - E-Way bills cannot be created from credit notes and vendor debit notes, including those of
     :ref:`self invoices <localizations/india/self-invoice>`. Instead, create the E-Way bill from
     the related :ref:`stock transfer <localizations/india/e-waybill-stock>`, such as a sales
     return.

You can print the invoice PDF report once you have submitted the E-Way bill. The report includes the
**E-Way bill number** and the **E-Way bill validity date**.

.. image:: india/e-waybill-invoice-report.png
   :alt: E-way bill acknowledgment number and date

.. _localizations/india/e-waybill-stock:

Create from inventory
~~~~~~~~~~~~~~~~~~~~~

To create E-Way bills from :doc:`receipts and deliveries
</applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations>` in the Inventory
app, follow these steps:

#. Go to :menuselection:`Inventory --> Operations --> Deliveries` or :menuselection:`Inventory -->
   Operations --> Receipts` and select an existing delivery order/receipt or create a new one.

#. Click :guilabel:`Create e-Waybill / Challan`.

   .. note::
      To create an E-way bill:

      - A delivery order must be in the :guilabel:`Done` state (i.e., validated)
      - A receipt must have the :guilabel:`Ready` or :guilabel:`Done` state.

#. Click :guilabel:`Generate e-Waybill` to validate the E-Way bill and send it to the NIC E-Way
   bill portal.

   .. tip::
      To use the E-Way bill as a challan for goods deliveries without sending it to the NIC
      E-Waybill portal, click :guilabel:`Use as Challan`.

To print the E-waybill or the challan, click the :icon:`settings` :guilabel:`(gear)` icon and select
:icon:`print` :guilabel:`Ewaybill / Delivery Challan`.

.. _localizations/india/e-waybill-cancellation:

E-Way bill cancellation
~~~~~~~~~~~~~~~~~~~~~~~

To cancel an E-Way bill, click the :guilabel:`e-Waybill` smart button on the related invoice/bill,
or :guilabel:`e-Waybill / Challan` on the related transfer, and then :guilabel:`Cancel e-Waybill`.
In the :guilabel:`Cancel Ewaybill` window, fill out the :guilabel:`Cancel Reason` and
:guilabel:`Cancel Remarks` fields.

.. note::
   Once the E-Way bill cancellation requested, the JSON-signed file is submitted to the government
   portal. You can check the JSON file in the chatter.

.. _localizations/india/gstin_status:

Indian Check GSTIN Status
=========================

The :guilabel:`Indian - Check GST Number Status` allows you to verify the status of a
:abbr:`GSTIN (Goods and Services Tax Identification Number)` directly from Odoo.

To verify the status of a contact's GST number, access the customer's/vendor's form and click
:guilabel:`Check GSTIN Status` next to the :guilabel:`GSTIN` field.

To verify the status of a GST number entered on an invoice/bill, access the invoice/bill and click
the :icon:`refresh` (:guilabel:`refresh`) button next to the :guilabel:`GST Status` field.

.. image:: india/gstin-status-invoice.png
   :alt: Check GSTIN status of an invoice

A notification is displayed to confirm the status update and the GSTIN status and verification date
are logged in the contact's chatter.

.. _localizations/india/gstr:

Indian GST Return filing
========================

.. _localizations/india/gstr_api:

Enable API access
-----------------

To file GST Returns in Odoo, you must first enable API access on the GST portal.

#. Log into the `GST portal <https://services.gst.gov.in/services/login>`_ by entering your
   :guilabel:`Username` and :guilabel:`Password`, and go to :guilabel:`My Profile` on your **profile
   menu**;

#. Select :guilabel:`Manage API Access`, and click :guilabel:`Yes` to enable API access;

.. note::
   It is recommended to set the :guilabel:`Duration` to :guilabel:`30 days` to avoid the need for
   frequent token reauthentication.

#. Doing so enables a :guilabel:`Duration` drop-down menu. Select the :guilabel:`Duration` of your
   preference, and click :guilabel:`Confirm`.

.. _localizations/india/gstr_configuration:

Indian GST Service In Odoo
--------------------------

Once you have enabled the :ref:`API access <localizations/india/gstr_api>` on the GST portal,
go to the :guilabel:`Indian Integration` section of the **Accounting** settings. Activate the
:guilabel:`GST Reports & E-Filing` feature to start using GST Service. Then, in the :guilabel:`GST
Registration Details` setting, fill in the required :guilabel:`GST Username`.

Additionally, make sure the :ref:`GSP field is configured <localizations/india/gsp_configuration>`.

.. _localizations/india/gstr_workflow:

File-in GST Return
------------------

To file a GST return, make sure the :guilabel:`GST Reports & E-Filing` feature in the
:guilabel:`Indian Integration` section of the **Accounting** settings is enabled. Then, go to the
**Accounting** dashboard and click :guilabel:`Tax Returns` on the :guilabel:`Tax Returns` journal.
In the :guilabel:`Accounting Periods` window, fill in the following fields.

- :guilabel:`Opening Date`: Starting date from which tax return periods are created.
- :guilabel:`Fiscal Year End`: End date of the fiscal year (e.g., :guilabel:`31 March`).
- :guilabel:`GSTIN Periodicity`: Frequency of return filing (e.g., :guilabel:`Monthly`).

.. note::
   Odoo generates the returns based on the company's :guilabel:`Registration Type`:

   - :guilabel:`Regular Scheme`: :ref:`GSTR-1 <localizations/india/gstr-1>` and :ref:`GSTR-2B
     <localizations/india/gstr-2b>` returns.
   - :guilabel:`Composition Scheme`: :ref:`CMP-08 <localizations/india/cmp-08>` and :ref:`GSTR-4
     <localizations/india/gstr-4>` returns.

.. tip::
   Alternatively, go to :menuselection:`Accounting --> Reporting --> Tax Report`, click
   :icon:`book` :guilabel:`Report:` and select :guilabel:`GSTR-1 (IN)`. Then, click
   :guilabel:`Returns` to file the return.

.. note::
   To reconcile vendor bills with GST portal data, go to
   :menuselection:`Accounting --> Reporting --> Tax Report`, click :icon:`book`
   :guilabel:`Report:` and select :guilabel:`GSTR-2B`, and click :guilabel:`Reconcile`.

.. _localizations/india/gstr-1:

Filing GSTR-1 tax return
~~~~~~~~~~~~~~~~~~~~~~~~

To file a GSTR-1 tax return, follow these steps:

#. Click the :guilabel:`GSTR-1` return for the desired period to open it.

   .. image:: india/gst-gstr-1-file.png
      :alt: GSTR reports view.

   .. tip::
      It is recommended to file the return **five days before the filing date** to avoid any
      penalties.

#. Odoo automatically performs validation checks before submission to ensure compliance with GST
   portal requirements that must be addressed before filing.

   .. note::
      The following types of validation issues can be raised:

      - :guilabel:`Apply Appropriate Tax`: :guilabel:`IGST` is not applicable for intra-state
        transactions.
      - :guilabel:`Wrong CGST/SGST on Inter-State Transactions`: :guilabel:`CGST/SGST` cannot be
        applied on inter-state transactions.
      - :guilabel:`Fiscal Year Reversed Move`: Credit Notes for invoices issued in a given financial
        year should not be included in GSTR-1 after **November 30th**; remove tax from these lines.
      - :guilabel:`Invalid HSN Codes`:
        - For products (non-services), HSN codes must not begin with `99`.
        - For services, HSN codes must begin with `99`.
      - :guilabel:`Missing HSN Codes`: Some product lines do not have HSN codes for journal
        items.
      - :guilabel:`Invalid UQC Codes`: The Unit Quantity Code (UQC) must comply with Indian GST
        standards.
      - :guilabel:`Missing Document Summary`: Document summary lines are mandatory for GSTR-1. This
        check is always marked as :guilabel:`Anomaly` initially. After reviewing the summary by
        clicking the relevant check, it changes to :guilabel:`Reviewed`.
      - :guilabel:`Missing E-Invoice`: Some invoices are not linked to an e-invoice.
      - :guilabel:`Unlinked Unregistered Credit Notes`: Credit Notes have been issued without
        referencing an invoice.

   Validation checks have four stages:

   - :guilabel:`To Review`: Check requires review.
   - :guilabel:`Reviewed`: Check has been reviewed.
   - :guilabel:`Supervised`: Check is supervised, and a supervisor is assigned.
   - :guilabel:`Anomaly`: Check has failed.

   Click on any individual check to view and resolve the corresponding issue.

   .. tip::
      A tax return can only be validated when all checks are in the :guilabel:`Reviewed` or
      :guilabel:`Supervised` stage.

   After reviewing the checks, click :guilabel:`Validate`. The :guilabel:`Review` stage appears in
   green then.

#. Click :guilabel:`GSTR-1 (IN)` to review the report.

#. Click :guilabel:`Submit`, and click :guilabel:`Push Data` in the
   :guilabel:`Submission Instructions` window to send the report to the GST portal.

   During this step, GST portal credentials must be verified. As the data is being sent, the
   :guilabel:`Send` stage in the progress bar appears orange. Once the GST portal confirms receipt,
   the stage turns green. If an error occurs, the :guilabel:`Send` stage changes to red.

   .. note::
      Click the :icon:`more_vert` :guilabel:`(ellipsis)` icon on the relevant :guilabel:`GSTR-1`
      line to display additional options:

      - :guilabel:`Generate XLSX`: Download the GSTR-1 report as an XLSX file.
      - :guilabel:`Reset`: Clear the current state and revert the return to the initial stage.

#. Click :guilabel:`Check Status` to retrieve the current status from the GST portal.
   Once the confirmation is received, the :guilabel:`Review` stage in the progress bar turns green.
   Then, click :guilabel:`Mark as Filed` to finalize and submit the return as filed.

   .. important::
      Once a return is marked as **Filed**, it cannot be reset or filed again.

.. _localizations/india/gstr-2b:

Receive GSTR-2B tax reconciliation
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. Select the relevant :guilabel:`GSTR-2B` report for the desired period that needs to be
   reconciled.

#. In the validation checks view, click :guilabel:`Fetch E-Invoice` to retrieve vendor e-invoice
   data for the reconciliation period. The check is initially marked as :guilabel:`Anomaly` and
   changes to :guilabel:`Reviewed` after fetching. Then, click :guilabel:`Validate` to confirm and
   mark the :guilabel:`Review` stage as green.

   .. important::
      The :guilabel:`Fetch E-Invoice` check only turns green if the e-invoice data is fetched
      **two days after the end of the last month's reconciliation period**.

#. Click :guilabel:`Fetch GSTR-2B` to retrieve all invoices from the GST portal. Once the data is
   fetched, the :guilabel:`Fetch` stage in the progress bar turns green. To view the raw report
   data, click :guilabel:`GSTR-2B (IN)`.

#. The fetched invoices are automatically matched with the E-invoices. Click :guilabel:`View Bills`
   to see detailed matching results.

   .. note::
      The :guilabel:`Match` stage indicates the reconciliation status:

      - Orange: Partially matched (some bills require correction).
      - Green: Fully matched (all bills reconciled).

      In case of mismatches, correct the affected bills, then click the :icon:`more_vert`
      :guilabel:`(ellipsis)` icon to access additional options:

      - :guilabel:`Re-Match`: Re-run the matching process after making corrections.
      - :guilabel:`Reset`: Reset the reconciliation to the :guilabel:`Match` stage.

#. After all bills are fully matched, click the :icon:`more_vert` :guilabel:`(ellipsis)` icon and
   select :guilabel:`Mark as Complete`.
   The :guilabel:`Complete` stage in the progress bar turns green, finalizing the bill
   reconciliation.

.. _localizations/india/composition-returns:

GST returns for composition dealers
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Companies registered under the :ref:`GST composition scheme <localizations/india/composition>` file
the :guilabel:`CMP-08` statement every quarter and the :guilabel:`GSTR-4` return every financial
year. These returns are only available when the company's :guilabel:`Registration Type` is set to
:guilabel:`Composition Scheme`. They are created automatically in :menuselection:`Accounting -->
Accounting --> Tax Returns` when the :ref:`GST Reports & E-Filing
<localizations/india/overview>` feature is enabled. To create a return manually, click
:guilabel:`New`, select :guilabel:`CMP-08` or :guilabel:`GSTR-4` as the :guilabel:`Return Type`,
set the :guilabel:`Dates`, and click :guilabel:`Generate Return`.

.. important::
   Odoo does not send the :guilabel:`CMP-08` and :guilabel:`GSTR-4` returns to the GST portal. Use
   Odoo to review and validate the data, then file the return manually on the `GST portal
   <https://services.gst.gov.in/services/login>`_.

.. _localizations/india/cmp-08:

Filing CMP-08 statement
***********************

To file a CMP-08 statement, follow these steps:

#. Go to :menuselection:`Accounting --> Accounting --> Tax Returns` and select :guilabel:`CMP-08` as
   :guilabel:`Return Type` for the desired quarter.

   .. note::
      The CMP-08 statement must be filed by the **18th of the month following the quarter**.

#. Odoo automatically performs validation checks to ensure compliance with the composition scheme
   rules:

   .. note::
      The following types of validation issues can be raised:

      - :guilabel:`Apply Appropriate Sale Tax`: Regular GST rates are not applicable on sales for
        composition dealers.
      - :guilabel:`No Inter State Sale`: Composition dealers cannot make sales outside their home
        state.

   Review the checks and, if necessary, click a check to open and correct the related invoices.
   Then, click :guilabel:`Validate`.

#. Click :guilabel:`CMP-08` to review the :ref:`report <localizations/india/cmp-08_report>`. If
   applicable, click the amounts of the :guilabel:`3.4 Interest, Late Fee, Penalty and Others
   (Manual)` line to enter them manually.

#. Pay the :guilabel:`3.3 Tax Payable` amount and file the CMP-08 statement on the GST portal.

#. Click :guilabel:`Submit` to mark the return as submitted. Odoo attaches a PDF copy of the report
   to the return.

.. _localizations/india/gstr-4:

Filing GSTR-4 annual return
***************************

To file a GSTR-4 annual return, follow these steps:

#. Go to :menuselection:`Accounting --> Accounting --> Tax Returns` and click the
   :guilabel:`GSTR-4` return for the desired financial year.

   .. note::
      The GSTR-4 return must be filed by **30th June following the end of the financial year**.

#. Odoo automatically performs validation checks:

    - :guilabel:`All CMP-08 Filled`: All four :ref:`CMP-08 statements
      <localizations/india/cmp-08>` of the financial year must be submitted before filing the
      GSTR-4 return.
    - :guilabel:`Missing GST Treatment Type`: A GST treatment must be set on all invoices and
      bills. Click the check to open the list of related contacts and set their :guilabel:`GST
      Treatment`.

   Review the checks and correct the related records if necessary. Then, click :guilabel:`Validate`.

#. Click :guilabel:`GSTR-4` to review the :ref:`report <localizations/india/gstr-4_report>`. If
   applicable, click the amounts of the :guilabel:`(Manual)` lines (i.e., advances paid or adjusted,
   interest, and late fees) to enter them manually.

#. File the GSTR-4 return on the GST portal.

#. Click :guilabel:`Submit` to mark the return as submitted. Odoo attaches a PDF copy of the report
   to the return.

.. _localizations/india/tds-tcs:

TDS and TCS
===========

:abbr:`TDS (tax deducted at source)` and :abbr:`TCS (tax collected at source)` are tax provisions
under Indian income tax law. TCS is collected by the seller on top of the invoice amount, while TDS
is deducted by the payer from the amount due. In Odoo, TDS is recorded using the :guilabel:`Pay`
button, either as soon as the invoice or bill is confirmed or together with the payment. TDS can
also be deducted on advance payments.

Configuration
-------------

#. Navigate to :menuselection:`Accounting --> Configuration --> Settings`.
#. In the :guilabel:`Indian Integration` section, enable the :guilabel:`TDS` or :guilabel:`TCS`
   features as required. Enabling a feature activates the corresponding TDS or TCS taxes.
#. If :guilabel:`TDS` is enabled, enter the company's :abbr:`TAN (Tax Deduction and Collection
   Account Number)` in the :guilabel:`TAN` field. This field is required to enable TDS.

   .. note::
      The TAN is issued by the Income Tax Department and must be quoted on all TDS/TCS returns,
      challans, and certificates.

#. If :guilabel:`TDS` is enabled, scroll down to the :guilabel:`Default Accounts` section and, under
   :guilabel:`India TDS Control`, set the following fields:

   - :guilabel:`TDS Journal`: Select the miscellaneous journal used to record TDS entries.
   - :guilabel:`TDS Control Account`: Select the account used on TDS base lines. By default, the
     :guilabel:`TDS (Withholding Control)` account is used.

#. Click :guilabel:`Save`.

.. _localizations/india/tds-tcs-taxes:

Tax configuration
-----------------

TDS and TCS taxes are pre-configured for the sections of the Income Tax Act. To view them, go to
:menuselection:`Accounting --> Configuration --> Taxes` and search for `TDS` or `TCS`. Open a tax
to review the following options:

- :guilabel:`Withhold` (enabled on TDS taxes): A withholding tax does not affect the amount due of
  the invoice or bill. Instead, it is deducted using the :guilabel:`Pay` button.
- :guilabel:`TDS Sequence` (in the :guilabel:`Advanced options` tab, only available on TDS purchase
  taxes): Select a sequence to automatically number the TDS lines when TDS is deducted.

In the :guilabel:`Advanced Options` tab, the following options define the base on which TDS and
TCS are computed:

- :guilabel:`Affect Base of Subsequent Taxes`: Enabled on GST taxes, so that the GST amount is
  included in the base of the taxes computed after them.
- :guilabel:`Base Affected by Previous Taxes`: Enabled on TCS taxes, so that TCS is computed on the
  amount including GST. Disabled on TDS taxes, so that TDS is computed on the amount excluding GST.

.. example::
   - A vendor bill line of ₹100 with 18% GST and 10% TDS: the GST amount is ₹18 and the TDS amount
     is ₹10 (10% of ₹100).
   - A customer invoice line of ₹100 with 18% GST and 1% TCS: the GST amount is ₹18 and the TCS
     amount is ₹1.18 (1% of ₹118).

.. _localizations/india/tcs:

Apply TCS on customer invoices
------------------------------

TCS is directly applicable as a tax on the invoice lines. On the customer invoice, add the
appropriate TCS tax in the :guilabel:`Taxes` column of the invoice line. The TCS amount is added to
the invoice total.

.. note::
   If the customer's :abbr:`PAN (Permanent Account Number)` is missing or invalid, a warning
   is displayed, suggesting to applying TCS at a higher rate.

.. _localizations/india/tds:

Apply TDS on vendor bills and customer invoices
-----------------------------------------------

#. On the vendor bill, add the appropriate TDS tax in the :guilabel:`Taxes` column of the bill line.
#. :guilabel:`Confirm` the bill.

   .. note::
      The TDS tax does not reduce the bill's amount due. Instead, the :guilabel:`TDS Due` and
      :guilabel:`Net Due` amounts are displayed below the bill totals once the bill is confirmed.

#. Click :guilabel:`Pay`.
#. In the :guilabel:`Pay` window, select one of the following options:

   - :guilabel:`TDS Only` (default): Record only the TDS entry in the :guilabel:`TDS Journal`,
     without paying the vendor. Use this option to deduct TDS when the bill is booked, before the
     payment is made. The vendor payment can be registered later using the :guilabel:`Payment Only`
     option.
   - :guilabel:`TDS and Pay`: Record the TDS entry and the vendor payment for the net amount at
     the same time.
   - :guilabel:`Payment Only`: Record only the vendor payment.

#. In the :guilabel:`Withholdings` tab, review the TDS lines, which are pre-filled based on the TDS
   taxes applied on the bill. If needed, modify the :guilabel:`TDS base` or the :guilabel:`Tax`, or
   add a line.
#. Click :guilabel:`Create Payment`.

.. tip::
   The same process applies to customer invoices when the customer deducts TDS from the payment:
   add the appropriate TDS sale tax on the invoice line and record the TDS using the
   :guilabel:`Pay` button.

.. note::
   TDS options are not available when registering a single payment for multiple bills. Register
   the TDS for each bill individually.

.. _localizations/india/tds-advance-payments:

Apply TDS on advance payments
-----------------------------

TDS can be deducted on an advance payment made to a vendor or received from a customer, before the
bill or invoice is created.

#. Navigate to :menuselection:`Accounting --> Vendors --> Payments` for a vendor advance payment,
   or :menuselection:`Accounting --> Customers --> Payments` for a customer advance payment, and
   click :guilabel:`New`.
#. Select the partner and enter the full :guilabel:`Amount` of the advance, before TDS.
#. Select :guilabel:`TDS and Pay`.
#. In the :guilabel:`TDS` tab, click :guilabel:`Add a line`, then set the :guilabel:`TDS base` and
   the TDS :guilabel:`Tax`. The :guilabel:`TDS Amount` is computed automatically, and the
   :guilabel:`Net Amount` shows the amount actually paid or received.
#. Click :guilabel:`Confirm`.

.. note::
   When the advance payment is later reconciled with a bill or invoice that has the same TDS tax,
   the TDS already deducted on the advance payment reduces the bill's or invoice's
   :guilabel:`TDS Due` amount.

.. _localizations/india/gstr_reports:

Tax reports
===========

All GST reports display the :guilabel:`Base` amount, :abbr:`IGST (Integrated Goods and Services
Tax)`, :abbr:`CGST (Central Goods and Services Tax)`, :guilabel:`SGST/UTGST`, and :guilabel:`CESS`
for each line. Lines marked :guilabel:`(Manual)` are entered manually by clicking their amounts.

The available GST reports depend on the company's :ref:`Registration Type
<localizations/india/overview>`:

- :guilabel:`Regular Scheme`: :ref:`GSTR-1 <localizations/india/gstr-1_report>`, :ref:`GSTR-2B
  <localizations/india/gstr-2b_report>`, and :ref:`GSTR-3B <localizations/india/gstr-3b_report>`
  reports.
- :guilabel:`Composition Scheme`: :ref:`CMP-08 <localizations/india/cmp-08_report>` and :ref:`GSTR-4
  <localizations/india/gstr-4_report>` reports.

.. _localizations/india/gstr-1_report:

GSTR-1 report
-------------

The :guilabel:`GSTR-1` report summarizes outward supplies following the tables of the GSTR-1
return:

- :guilabel:`4. Taxable outward supplies made to Registered persons`: B2B supplies, with and
  without reverse charge.
- :guilabel:`5. Taxable outward inter-state supplies made to Unregistered persons including
  supplies made through e-commerce operator`: large B2C inter-state invoices (B2CL).
- :guilabel:`6. Exports / Special economic zone / Deemed exports`: exports and SEZ supplies, with
  and without payment of tax, and deemed exports.
- :guilabel:`7. Taxable supplies to unregistered persons including supplies made through
  e-commerce operator attracting TCS`: other B2C supplies (B2CS).
- :guilabel:`8. Nil rated, exempted and non GST outward supplies`
- :guilabel:`9. Credit/Debit Notes`: notes issued to registered (CDNR) and unregistered (CDNUR)
  persons.
- :guilabel:`12. HSN-wise summary of outward supplies`: B2B and B2C supplies grouped by HSN code.
- :guilabel:`14. Supplies made through E-commerce Operators`: supplies through e-commerce operators
  liable to collect TCS (u/s 52) or to pay GST (u/s 9(5)).

.. _localizations/india/gstr-2b_report:

GSTR-2B report
--------------

The :guilabel:`GSTR-2B` report summarizes inward supplies recorded in Odoo, to be compared with
the GSTR-2B statement from the GST portal:

- :guilabel:`Purchase Received From Registered Taxpayers`: B2B purchases, with and without reverse
  charge.
- :guilabel:`B2C Reverse Charge`: purchases from unregistered suppliers subject to reverse charge.
- :guilabel:`Details of Credit/Debit Notes for Registered Taxpayers` and :guilabel:`Details of
  Credit/Debit Note for Unregistered Taxpayers`
- :guilabel:`Purchase received from overseas`
- :guilabel:`Supplies received from compounding dealer & exempt/nil/non GST Supplies`: purchases
  from composition dealers and nil-rated, exempt, and non-GST purchases.
- :guilabel:`HSN summary of inward supplies`

.. _localizations/india/gstr-3b_report:

GSTR-3B report
--------------

The :guilabel:`GSTR-3B` report is the monthly summary return of regular taxpayers:

- :guilabel:`3.1 Details of Outward Supplies and inward supplies liable to reverse charge`:
  taxable, zero-rated, nil-rated, exempt, and non-GST outward supplies, and inward supplies
  subject to reverse charge.
- :guilabel:`3.1.1 Details of Supplies notified under section 9(5) of the CGST Act, 2017 and
  corresponding provisions in IGST/UTGST/SGST Acts`: supplies through e-commerce operators that
  pay tax on behalf of the supplier.
- :guilabel:`3.2 Out of the supplies shown in 3.1 (a), details of inter-state supplies made to
  unregistered persons, composition taxable person and UIN holders`: by state of destination.
- :guilabel:`4. Eligible ITC`: available, reversed, and net :abbr:`ITC (Input Tax Credit)`.
- :guilabel:`5. Values of exempt, Nil-rated and non-GST inward supplies`: inter-state and
  intra-state purchases from composition dealers, and exempt, nil-rated, and non-GST purchases.
- :guilabel:`5.1 Interest and Late fee for previous tax period`

.. _localizations/india/cmp-08_report:

CMP-08 report
-------------

The :guilabel:`CMP-08` report is used by :ref:`composition dealers
<localizations/india/composition>` to declare the tax payable for the quarter. It contains the
following lines:

- :guilabel:`3.1 Outward Supplies of Goods`: intra-state sales of goods without GST taxes. The CGST
  and SGST amounts are computed by applying the composition :guilabel:`Tax Rate` to the turnover,
  split equally between CGST and SGST.
- :guilabel:`3.1(a) Outward Supplies of Services (excluding Supplies through ECO u/s 9(5))`:
  intra-state sales of services without GST taxes, computed the same way.
- :guilabel:`3.1(b) Outward Supplies of Services through ECO u/s 9(5)`: services supplied through
  an e-commerce operator that pays the tax under section 9(5). These amounts are not included in
  the tax payable.
- :guilabel:`3.2 Inward Supplies attracting Reverse Charge including Import of Services`: purchases
  subject to the reverse charge mechanism, including the import of services.
- :guilabel:`3.3 Tax Payable`: sum of the :guilabel:`3.1`, :guilabel:`3.1(a)`, and :guilabel:`3.2`
  lines.
- :guilabel:`3.4 Interest, Late Fee, Penalty and Others (Manual)`: interest, late fees, and
  penalties.

.. example::
   A trader registered under the composition scheme with the :guilabel:`1% for Manufacturers and
   Traders` tax rate makes intra-state sales of goods of ₹10,00,000 during the quarter. The
   :guilabel:`3.1 Outward Supplies of Goods` line displays a :guilabel:`Base` amount of ₹10,00,000,
   a CGST amount of ₹5,000, and an SGST amount of ₹5,000.

.. _localizations/india/gstr-4_report:

GSTR-4 report
-------------

The :guilabel:`GSTR-4` report is the annual return of :ref:`composition dealers
<localizations/india/composition>`. It contains the following lines:

- :guilabel:`4. Inward Supplies`: purchases from registered persons (with and without reverse
  charge), from unregistered persons, and import of services, net of debit and credit notes.
- :guilabel:`5. Outward Supplies`: intra-state sales of goods (:guilabel:`5A`), of services
  (:guilabel:`5B`), and of services supplied through an e-commerce operator under section 9(5)
  (:guilabel:`5C`). The CGST and SGST amounts of :guilabel:`5A` and :guilabel:`5B` are computed
  from the composition :guilabel:`Tax Rate`, as in the :ref:`CMP-08 report
  <localizations/india/cmp-08_report>`.
- :guilabel:`8. Advance Paid/Adjusted`: advances paid and adjusted.
- :guilabel:`11. Interest, Late fee, Penalty and Others`: interest and late fees.

Profit and Loss (IN) report
---------------------------

The :guilabel:`Profit and Loss (IN)` report adds the stock variation to the standard
:guilabel:`Profit and Loss` report, so that companies using continental accounting can determine
the cost of goods sold:

- :guilabel:`Gross Profit`: :guilabel:`Direct Income` minus :guilabel:`Less Cost of Revenue`, plus
  :guilabel:`Add Closing Stock`, minus :guilabel:`Less Opening Stock`.
- :guilabel:`Net Profit`: :guilabel:`Gross Profit` plus :guilabel:`Add Other Income`, minus
  :guilabel:`Less Expenses`, :guilabel:`Less Other Expenses`, and :guilabel:`Less Depreciation`.

The :guilabel:`Opening Stock` and :guilabel:`Closing Stock` amounts are taken from the accounts
tagged as closing stock.

.. _localizations/india/tds-tcs-reports:

TDS and TCS reports
-------------------

To view the TDS and TCS amounts by section of the Income Tax Act, go to
:menuselection:`Accounting --> Reporting --> Tax Report`, click :icon:`book` :guilabel:`Report:`,
and select one of the following reports:

- :guilabel:`TDS I.T. Act 25 Report`: TDS amounts by section of the Income Tax Act, 2025.
- :guilabel:`TCS I.T. Act 25 Report`: TCS amounts by section of the Income Tax Act, 2025.

Each line of these reports corresponds to a section of the Income Tax Act, 2025 (e.g.,
:guilabel:`Section 393(1) SI.2(i): Rent paid by non-specified person`) and displays the total
amount deducted or collected in the :guilabel:`Balance` column.

.. _localizations/india/bill-of-entry:

Bill of Entry (BOE)
===================

A Bill of Entry (:abbr:`BOE (Bill of Entry)`) is a legal document filed by importers with the
customs department to declare imported goods, assessable values, customs duties, and import taxes.
In Odoo, creating a Bill of Entry generates a customs vendor bill and allocates customs duties to
the related stock receipts using landed costs.

.. note::
   - Make sure the :guilabel:`Indian - Bill Of Entry` (`l10n_in_boe`) module is :ref:`installed
     <general/install>`.
   - The imported products must use the :guilabel:`First In First Out (FIFO)` or :guilabel:`Average
     Cost (AVCO)` costing method.

To create a Bill of Entry, follow these steps:

#. Go to :menuselection:`Accounting --> Vendors --> Bills` and open a posted vendor bill with its
   :guilabel:`GST Treatment` set to :guilabel:`Overseas` (or select multiple posted overseas vendor
   bills for the same vendor and currency from the list view, and click :menuselection:`Action -->
   Bill of Entry`).
#. :ref:`Match the relevant purchase order to the vendor bill
   <accounting/vendor_bills/vendor-bills-matching-po>`.
#. Click :guilabel:`Bill Of Entry` to open the wizard and fill in the required details:

   - :guilabel:`Transfers`: Select the validated (:guilabel:`Done`) incoming stock receipts linked
     to the purchase.
   - :guilabel:`Currency`: Verify the document currency and conversion rate if it differs from the
     company currency.
   - :guilabel:`Bill of Entry Number`, :guilabel:`Bill of Entry Date`, and :guilabel:`Port Code`.

#. In the :guilabel:`Lines` tab, review the :guilabel:`Assessable Value` for each product line,
   enter the :guilabel:`Custom Duty`, and select the applicable purchase :guilabel:`Taxes`.
#. Click :guilabel:`Confirm`.

A draft Bill of Entry vendor bill is created for the customs duty and import tax, and a linked
landed cost record is generated to allocate the customs duty across the selected transfers.

.. example::
   Goods are imported into India, valued at $10,000 on an assessable value basis, with the following
   details:

   .. list-table::
      :header-rows: 1
      :widths: 40 20 20 20

      * - **Particulars**
        - **Date**
        - **Exchange Rate (CBIC)**
        - **Basic Customs Duty Rate**
      * - Date of submission of Bill of Entry
        - 25th February 2018
        - ₹58/USD
        - 10%
      * - Date of entry inwards granted to the vessel
        - 5th March 2018
        - ₹58.75/USD
        - 12%

   - **Relevant rate of duty**: 12% (the rate on the date of submission of the Bill of Entry or the
     date of entry inwards granted to the vessel, whichever is later).
   - **Exchange rate**: ₹58 per USD (the CBIC rate as on the date of submission of the Bill of
     Entry).
   - **Assessable Value** = ₹5,80,000 (USD 10,000 × ₹58)
   - **Basic Customs Duty** = ₹69,600 (₹5,80,000 × 12%)
   - **10% Social Welfare Surcharge** = ₹6,960 (₹69,600 × 10%)
   - **Custom Duty** (entered in the BOE wizard) = ₹76,560 (₹69,600 + ₹6,960)
   - **Taxable Amount** = ₹6,56,560 (₹5,80,000 + ₹76,560)
   - **IGST (18%)** = ₹1,18,181 (18% on ₹6,56,560)
   - **Total Customs Duty including IGST** = ₹1,94,741 (₹76,560 + ₹1,18,181)

   The corresponding Bill of Entry wizard is shown below:

   .. image:: india/boe-wizard.png
      :alt: Bill of Entry wizard with an assessable value of ₹5,80,000 and customs duty of ₹76,560.
