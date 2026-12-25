=====
India
=====

.. _india/installation:

Installation
============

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
     - :ref:`Indian e-invoicing integration <india/e-invoicing>`
   * - :guilabel:`Indian E-waybill`
     - `l10n_in_ewaybill`
     - :ref:`Indian E-way bill integration <india/e-waybill>`
   * - :guilabel:`Indian E-waybill Stock`
     - `l10n_in_ewaybill_stock`
     - :ref:`E-waybill creation from the Inventory app <india/e-waybill-stock>`
   * - :guilabel:`Indian - Accounting Reports`
     - `l10n_in_reports`
     - Adds the :ref:`Indian GST Return filing <india/gstr>` and the :ref:`Indian
       Tax reports <india/gstr_reports>`.
   * - :guilabel:`Indian - Bill Of Entry`
     - `l10n_in_boe`
     - :ref:`Bill of Entry (BOE) <india/bill-of-entry>` support for imports and customs duty landed
       costs.

.. tip::
   The accounting data of a company can be imported from Tally (TallyPrime or Tally.ERP 9) into
   Odoo. For more information, refer to the :ref:`Tally import <india/tally-import>` section.

.. seealso::
   :doc:`Indian Payroll localization documentation <../../hr/payroll/payroll_localizations/india>`

.. _india/company:

Company
-------

To configure your company information, open the **Settings** app, scroll down to the
:guilabel:`Companies` section, click :guilabel:`Update Info`, and configure the following:

- :guilabel:`Company Name`
- :guilabel:`Address`, including the :guilabel:`Street`, :guilabel:`City`, :guilabel:`State`,
  :guilabel:`ZIP`, and :guilabel:`Country`
- :guilabel:`PAN`: essential for determining the type of taxpayer.
- :guilabel:`GSTIN`: necessary for generating e-Invoices, E-waybills and filing GST returns.

.. _india/gsp_configuration:

GSP configuration
-----------------

To use the :ref:`e-Invoicing <india/e-invoicing>`, :ref:`E-Way bill <india/e-waybill>`, and
:ref:`GST return filing <india/gstr>` services in Odoo, configure :guilabel:`BVM IT Consulting
Services India Private Limited` as the :abbr:`GSP (GST Suvidha Provider)`. To do so,
follow these steps :

#. If needed :ref:`Upgrade <general/upgrade>` the :guilabel:`Indian - Accounting` (`l10n_in`) module.
#. Go to :menuselection:`Accounting --> Configuration --> Settings`.
#. Scroll down to the :guilabel:`Select GSP Provider` section, and set the :guilabel:`GSP` field to :guilabel:`BVM IT Consulting`.
#. :ref:`Log into the NIC e-invoice portal <india/e-invoicing-api>` and
   :ref:`NIC E-Way bill portal <india/e-waybill-api>` and create a new API user for each.
#. Go to :menuselection:`Accounting --> Configuration --> Settings`, scroll down to
   the :guilabel:`Indian Integration` section, and enter the new :guilabel:`Username` and :guilabel:`Password` for the :ref:`e-Invoicing <india/e-invoicing-configuration>` and :ref:`E-Way bill <india/e-waybill-configuration>` features.

.. _india/indian-configuration:

Indian Configuration
====================

The **Indian Integration** section provides essential taxation and compliance features to simplify
financial operations. To enable these features, navigate to :menuselection:`Accounting -->
Configuration --> Settings` and scroll down to the :guilabel:`Indian Integration` section.

.. image:: india/indian-integration.png
   :alt: Indian Integration Section

- :guilabel:`TDS/TCS`: Activate this to enable :ref:`TDS/TCS <india/tds-tcs>` functionality.
- :guilabel:`Registered Under GST`: Select this if your business is registered under GST to access
  GST-related features, including e-invoice, e-waybill, GST e-filing, fetch vendor e-invoiced
  document and check GST number status.
