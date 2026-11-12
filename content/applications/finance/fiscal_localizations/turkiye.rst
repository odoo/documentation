=======
Türkiye
=======

.. |GİB| replace:: :abbr:`GİB (Turkish Revenue Administration (Gelir İdaresi Başkanlığı))`

.. _localizations_turkiye/configuration/modules:

Modules
=======

The following modules are installed automatically with the Turkish localization:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Türkiye - Accounting`
     - `l10n_tr`
     - Base Turkish :ref:`fiscal localization package <fiscal_localizations/packages>` complete with
       the Turkish chart of accounts, taxes, financial reports, and fiscal positions.
   * - :guilabel:`Türkiye - Accounting Reports`
     - `l10n_tr_reports`
     - Türkiye-specific tax and profit and loss reporting.

Additionally, the following modules must be manually :ref:`installed <general/install>` in order to
use the :ref:`localizations/turkiye/nilvera` for managing electronic documents:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Türkiye - Nilvera`
     - `l10n_tr_nilvera`
     - Integration module enabling communication with Nilvera and enabling the generation of
       e-Ledger files.
   * - :guilabel:`Türkiye - Nilvera E-Invoice`
     - `l10n_tr_nilvera_einvoice`
     - For sending and receiving basic scenario electronic invoices to/from Nilvera.
   * - :guilabel:`Türkiye - Nilvera E-Invoice Subscriptions`
     - `l10n_tr_nilvera_einvoice_subscription_sale`
     - Enables the handling of subscription products on invoices in Nilvera E-Invoicing cases.
   * - :guilabel:`Türkiye - e-Irsaliye (e-Dispatch)`
     - `l10n_tr_nilvera_edispatch`
     - Enables the generation and upload of e-Dispatch files.

.. note::
   In some cases, such as when upgrading to a version with additional modules, it is possible that
   modules may not be installed automatically. Any missing modules can be manually :ref:`installed
   <general/install>`.

.. seealso::
   :doc:`Turkish Payroll localization documentation <../../hr/payroll/payroll_localizations/turkey>`

.. _localizations/turkiye/specifics:

Localization overview
=====================

The Turkish localization package ensures compliance with Turkish fiscal and accounting
regulations. It includes tools for managing taxes, fiscal positions, reporting, and a predefined
chart of accounts tailored to Türkiye's standards.

The Turkish localization package provides the following key features to ensure compliance with
local fiscal and accounting regulations:

- :doc:`../accounting/get_started/chart_of_accounts`: a predefined structure tailored to Turkish
  accounting standards
- :ref:`localizations/turkiye/taxes`: pre-configured tax rates, including standard VAT, zero-rated,
  and exempt options
- :doc:`../accounting/taxes/fiscal_positions`: automated tax adjustments based on customer or
  supplier registration status
- :ref:`localizations/turkiye/eds`: integration with Nilvera to meet electronic document regulations

.. _localizations/turkiye/coa:

Chart of accounts
-----------------

In the :doc:`chart of accounts <../accounting/get_started/chart_of_accounts>`, accounts are
automatically mapped to their corresponding taxes and default accounts payable and accounts
receivable fields.

.. note::
   The Türkiye chart of accounts is based on the Turkish Revenue Administration's (Gelir İdaresi
   Başkanlığı's (GİB)) 7/A accounts, which provide a baseline of the necessary accounts. 7/B
   accounts are archived and can be unarchived if required.

.. _localizations/turkiye/taxes:

Taxes
-----

:doc:`Taxes <../accounting/taxes>` are automatically created and configured when the Turkish
localization is installed.

.. warning::
   Do not delete taxes, as they are used for e-invoice and e-archive invoices. However, new taxes
   can be generated, such as for :ref:`withholding tax reasons <localizations/turkiye/tax-creation>`
   that do not exist yet in the database.

.. _localizations/turkiye/tax-creation:

Create exception reasons
~~~~~~~~~~~~~~~~~~~~~~~~

To create additional exception reasons, follow these steps:

#. Enable :ref:`developer mode <developer-mode>` and navigate to :menuselection:`Accounting -->
   Configuration --> GIB Codes`.
#. Click the :guilabel:`New` button.
#. Enter a :guilabel:`Reason` and a :guilabel:`Reason Code` that match the values in `Nilvera's
   documentation <https://developer.nilvera.com/kod-listeleri>`_.
