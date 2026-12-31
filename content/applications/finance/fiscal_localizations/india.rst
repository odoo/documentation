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

.. _india/itc-04:

ITC-04 Return
=============

Form GST ITC-04 is a return in which a principal (manufacturer) reports the inputs and capital
goods sent to job workers, as well as those received back or supplied from the job workers'
premises. It is filed half-yearly by taxpayers with an annual aggregate turnover above ₹5 crore and
annually by others.

The ITC-04 return is divided into the following tables:

- **Table 4**: Goods sent to job workers.
- **Table 5A**: Goods received back from the job worker to whom they were sent.
- **Table 5B**: Goods received back from a job worker other than the one to whom they were sent.
- **Table 5C**: Goods sent to job workers and supplied to customers directly from the job workers'
  premises.

.. note::
   - Make sure the :guilabel:`India - ITC 04 Report` (`l10n_in_itc04_report`) module is
     :ref:`installed <general/install>`.
   - Complete the :ref:`E-Way bill setup <india/e-waybill-setup>` and the :ref:`GST return filing
     setup <india/gstr_configuration>`.
   - Job workers must have their :guilabel:`Country` set to `India`, and a :guilabel:`GSTIN` or a
     :guilabel:`State` if they are unregistered.

.. _india/itc-04-workflow:

ITC-04 workflow in Odoo
-----------------------

In Odoo, job work is managed with
:doc:`subcontracting </applications/inventory_and_mrp/manufacturing/subcontracting>`, where the
job worker is the subcontractor of the product's subcontracting :abbr:`BoM (Bill of Materials)`.
The ITC-04 return is built from the E-Way bills and challans of the transfers to and from the
job workers.

.. _india/itc-04-table-4:

Goods sent to job workers (Table 4)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. Confirm a purchase order for a product using :doc:`resupply subcontracting
   </applications/inventory_and_mrp/manufacturing/subcontracting/subcontracting_resupply>`, and
   validate the delivery sending the components to the job worker.
#. On the delivery, click :guilabel:`Create e-Waybill / Challan`. The :guilabel:`Delivery Challan
   (Sub-Type: Job Work)` :guilabel:`Document Type` is selected by default.
#. Click :guilabel:`Generate` to send the E-Way bill to the NIC portal.

.. note::
   Only generated E-Way bills are reported in Table 4.

.. _india/itc-04-table-5ab:

Goods received back from job workers (Tables 5A and 5B)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. Validate the receipt of the finished product from the job worker, or the return of unused
   components.
#. On the receipt, click :guilabel:`Create e-Waybill / Challan`. The :guilabel:`Delivery Challan
   (Sub-Type: Job Work Returns)` :guilabel:`Document Type` is selected by default.
#. Select how the goods are received back:

   - :guilabel:`e-Waybill`: Click :guilabel:`Generate` to send the E-Way bill to the NIC portal.
   - :guilabel:`Challan by Us`: The goods are moved under a challan issued by the company. Click
     :guilabel:`Confirm`.
   - :guilabel:`Received from Other Party`: Enter the number and the :guilabel:`Challan Date` of the
     challan issued by the job worker, and click :guilabel:`Confirm`.

The goods are reported in **Table 5A** when the :guilabel:`Dispatch From` address of the E-Way bill
belongs to the job worker to whom the goods were sent, and in **Table 5B** otherwise. To report
goods received back from another job worker, select that job worker in the :guilabel:`Dispatch
From` field.

.. note::
   - The original challan under which the goods were sent is retrieved from the related Table 4
     E-Way bill.
   - The quantities scrapped from the receipt are reported as losses and wastes.

.. _india/itc-04-table-5c:

Goods supplied from the job worker's premises (Table 5C)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

#. Enable the :guilabel:`Dropship` route on the subcontracted product, so that the job worker
   delivers the finished product directly to the customer.
#. Confirm a sales order for the product, then confirm the purchase order created for the job
   worker. The components are sent to the job worker as for :ref:`Table 4 <india/itc-04-table-4>`.
#. Validate the dropship once the job worker delivers the goods to the customer.
#. Create and confirm the invoice from the sales order. The invoice is automatically set as the
   :guilabel:`Related Invoice` in the :guilabel:`Additional Info` tab of the dropship.

.. note::
   The goods are reported in the period of the invoice date.

.. _india/itc-04-filing:

File the ITC-04 return
----------------------

To file the ITC-04 return, follow these steps:

#. Go to :menuselection:`Accounting --> Accounting --> Tax Returns`, click :guilabel:`New`, select
   the :guilabel:`ITC-04` return type and the period, and click :guilabel:`Generate Return`.
#. Open the return to review its validation checks. They flag the data missing from the return,
   such as transfers to or from job workers without an E-Way bill or challan, receipts without the
   job worker's challan number or date, dropships without a posted invoice, and job workers without
   a country, GSTIN, or state. Click a check to open the related records and correct them, then
   click :guilabel:`Validate`.
#. Click :guilabel:`Submit`, then :guilabel:`Push Data` to send the data to the GST portal. The
   data is sent in the background, and the JSON file sent is attached in the chatter. If the data
   cannot be sent, the :guilabel:`Sent` stage turns red and the error is logged in the chatter.
#. Click :guilabel:`Check Status` to retrieve the processing status from the GST portal. Once the
   data is processed, the :guilabel:`Submitted` stage turns green. If the GST portal reports errors
   in the data, the stage turns red and the errors are attached in the chatter. Correct the data,
   then click the :icon:`fa-ellipsis-v` :guilabel:`(ellipsis)` icon and select :guilabel:`Reset` to
   submit the return again.
#. File the return on the GST portal, then click :guilabel:`Mark as Filed` to complete it in Odoo.

.. important::
   Once a return is marked as filed, it cannot be reset or submitted again.

.. tip::
   - The ITC-04 return is semi-annual by default. To file it annually, go to
     :menuselection:`Accounting --> Configuration --> Return Types`, open :guilabel:`ITC-04`, and
     set its :guilabel:`Frequency` to :guilabel:`Fiscal Year`.
   - Click the :icon:`fa-ellipsis-v` :guilabel:`(ellipsis)` icon on the ITC-04 return to
     :guilabel:`Generate XLSX` or to view the transfers reported in each table.