- :guilabel:`E-Invoicing`: Connects to the :ref:`e-invoice <india/e-invoicing>` :abbr:`NIC
  (National Informatics Center)` portal to submit invoices.
- :guilabel:`E-Way bill`: Connects to the :ref:`e-waybill <india/e-waybill>` :abbr:`NIC
  (National Informatics Center)` portal to generate e-waybills.
- :guilabel:`GST E-Filing & Matching`: Enable the feature to facilitate :ref:`GST return filing
  <india/gstr>` and connect with the GST portal to submit GSTR-1 and retrieve GSTR-2B.
- :guilabel:`Check GST Number Status`: Enable to verify :ref:`GSTIN Status <india/gstin_status>`.
- :guilabel:`Fetch Vendor E-Invoiced Document`: Helps in creating draft vendor bills using
  e-invoice data submitted by vendors on GST portal.

.. important::
   Check the :guilabel:`Production Environment` checkbox to start using Indian services in the
   production environment. If you want to use the testing environment then keep the checkbox
   unchecked.

.. _india/self-invoice:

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

.. _india/e-invoicing:

e-Invoice system
================

Odoo is compliant with the **Indian Goods and Services Tax (GST) e-Invoice system** requirements.

Setup
-----

.. _india/e-invoicing-api:

NIC e-Invoice registration
~~~~~~~~~~~~~~~~~~~~~~~~~~

You must register on the :abbr:`NIC (National Informatics Centre)` e-Invoice portal to get your
**API credentials**. You need these credentials to :ref:`configure your Odoo Accounting app
<india/e-invoicing-configuration>`.

#. Log in to the `NIC e-Invoice portal <https://einvoice1.gst.gov.in/>`_ by clicking
   :guilabel:`Login` and entering your :guilabel:`Username` and :guilabel:`Password`;

   .. note::
      If you are already registered on the NIC portal, you can use the same login credentials.

   .. image:: india/e-invoice-system-login.png
      :alt: Register Odoo ERP system on e-invoice web portal

#. From the dashboard, go to :menuselection:`API Registration --> User Credentials --> Create API
   User`;
#. After that, you should receive an :abbr:`OTP (one-time password)` code on your registered mobile
   number. Enter the OTP code and click :guilabel:`Verify OTP`;
#. Select :guilabel:`Through GSP` for the API interface, set :guilabel:`BVM IT Consulting Services
   India Private Limited` as GSP, and type in a :guilabel:`Username` and :guilabel:`Password` for
   your API. Once it is done, click :guilabel:`Submit`.

   .. image:: india/submit-api-registration-details.png
      :alt: Submit API specific Username and Password

.. _india/e-invoicing-configuration:

Configuration in Odoo
~~~~~~~~~~~~~~~~~~~~~

To enable the e-Invoice service in Odoo, :ref:`activate <india/indian-configuration>` the
:guilabel:`E-Invoicing` feature and enter the :guilabel:`Username` and :guilabel:`Password`
previously set for the API.

Additionally, make sure the :ref:`GSP field is configured <india/gsp_configuration>` in the
Accounting settings.

.. _india/e-invoicing-workflow:

Workflow
--------

.. _india/generate-e-invoice:

Generate e-Invoice
~~~~~~~~~~~~~~~~~~

Once an invoice is confirmed, click the :guilabel:`Send` button to open the wizard. Select
:guilabel:`E-Invoicing`, then click the :guilabel:`Generate` button. Odoo will upload the
JSON-signed file of the invoice to the NIC e-Invoice portal.

.. image:: india/generate-e-invoice.png
   :alt: Generate e-Invoice

.. note::
   - You can find the JSON-signed file and check the e-Invoicing status in the chatter.

.. _india/invoice-pdf-report:

Invoice PDF report
~~~~~~~~~~~~~~~~~~

Once an invoice is validated and submitted, the invoice PDF report can be printed. The report
includes the :abbr:`IRN (Invoice Reference Number)`, :guilabel:`Acknowledgement` (number and date)
and QR code. These certify that the invoice is a valid fiscal document.

.. image:: india/invoice-report.png
   :alt: IRN and QR code

.. _india/edi-cancellation:

e-Invoice cancellation
~~~~~~~~~~~~~~~~~~~~~~

To cancel an e-Invoice, click the :guilabel:`Request Cancel` button on the related invoice. In the
:guilabel:`Cancel E-Invoice` window, fill out the :guilabel:`Cancel Reason` and :guilabel:`Cancel
Remarks`.

.. note::
   - You can find the e-Invoicing status in the chatter.

.. _india/e-invoice-negative-lines:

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

.. _india/price-adjustment-credit-debit-notes:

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
  - excludes the note's quantity from the HSN summary in the :ref:`GSTR-1 return <india/gstr-1>`;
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

.. _india/e-invoice-self-invoice:

Electronic self-invoice
~~~~~~~~~~~~~~~~~~~~~~~

To send :ref:`Self invoices <india/self-invoice>` and their related credit/debit notes to the
governmental e-Invoice portal, once **posted**, click :guilabel:`Send`, select
:guilabel:`E-Invoicing`, and click :guilabel:`Generate`.

.. _india/verify-e-invoice:

GST e-Invoice verification
~~~~~~~~~~~~~~~~~~~~~~~~~~

After submitting an e-Invoice, you can verify if the invoice is signed from the GST e-Invoice system
website itself.

#. Download the JSON file from the attached files. It can be found in the chatter of the related
   invoice;
#. Open the `NIC e-Invoice portal <https://einvoice1.gst.gov.in/>`_ and go to
   :menuselection:`Search --> Verify Signed Invoice`;