#. Select the corresponding code type:

   - :guilabel:`Withholding` for withholding tax reasons
   - :guilabel:`Exception` for tax-exempt reasons
   - :guilabel:`Export Exception` for export exception reasons
   - :guilabel:`Export Registration` for export-registered reasons
#. For :guilabel:`Withholding` reasons, enter the corresponding percentage.

Create withholding taxes
~~~~~~~~~~~~~~~~~~~~~~~~

A withholding tax is a :ref:`group of two taxes <taxes/computation/group-of-taxes>`: the regular VAT
tax and a negative tax for the withheld part of the VAT, which carries the withholding reason.

To create the withheld part of the tax, follow these steps:

#. Navigate to :menuselection:`Accounting --> Configuration --> Taxes`.
#. Click :guilabel:`New`.
#. Set the :doc:`Tax Computation <../accounting/taxes/tax_computation>` to :guilabel:`Percentage`.
#. Enter a negative :guilabel:`Amount` equal to the withheld part of the VAT, expressed as a
   percentage of the price. For example, for a 5/10 withholding on a 20% VAT, half of the VAT is
   withheld: 20% × 5/10 = 10%, so enter `-10`.

#. Select the :guilabel:`Withholding Reason`.
#. Complete the other fields of the form (:guilabel:`Tax Name`, :guilabel:`Tax Type`, etc.).

.. note::
   The :guilabel:`Withholding Reason` field only appears for taxes with a negative percentage whose
   :guilabel:`Country` is Türkiye.

Then, create the tax to use on invoices:

#. Click :guilabel:`New`.
#. Set the :doc:`Tax Computation <../accounting/taxes/tax_computation>` to :guilabel:`Group of
   Taxes`.
#. Add the regular VAT tax (e.g., :guilabel:`20%`) and the negative withholding tax created
   previously to the group.

.. _localizations/turkiye/eds:

Electronic document solution
----------------------------

The Turkish localization ensures compliance with the |GİB|'s requirements for e-invoice, e-archive,
e-dispatch, and e-ledger processes.

Through the Nilvera integration, Odoo enables the automated transmission, reception, and management
of e-documents in accordance with the |GİB|'s electronic document standards. The main
functionalities of the Nilvera integration include:

- :ref:`Creating and validating e-archives and e-invoices <localizations/turkiye/invoices-send>`
  directly from Odoo.
- :ref:`Receiving and processing responses from Nilvera/GİB
  <localizations/turkiye/invoices-receive>`.
- Storing transmitted XML and PDF versions for auditing.
- :ref:`Creating and uploading e-dispatch XML to and from Nilvera <localizations/turkiye/dispatch>`.

.. _localizations/turkiye/nilvera:

Nilvera integration
~~~~~~~~~~~~~~~~~~~

Supported document types
************************

.. tabs::

   .. tab:: e-Invoice

      The Turkish localization supports the following scenarios and invoice types:

      .. tabs::

         .. tab:: Basic

            - Sales
            - Withholding
            - Registered for export
            - Tax exempt
            - Return
            - Withholding Return

         .. tab:: Public Sector

            - Sales
            - Withholding
            - Tax exempt

         .. tab:: Commercial

            - Sales
            - Withholding
            - Registered for export
            - Tax exempt

         .. tab:: Export

            Odoo supports export scenarios for product export invoices to partners outside of
            Türkiye. Enable the :guilabel:`GİB Product Export Invoice` checkbox on the invoice
            instead of selecting a scenario. Export invoices are always sent as :guilabel:`Tax
            Exempt` invoices.

   .. tab:: e-Archive

      - Sales
      - Withholding
      - Registered for export
      - Tax exempt
      - Return
      - Withholding Return

   .. tab:: e-Dispatch and e-Receipt

      Odoo supports :ref:`generating and sending e-Dispatch notes
      <localizations/turkiye/dispatch-generate>` for delivery orders; and :ref:`receiving e-Dispatch
      notes <localizations/turkiye/dispatch-upload>` and :ref:`updating receipts
      <localizations/turkiye/dispatch-receipts>` with their content.

.. note::
   :guilabel:`Return` and :guilabel:`Withholding Return` invoices can only be sent via credit notes.

.. _localizations/turkiye/nilvera-configuration:

Configuration
*************

.. note::
   The `Nilvera documentation <https://test-setup.obs.tr-west-1.myhuaweicloud.com/odoo/Nilvera_Odoo_Integration_Information.pdf>`_
   provides instructions for accessing the sandbox and generating the API credentials.

To configure the Nilvera integration with your database, follow these steps:

#. Make sure the :guilabel:`Türkiye - Nilvera` module is :ref:`installed <general/install>`.
#. Navigate to :menuselection:`Accounting --> Configuration --> Settings` and scroll to the
   :guilabel:`Türkiye Electronic Integrations` section.
#. Configure:

   - :guilabel:`API Key` (generated in Nilvera)
   - :guilabel:`Incoming Invoices Journal` (i.e., :guilabel:`Purchases`)

To configure your customer contact records to be able to send them e-invoices via Nilvera, follow
these steps:

#. Navigate to :menuselection:`Accounting --> Customers --> Customers`.
#. Remove the :guilabel:`Customer Invoices` filter (if necessary), and select the partner to contact
   via Nilvera.
#. Open the :guilabel:`Accounting` tab and click :guilabel:`Verify` next to :guilabel:`Nilvera
   Status`.

.. _localizations/turkiye/invoices:

e-Invoices
**********

e-Invoice/e-Archive is a government-approved digital invoice system that replaces traditional paper
invoices, allowing businesses to issue, transmit, and store invoices electronically in compliance
with Turkish tax regulations. While e-Invoices are for customers who are registered with the |GİB|,
e-Archives can be sent to customers who are not registered with the |GİB|, ensuring senders can
comply with government regulations even when dealing with foreign customers or B2C workflows.

.. _localizations/turkiye/invoices-send:

Sending e-Invoices via Nilvera
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

To send an e-Invoice/e-Archive, follow these steps:

#. When :ref:`creating a customer invoice <accounting/invoice/creation>`, after selecting a
   :guilabel:`Customer`,

   - the :guilabel:`GİB Product Export Invoice` checkbox appears: enable it for product export
     invoices to partners outside of Türkiye.
   - if the customer's :guilabel:`Nilvera Status` is :guilabel:`E-Archive`, select the
     :guilabel:`Invoice Type`.
   - if the customer's :guilabel:`Nilvera Status` is :guilabel:`E-Invoice`, select the
     :guilabel:`Invoice Scenario` of the invoice to be sent to the |GİB| and its invoice type.
#. :ref:`Send <accounting/invoice/sending>` the invoice, and ensure :guilabel:`by Nilvera` is
   selected. Odoo sends the invoice as an e-Invoice if the customer is registered for
   e-invoicing, and as an e-Archive otherwise.

.. _localizations/turkiye/invoices-receive:

Update Nilvera status
^^^^^^^^^^^^^^^^^^^^^

To update the :guilabel:`Nilvera Status` of invoices in Odoo, follow these steps:

#. Open the :guilabel:`Accounting Dashboard`.
#. Click on the :guilabel:`Sales` journal.
#. Click the :icon:`fa-cog` (:guilabel:`Actions`) icon, then click :guilabel:`Refresh e-Invoices
   Status`. This action updates the :guilabel:`Nilvera Status` field on each invoice.

.. _localizations/turkiye/invoices-fetch:

Fetch e-Invoice PDFs
^^^^^^^^^^^^^^^^^^^^

There are two methods to fetch PDFs of e-invoices:

#. From the invoice list view:

   #. Go to :menuselection:`Accounting --> Customers --> Invoices`.
   #. Select one or multiple invoices.
   #. Click :guilabel:`Fetch Nilvera e-Invoice PDF`.
#. From an invoice form view: Once the :guilabel:`Nilvera Status` is :guilabel:`Successful`, click
   the :guilabel:`Fetch Nilvera e-Invoice PDF` button.

.. _localizations/turkiye/receive-purchase:

Receive purchase e-Invoices
^^^^^^^^^^^^^^^^^^^^^^^^^^^

To fetch e-invoices generated in Nilvera and received by your company:

#. Open the :guilabel:`Accounting Dashboard`.
#. Click on the :guilabel:`Purchase` journal.
#. Click the :icon:`fa-cog` (:guilabel:`Actions`) icon, then click :guilabel:`Fetch e-Invoices`. The
   received e-invoices are created as vendor bills in :guilabel:`Draft` status.

.. _localizations/turkiye/fetch-bill:

Fetch PDFs of bills generated in Odoo
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

For vendor bills that were created in Odoo, PDF retrieval works the same way as for customer
invoices:

#. Go to :menuselection:`Accounting --> Vendors --> Bills`.
#. Select one or multiple vendor bills.
#. Click the :guilabel:`Fetch Nilvera e-Invoice PDF` button.

.. _localizations/turkiye/invoices-cancel:

Cancel Nilvera e-Invoices
^^^^^^^^^^^^^^^^^^^^^^^^^

Odoo does not send cancellation requests to Nilvera. To cancel an invoice that was successfully sent
via Nilvera, follow these steps:

#. Cancel the invoice through the |GİB| or Nilvera first.
#. In Odoo, open the invoice and click :guilabel:`Cancel`.
#. Confirm the cancellation in the pop-up window. The invoice's status changes from
   :guilabel:`Posted` to :guilabel:`Cancelled`.

.. image:: turkiye/turkiye-einvoice-cancel.png
   :alt: Nilvera e-Invoice cancellation warning pop-up window.

.. warning::
   Cancelling an invoice in Odoo does not notify the authorities and cannot be undone. Only click
   :guilabel:`Cancel` once the invoice has already been cancelled through the |GİB| or Nilvera.

.. note::
   The :guilabel:`Cancel` button is only available for posted customer invoices whose
   :guilabel:`Nilvera Status` is :guilabel:`Successful`, and only to users with full accounting
   :doc:`access rights </applications/general/users/access_rights>` (e.g., :guilabel:`Accountant` or
   :guilabel:`Administrator` rights in the **Accounting** app).

.. _localizations/turkiye/invoices-commercial:

Commercial e-Invoices
^^^^^^^^^^^^^^^^^^^^^

Unlike basic invoices, the recipient of a commercial invoice can accept or reject it through the
|GİB|. To issue a commercial invoice, select :guilabel:`Commercial` as the :guilabel:`Invoice
Scenario` of the invoice.

.. rubric:: Sent commercial invoices

Once a commercial invoice is sent, its :guilabel:`Nilvera Status` changes to :guilabel:`Waiting`
and a banner indicates that the customer's response is pending. Click the :icon:`fa-refresh`
(:guilabel:`Synchronize with Nilvera`) icon next to the :guilabel:`Nilvera Status` to update it.

When the :guilabel:`Nilvera Status` is :guilabel:`Successful`, click the :icon:`fa-refresh`
(:guilabel:`Synchronize response`) icon to retrieve the customer's response. Odoo also retrieves
responses automatically. The :guilabel:`Nilvera Status` changes to:

- :guilabel:`Approved`: the customer accepted the invoice.
- :guilabel:`Approved Automatically`: the customer did not answer within 8 days, so the invoice was
  accepted automatically.
- :guilabel:`Rejected`: the customer rejected the invoice. The rejection reason is logged in the
  invoice's chatter, and the invoice is cancelled in Odoo.

.. rubric:: Received commercial bills

Odoo automatically fetches commercial bills from Nilvera. A banner on the bill indicates that your
response is pending. Click :guilabel:`Accept` or :guilabel:`Reject`, then click :guilabel:`Proceed`
to confirm. When rejecting a bill, enter the reason for rejection before clicking
:guilabel:`Proceed`.

.. important::
   The response is sent to Nilvera and cannot be undone.

.. _localizations/turkiye/dispatch:

e-Dispatch files
****************

.. _localizations/turkiye/dispatch-generate:

Generate e-Dispatch files
^^^^^^^^^^^^^^^^^^^^^^^^^

The e-Dispatch is an electronic document that replaces traditional paper delivery notes, allowing
businesses to digitally issue, transmit, and track shipment details for goods in transit. In Odoo,
users can generate e-Dispatch documents as XML and upload them through the Nilvera integration,
ensuring compliant and traceable delivery operations.

#. Navigate to :menuselection:`Inventory --> Operations --> Deliveries`.
#. Open an existing delivery order or create a new one.
#. Once a :guilabel:`Delivery Address` is selected, fill in the necessary information in the
   :guilabel:`e-Dispatch` tab that appears.
#. Once the delivery order is validated, click the :guilabel:`Send GİB e-Dispatch (XML)` button that
   appears to generate the XML file and send it to Nilvera.
#. Follow the :guilabel:`Nilvera Status` field on the delivery order. Click the :icon:`fa-refresh`
   (:guilabel:`Synchronize with Nilvera`) icon to update it.
   :icon:`fa-cog` :guilabel:`(Actions)` icon, then click :guilabel:`Generate GIB e-Dispatch (XML)`.

.. tip::
   To generate the XML file without sending it, click the :icon:`fa-cog` (:guilabel:`Actions`) icon,
   then click :guilabel:`Generate GİB e-Dispatch (XML)`. The file is attached to the delivery
   order.

.. _localizations/turkiye/dispatch-upload:

Upload e-Dispatch files
^^^^^^^^^^^^^^^^^^^^^^^

#. Download the received e-Dispatch XML from Nilvera.
#. Navigate to :menuselection:`Inventory --> Operations --> Receipts`.
#. Click the :guilabel:`Upload e-Receipt (XML)` button and select the downloaded file.

.. _localizations/turkiye/dispatch-receipts:

Update receipts from e-Dispatch files
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Receipts can be updated with the content of a received e-Dispatch XML file. To do so, follow these
steps:

#. Navigate to :menuselection:`Inventory --> Operations --> Receipts`, and open a receipt that is
   not done yet.
#. In the :guilabel:`e-Dispatch` tab, select the XML file corresponding to the receipt in the
   :guilabel:`e-Dispatch XML` field.
#. Click :guilabel:`Update From GİB e-Dispatch (XML)`. This:

   - updates the receipt's products, quantities, and scheduled date according to the XML file;
   - fills in the :guilabel:`e-Dispatch` tab (e.g., :guilabel:`Carrier`, :guilabel:`Delivery
     Notes`);
   - logs the XML file in the chatter. The e-Receipt PDF is then retrieved from Nilvera
     automatically.

.. note::
   The system fetches received e-Dispatch XML files from Nilvera automatically every 12 hours.

.. _localizations/turkiye/e-ledger:

Generate e-Ledger
~~~~~~~~~~~~~~~~~

The e-Ledger is an electronic system that enables businesses to digitally store and submit their
accounting records to the government for tax and regulatory compliance. In Odoo, users can generate
the e-Ledger as a zipped CSV file and report company records seamlessly through the Nilvera
integration.

#. Navigate to :menuselection:`Accounting --> Reporting --> General Ledger`.
#. Click the :icon:`fa-cog` (:guilabel:`Actions`) icon.
#. Click :guilabel:`Generate e-Ledger` to generate the file and download it to your computer.

.. _localizations/turkiye/contacts:

Company and contacts
====================

.. important::
   - To access all of these fields, go to the company's contact record in the Contacts app or to
     :menuselection:`Accounting --> Customers --> Customers`, remove the :guilabel:`Customer
     Invoices` filter, and select the company's contact record. This process differs from accessing
     the company record itself through the general settings.
   - Your company contact must be verified on Nilvera before sending invoices: set its
     :guilabel:`eInvoice format` to :guilabel:`Türkiye (UBL TR 1.2)` and click :guilabel:`Verify`.

To make use of the Türkiye localization, ensure the following information is correctly configured
in your company's contact record:

- :guilabel:`Company Name`: Must match the |GİB| registration
- :guilabel:`Turkish Tax Office`: Registered tax office
- :guilabel:`Tax ID`: VKN/TCKN - 10 digits for companies, 11 for individuals
- :guilabel:`Address`: Complete legal address
- :guilabel:`Country`: Registered country
- :guilabel:`Mersis Number`: To make the field visible, click the :icon:`fa-plus` (:guilabel:`plus`)
  icon next to the :guilabel:`Tax ID` field, and click :guilabel:`Mersis Number`. Then, enter the
  **Mersis** number.
- :guilabel:`eInvoice format`: Türkiye (UBL TR 1.2)
- :guilabel:`eInvoice Alias`: Acquired from Nilvera
- :guilabel:`eDispatch Alias`: Acquired from Nilvera

.. note::
   - The :guilabel:`eInvoice format` field is only visible in :ref:`developer mode
     <developer-mode>` once the :guilabel:`Türkiye - Nilvera` module is :ref:`installed
     <general/install>`. It is set automatically to :guilabel:`Türkiye (UBL TR 1.2)` for contacts
     whose country is Türkiye.
   - The :guilabel:`eInvoice Alias` and :guilabel:`eDispatch Alias` fields are only visible once
     the :guilabel:`eInvoice format` is :guilabel:`Türkiye (UBL TR 1.2)` and the contact's
     :guilabel:`Nilvera Status` is :guilabel:`E-Invoice`, which requires the :ref:`Nilvera
     integration <localizations/turkiye/nilvera-configuration>` to be configured and the contact
     to be verified.

For each contact, ensure the :guilabel:`Address`, :guilabel:`City`, :guilabel:`State`,
:guilabel:`Country`, :guilabel:`Tax ID`, and :guilabel:`eInvoice format` are configured.

.. tip::
   If the partner is not registered for e-invoicing, Odoo automatically defaults to e-Archive.

.. _localizations/turkiye/compliance:

Mandatory compliance information
================================

The following rules are mandatory for all users of the Türkiye localization integration. Compliance
with these requirements is essential for the legal validity of e-Documents issued through the |GİB|
via Nilvera.

.. _localizations/turkiye/structure:

Document numbering structure
----------------------------

All generated invoices and dispatch documents must follow a specific numbering structure: `three
alphanumeric characters` + `document year` + `sequential number`.

.. example::
   INV/2025/00001

The numbering must be unique, sequential, and continuous. Each document must have a distinct
identifier.

Once a file has been submitted, even if it returns an error, the same sequence number cannot be
used; a new document must be created.

.. seealso::
   - :doc:`../accounting/customer_invoices/sequence`
   - :doc:`../accounting/vendor_bills/sequence`

.. _localizations/turkiye/dispatch-sequence:

e-Dispatch numbering structure
------------------------------

To access the e-Dispatch numbering structure, navigate to :menuselection:`Inventory -->
Configuration --> Operation Types`, then select an operation matching the :guilabel:`Delivery
Orders` type.

An arbitrary alphanumerical :guilabel:`Sequence Prefix` can be set. The system uses only the last
three characters of that prefix. The prefix must contain at least three characters; any shorter
prefix is automatically denied by the system.

.. example::
   In the sequence WH/OUT/948224, the system will only send **224**.

.. tip::
   You can preview the sequence by going to :menuselection:`Inventory --> Configuration -->
   Operation Types --> Delivery Orders`. Once the sequencing is configured, the banner at the top
   shows a preview:

   .. image:: turkiye/banner-preview.png
      :alt: Banner preview of sequencing of e-Dispatch.

.. _localizations/turkiye/sequence:

Sequential number gaps
----------------------

If a sequence number is skipped, the previous missing numbers must be issued within 7 days.

.. example::
   If INV/2025/00002 is issued before INV/2025/00001, INV/2025/00001 must be issued within 7 days.

No sequence number can remain unissued beyond this period.

.. _localizations/turkiye/discounts:

Discount rules
--------------

Global discounts (discounts shown as a separate invoice line) cannot be issued. All discounts must
be applied at the product line level within the invoice.

.. _localizations/turkiye/e-ledger-compliance:

e-Ledger compliance
-------------------

The first issued invoice must represent the opening balance for the accounting period. All
subsequent invoices must follow the sequential numbering pattern.

.. example::
   INV/2025/00001, INV/2025/00002, INV/2025/00003, etc.

Sequential numbering must be maintained consistently across the e-Ledger to ensure data integrity
and compliance.

.. _localizations/turkiye/subscriptions:

Nilvera e-Invoice subscriptions
-------------------------------

.. note::
   Turkish e-Invoice law permits only one date range per invoice, at the header level, not per
   individual line item. Therefore, items with different subscription date ranges cannot be mixed on
   the same invoice. However, an item with a subscription date range can be mixed with items that
   that have no date range at all.

If the invoice is generated from the subscription order in the
:doc:`Subscriptions <../../sales/subscriptions>` app, the subscription order's date is used as the
invoice's date, at the header level.

Subscription dates must match across lines.