#. Select the JSON file and submit it;

   .. image:: india/verify-invoice.png
      :alt: select the JSON file for verify invoice

   If the file is signed, a confirmation message is displayed.

   .. image:: india/signed-invoice.png
      :alt: verified e-invoice

.. _india/e-waybill:

E-Way bill
==========

.. _india/e-waybill-setup:

Setup
-----

Odoo is compliant with the **Indian Goods and Services Tax (GST) E-waybill system** requirements.

.. _india/e-waybill-api:

API registration on NIC E-Way bill
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

You must register on the :abbr:`NIC (National Informatics Centre)` E-Way bill portal to create your
**API credentials**. You need these credentials to :ref:`configure your Odoo Accounting app
<india/e-waybill-configuration>`.

#. Log in to the `NIC E-Way bill portal <https://ewaybillgst.gov.in/>`_ by clicking
   :guilabel:`Login` and entering your :guilabel:`Username` and :guilabel:`Password`;
#. From your dashboard, go to :menuselection:`Registration --> For GSP`;
#. Click :guilabel:`Send OTP`. Once you have received the code on your registered mobile number,
   enter it and click :guilabel:`Verify OTP`;
#. Check if :guilabel:`BVM IT Consulting Services India Private Limited` is already on the
   registered GSP/ERP list. If so, use the username and password used to log in to the NIC portal.
   Otherwise, follow the next step.

   .. image:: india/e-waybill-gsp-list.png
      :alt: E-Way bill list of registered GSP/ERP

#. Select :guilabel:`Add/New`, select :guilabel:`BVM IT Consulting Services India Private Limited`
   as your GSP Name, create a :guilabel:`Username` and a :guilabel:`Password` for your API, and
   click :guilabel:`Add`.

   .. image:: india/e-waybill-registration-details.png
      :alt: Submit GSP API registration details

.. _india/e-waybill-configuration:

Configuration in Odoo
~~~~~~~~~~~~~~~~~~~~~

To enable the E-Way bill service in Odoo, :ref:`activate <india/indian-configuration>` the
:guilabel:`E-Way bill` feature and enter the :guilabel:`Username` and :guilabel:`Password`.

Additionally, make sure the :ref:`GSP field is configured <india/gsp_configuration>` in the
Accounting settings.

.. _india/e-waybill-workflow:

Workflow
--------

.. _india/generate-e-waybill:

Create E-waybill from invoice
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To generate an E-Way bill, confirm the customer invoice/vendor bill and click :guilabel:`Create
e-Waybill`. Enter the necessary details and click :guilabel:`Generate e-Waybill` to proceed.

If the :ref:`e-Invoice <india/generate-e-invoice>` of the invoice is already generated, the E-Way
bill is generated from its :abbr:`IRN (Invoice Reference Number)`. In this case, only the
transportation details are required, as the document details are taken from the e-Invoice.

.. note::
   - You can find the JSON-signed file in the attached files in the chatter.
   - E-Way bills cannot be created from credit notes and vendor debit notes, including those of
     :ref:`self invoices <india/self-invoice>`. Instead, create the E-Way bill from the related
     :ref:`stock transfer <india/e-waybill-stock>`, such as a sales return.

You can print the invoice PDF report once you have submitted the E-Way bill. The report includes the
**E-Way bill number** and the **E-Way bill validity date**.

.. image:: india/e-waybill-invoice-report.png
   :alt: E-way bill acknowledgment number and date

.. _india/e-waybill-stock:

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

To print the E-waybill or the challan, click the :icon:`fa-cog` :guilabel:`(gear)` icon and select
:icon:`fa-print` :guilabel:`Ewaybill / Delivery Challan`.

.. _india/e-waybill-cancellation:

E-Way bill cancellation
~~~~~~~~~~~~~~~~~~~~~~~

To cancel an E-Way bill, click the :guilabel:`e-Waybill` smart button on the related invoice/bill,
or :guilabel:`e-Waybill / Challan` on the related transfer, and then :guilabel:`Cancel e-Waybill`.
In the :guilabel:`Cancel Ewaybill` window, fill out the :guilabel:`Cancel Reason` and
:guilabel:`Cancel Remarks` fields.

.. image:: india/e-waybill-cancellation.png
   :alt: Cancel reason and remarks.

.. note::
   - Once the E-Way bill cancellation requested, the JSON-signed file is submitted to the government
     portal. You can check the JSON file in the chatter.

.. _india/gstin_status:

Indian Check GSTIN Status
=========================

The :guilabel:`Indian - Check GST Number Status` allows you to verify the status of a
:abbr:`GSTIN (Goods and Services Tax Identification Number)` directly from Odoo.

To verify the status of a contact's GST number, access the customer's/vendor's form and click
:guilabel:`Check GSTIN Status` next to the :guilabel:`GSTIN` field.

To verify the status of a GST number entered on an invoice/bill, access the invoice/bill and click
the :icon:`fa-refresh` (:guilabel:`refresh`) button next to the :guilabel:`GST Status` field.

.. image:: india/gstin-status-invoice.png
   :alt: Check GSTIN status of an invoice

A notification is displayed to confirm the status update and the GSTIN status and verification date
are logged in the contact's chatter.

.. _india/gstr:

Indian GST Return filing
========================

.. _india/gstr_api:

Enable API access
-----------------

To file GST Returns in Odoo, you must first enable API access on the GST portal.

#. Log into the `GST portal <https://services.gst.gov.in/services/login>`_ by entering your
   :guilabel:`Username` and :guilabel:`Password`, and go to :guilabel:`My Profile` on your **profile
   menu**;

   .. image:: india/gst-portal-my-profile.png
      :alt: Click On the My Profile from profile

#. Select :guilabel:`Manage API Access`, and click :guilabel:`Yes` to enable API access;

   .. image:: india/gst-portal-api-yes.png
      :alt: Click Yes

.. note::
   It is recommended to set the :guilabel:`Duration` to :guilabel:`30 days` to avoid the need for
   frequent token reauthentication.

#. Doing so enables a :guilabel:`Duration` drop-down menu. Select the :guilabel:`Duration` of your
   preference, and click :guilabel:`Confirm`.

.. _india/gstr_configuration:

Indian GST Service In Odoo
--------------------------

Once you have enabled the :ref:`API access <india/gstr_api>` on the GST portal, :ref:`activate
<india/indian-configuration>` the :guilabel:`GST E-Filing & Matching Feature` to start using GST
Service. Then, in the :guilabel:`Registered Under GST` section, fill in the required :guilabel:`GST
Username`.

   .. image:: india/gst-setup.png
      :alt: Please enter your GST portal Username as Username

Additionally, make sure the :ref:`GSP field is configured <india/gsp_configuration>` in the
Accounting settings.

.. _india/gstr_workflow:

File-in GST Return
------------------

To file a GST return, make sure the :ref:`GST E-Filing & Matching Feature
<india/indian-configuration>` is enabled. Then, go to the Accounting dashboard and click
:guilabel:`Tax Returns` on the :guilabel:`Tax Returns` journal. In the
:guilabel:`Accounting Periods` window, fill in the following fields.

- :guilabel:`Opening Date`: Starting date from which tax return periods are created.
- :guilabel:`Fiscal Year End`: End date of the fiscal year (e.g., :guilabel:`31 March`).
- :guilabel:`GSTIN Periodicity`: Frequency of return filing (e.g., :guilabel:`Monthly`).

.. tip::
   Alternatively, go to :menuselection:`Accounting --> Reporting --> Tax Report`, click
   :icon:`fa-book` :guilabel:`Report:` and select :guilabel:`GSTR-1 (IN)`. Then, click
   :guilabel:`Returns` to file the return.

.. note::
   To reconcile vendor bills with GST portal data, go to
   :menuselection:`Accounting --> Reporting --> Tax Report`, click :icon:`fa-book`
   :guilabel:`Report:` and select :guilabel:`GSTR-2B`, and click :guilabel:`Reconcile`.

.. _india/gstr-1:

Filing GSTR-1 tax return
~~~~~~~~~~~~~~~~~~~~~~~~

To file a GSTR-1 tax return, follow these steps:

#. Click the suitable :guilabel:`GSTR-1` report for the desired period to open the filing view.

   .. image:: india/gst-gstr-1-file.png
      :alt: GSTR-1 filing view

   .. note::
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
      Click the :icon:`fa-ellipsis-v` :guilabel:`(ellipsis)` icon on the relevant :guilabel:`GSTR-1`
      line to display additional options:

      - :guilabel:`Generate XLSX`: Download the GSTR-1 report as an XLSX file.
      - :guilabel:`Reset`: Clear the current state and revert the return to the initial stage.

#. Click :guilabel:`Check Status` to retrieve the current status from the GST portal.
   Once the confirmation is received, the :guilabel:`Review` stage in the progress bar turns green.
   Then, click :guilabel:`Mark as Filed` to finalize and submit the return as filed.

   .. important::
      Once a return is marked as **Filed**, it cannot be reset or filed again.

.. _india/gstr-2b:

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

      In case of mismatches, correct the affected bills, then click the :icon:`fa-ellipsis-v`
      :guilabel:`(ellipsis)` icon to access additional options:

      - :guilabel:`Re-Match`: Re-run the matching process after making corrections.
      - :guilabel:`Reset`: Reset the reconciliation to the :guilabel:`Match` stage.

#. After all bills are fully matched, click the :icon:`fa-ellipsis-v` :guilabel:`(ellipsis)` icon
   and select :guilabel:`Mark as Complete`.
   The :guilabel:`Complete` stage in the progress bar turns green, finalizing the bill
   reconciliation.

.. _india/tds-tcs:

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

.. _india/tds-tcs-taxes:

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

.. _india/tcs:

Apply TCS on customer invoices
------------------------------

TCS is directly applicable as a tax on the invoice lines. On the customer invoice, add the
appropriate TCS tax in the :guilabel:`Taxes` column of the invoice line. The TCS amount is added to
the invoice total.

.. note::
   If the customer's :abbr:`PAN (Permanent Account Number)` is missing or invalid, a warning
   is displayed, suggesting to applying TCS at a higher rate.

.. _india/tds:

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

.. _india/tds-advance-payments:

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

.. _india/gstr_reports:

Tax reports
===========

.. _india/gstr-1_report:

GSTR-1 report
-------------

The :guilabel:`GSTR-1` report is divided into sections. It displays the :guilabel:`Base` amount,
:abbr:`CGST (Central Goods and Services Tax)`, :abbr:`SGST (State Goods and Service Tax)`,
:abbr:`IGST (Integrated Goods and Services Tax)`, and :guilabel:`CESS` for each section.

   .. image:: india/gst-gstr-1-report.png
      :alt: GSTR-1 Report

.. _india/gstr-2b_report:

GSTR-2B report
--------------

The :guilabel:`GSTR-2` report is divided into sections. It displays the :guilabel:`Base` amount,
:abbr:`CGST (Central Goods and Services Tax)`, :abbr:`SGST (State Goods and Service Tax)`,
:abbr:`IGST (Integrated Goods and Services Tax)`, and :guilabel:`CESS` for each section.

   .. image:: india/gst-gstr-2b-report.png
      :alt: GSTR-2B Report

.. _india/gstr-3b_report:

GSTR-3B report
--------------

The :guilabel:`GSTR-3B` report contains different sections:

- Details of inward and outward supply subject to a **reverse charge**;
- Eligible :abbr:`ITC (Income Tax Credit)`;
- Values of **exempt**, **Nil-rated**, and **non-GST** inward supply;
- Details of inter-state supplies made to **unregistered** persons.

   .. image:: india/gst-gstr-3b-report.png
      :alt: GSTR-3B Report

.. _india/pl-report:

Profit and Loss (IN) report
---------------------------

This is a :guilabel:`Profit and Loss` report that displays the balances for **Opening Stock** and
**Closing Stock**. It helps users using Continental accounting to accurately determine the cost of
goods (i.e :guilabel:`Opening Stock` + purchases during the period - :guilabel:`Closing Stock`).

   .. image:: india/profit-and-loss-report.png
      :alt: Profit and Loss report

.. _india/tds-tcs-reports:

TDS and TCS reports
-------------------

To view the TDS and TCS amounts by section of the Income Tax Act, go to
:menuselection:`Accounting --> Reporting --> Tax Report`, click :icon:`book` :guilabel:`Report:`,
and select one of the following reports:

- :guilabel:`TDS I.T. Act 25 Report`: TDS amounts by section of the Income Tax Act, 2025.

   .. image:: india/tds-report.png
      :alt: TDS report

- :guilabel:`TCS I.T. Act 25 Report`: TCS amounts by section of the Income Tax Act, 2025.

   .. image:: india/tcs-report.png
      :alt: TCS report

.. _india/bill-of-entry:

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
#. :ref:`Match the relevant purchase order to the vendor bill <accounting/vendor_bills/vendor-bills-matching-po>`.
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

.. _india/tally-import:

Tally import
============

.. seealso::
   `Video: Tally to Odoo migration <https://youtu.be/gguFDb210yU>`_

Companies moving from Tally (TallyPrime or Tally.ERP 9) can import their accounting history into
Odoo from the XML exports of Tally. The import creates the chart of accounts, the partners, the
journals, the products, the opening balances, and one journal entry per accounting voucher. Sales,
purchases, credit notes, and debit notes are imported as invoices and bills with the GST taxes of
the Indian localization, so that they are included in the GST returns.

.. note::
   - Make sure the :guilabel:`India - Tally Import` (`l10n_in_tally_import`) module is
     :ref:`installed <general/install>`.
   - The company must use the Indian :ref:`fiscal localization package
     <fiscal_localizations/packages>`.

.. _india/tally-import-export:

Export the data from Tally
--------------------------

In Tally, export the following data of the company in XML format:

- **Masters**: the groups, ledgers, voucher types, units, stock groups, stock items, cost
  categories, cost centres, and currencies, with the opening balances of the ledgers.
- **Transactions**: the vouchers.

.. _india/tally-import-import:

Import the data into Odoo
-------------------------

To import the Tally data, follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Settings`. In the :guilabel:`Accounting
   import` section, click :icon:`oi-arrow-right` :guilabel:`Import`.
#. In the :guilabel:`Tally` section of the :guilabel:`Accounting Import Guide`, click
   :guilabel:`Import from Tally`.
#. Click :guilabel:`Upload` and select the XML files of the masters and the transactions. Several
   files can be selected at once.
#. Set the :guilabel:`Import From` date if needed. The vouchers dated before it are added to the
   opening balances instead of being imported as separate journal entries. Leave it empty to import
   all the vouchers.
#. Click :guilabel:`Import`.

Odoo reads the files, imports all the masters, then the vouchers. The journal entries are created in
draft and posted by date once all the vouchers are imported, after which the bills are reconciled.
When the import is complete, a summary shows the number of accounts, journals, journal entries,
partners, and taxes imported.

.. tip::
   - The files are read and split in the browser, so they can be larger than the upload limit of
     the server. The import of a large company can take a long time, and it can be stopped at any
     time from the progress bar.
   - Importing a file again, or a later export of the same Tally company, only adds the records that
     are missing. Use it to resume a stopped import, or to import the vouchers recorded in Tally
     since the last import.

.. _india/tally-import-data:

Imported data
-------------

The Tally data is imported into Odoo as follows:

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Tally
     - Odoo
   * - Groups
     - Parent accounts of the accounts of their ledgers, with the account type of their predefined
       group (e.g., :guilabel:`Sundry Debtors` becomes :guilabel:`Receivable`, :guilabel:`Duties &
       Taxes` becomes :guilabel:`Current Liabilities`). The groups of the parties get no account.
   * - Ledgers
     - Accounts. The ledgers under :guilabel:`Sundry Debtors` and :guilabel:`Sundry Creditors` are
       imported as partners on the receivable and payable accounts, with their address, GSTIN,
       state, and GST treatment. The cash and bank ledgers get a journal, with their bank account.
   * - Opening balances
     - One opening entry with the opening balances of the ledgers, with their bills and due dates,
       and the opening value of the stock items.
   * - Voucher types
     - One journal per voucher type, with the abbreviation of the voucher type as its short code.
   * - Vouchers
     - One journal entry per voucher, named after its fiscal year and number (e.g.,
       `2024-2025/12`), as Tally numbers the vouchers by fiscal year. The sales, purchases, credit
       notes, and debit notes with one party are imported as invoices and bills. The date of a bill
       is the date of the supplier's invoice.
   * - Units, stock groups, and stock items
     - Units of measure (matched by their :abbr:`UQC (Unique Quantity Code)`), product categories,
       and products with their HSN/SAC code, price, cost, and GST taxes.
   * - Cost categories and cost centres
     - Analytic plans and analytic accounts. The cost centre allocations of the vouchers become
       analytic distributions.
   * - Currencies
     - Currencies, matched by ISO code, formal name, or symbol. The amounts in a foreign currency
       keep their currency.
   * - GST registrations
     - The vouchers are imported into the company or the :ref:`branch <general/companies/branches>`
       with the GSTIN of their GST registration. The missing branches are created.

The orders, delivery notes, memorandum vouchers, and other vouchers that do not impact the books
are not imported, nor are the cancelled, optional, and empty vouchers.

.. _india/tally-import-differences:

Differences between Tally and Odoo
----------------------------------

The import handles the differences between Tally and Odoo as follows:

- **Bills**: The bill-wise details of Tally are imported as journal items reconciled together. An
  :guilabel:`Agst Ref` amount settles the latest bill with the same name. The due dates come from
  the credit period or the due date of the bills.
- **Bills on both receivable and payable accounts**: In Tally, a bill is on the ledger of its party,
  while Odoo keeps the sales on the receivable account and the purchases on the payable account
  (e.g., a sales credit note settling a purchase bill, or a supplier paying for a sale). An entry of
  the :guilabel:`Tally Import` journal transfers such a bill to the account of its first invoice,
  with an explanation in its notes, so that it can be reconciled there.
- **GST amounts**: The GST amounts of Tally are kept on the tax lines of the invoices. Rounding
  differences of up to ₹1 are spread on the tax lines. Larger differences are kept too, and the
  invoice is marked to review with both amounts.
- **Vouchers that cannot be invoices**: Vouchers with cess, several parties, rates that do not
  match the GST taxes of Odoo, or a GST nature of the opposite side are imported as journal entries
  to review. So are the vouchers whose GST Tally marks as uncertain, which Tally leaves out of its
  GST returns.
- **GST natures**: The supplies to :abbr:`SEZ (Special Economic Zone)` and the exports are
  reported by their nature in Tally, whatever the party. The ones under :abbr:`LUT (Letter of
  Undertaking)` or bond get the LUT taxes of their IGST rate. GST treatments that require a GSTIN
  are downgraded for parties without a GSTIN, as Odoo cannot post their invoices.
- **E-invoices**: The :abbr:`IRN (Invoice Reference Number)` and the acknowledgement of the
  invoices registered on the Invoice Registration Portal from Tally are kept, so that the
  e-invoices are not sent again.
- **Stock on ledgers**: When the accounts of Tally are not integrated with the inventory, the stock
  is kept on ledgers under :guilabel:`Stock-in-Hand`. Once all the entries are posted, entries of
  the :guilabel:`Tally Import` journal book this stock on the :guilabel:`Opening Stock` and
  :guilabel:`Closing Stock` accounts, so that the :ref:`Profit and Loss (IN) report
  <india/pl-report>` of each fiscal year shows the opening and closing stock of Tally.
- **Bank reconciliation**: The bank amounts without a bank date in Tally are on the outstanding
  accounts, to be :doc:`reconciled <../accounting/bank/reconciliation>` with the bank statements.
- **Opening balances**: The opening balances are dated the day before the :guilabel:`Import From`
  date or, without it, the day before the first voucher. Like the difference in opening balances in
  Tally, they are balanced on the :guilabel:`Current Year Earnings` account. With an
  :guilabel:`Import From` date, the vouchers before it are added to the opening balances, with
  their bills still open, and the income and expenses of earlier fiscal years are moved to the
  earnings.
- **Sequences**: The voucher numbers of Tally are kept even when they do not follow the date rules
  of the Odoo sequences (e.g., `CN/24-25/102` dated in the 2025-2026 fiscal year).
- **Countries**: The country names that differ between Tally and Odoo are mapped. The partners in
  an unknown country are imported as overseas partners.

.. _india/tally-import-review:

Review the imported entries
---------------------------

The vouchers that need attention (e.g., vouchers imported as journal entries instead of invoices,
GST differences, or uncertain GST in Tally) are marked as :guilabel:`To Review`, with the reason
logged in the chatter. To review them, click :guilabel:`To Review` on the card of their journal in
the :guilabel:`Accounting Dashboard`. Once corrected, click :guilabel:`Review` on the entry.

.. note::
   The following data is not imported:

   - The closing stock of the accounts integrated with the inventory, as Tally values it from the
     stock items and no export includes it. To import it, either export the masters with the
     closing balances as opening balances on the opening date and import the vouchers after it
     without :guilabel:`Import From` date, or book the variation of the stock at the end of each
     fiscal year on the :guilabel:`Closing Stock` account.
   - The stock quantities and the edit log.
   - The reverse charge, TDS, and ineligible input credit as such. These amounts are imported as
     accounted in Tally.
