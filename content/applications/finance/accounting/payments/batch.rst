==============
Batch payments
==============

Batch payments act as an organizational tool that groups multiple individual customer or vendor
payments into a single file. Rather than managing transactions one by one, you can consolidate them
to generate a detailed deposit slip or a single electronic payment file. This significantly
simplifies :doc:`bank reconciliation <../bank/reconciliation>`: when a bulk sum appears on your bank
statement, Odoo uses the batch reference to automatically match and reconcile all underlying
payments in a single step.

For customer payments, the feature supports both physical payments, such as :doc:`checks
<pay_checks>` and cash, and electronic transfers. Group incoming cash or check payments into batches
to print bank deposit slips to ensure your internal records mirror the lump-sum deposit on your bank
statement. On the vendor side, batch payments streamline bulk electronic transfers. Instead of
processing supplier invoices manually, select multiple bills and generate a single outgoing payment
file to upload directly to your banking portal. Because these file formats are region-specific
(e.g., :doc:`SEPA <sepa_payments>` in Europe, :ref:`NACHA <l10n_us/nacha>` in the U.S., or the
global :ref:`ISO 20022 <accounting/sepa_payments/iso20022>` standard), consult your country's
:doc:`fiscal localization <../../fiscal_localizations>` documentation to verify supported formats.

.. seealso::
   :doc:`../payments`
   :doc:`sepa_payments`

.. _accounting/batch/configuration:

Configuration
=============

Make sure batch payments are enabled by opening the **Accounting** app, going to
:menuselection:`Configuration --> Settings`, scrolling down to the :guilabel:`Customer Payments`
section, and enabling :guilabel:`Batch Payments`.

.. note::
   This enables both customer *and* vendor batch payments.

.. tip::
   According to your needs, check that the following apps are installed in the **Apps** app:

   - :doc:`SEPA Credit Transfer <sepa_payments>`
   - :doc:`SEPA Direct Debit <sepa_payments>`
   - :doc:`SEPA Payments for Payroll <../../../hr/payroll>`
   - :doc:`Payment Provider: Sepa Direct Debit <sepa_payments>`
   - :ref:`NACHA Payments <l10n_us/nacha>`

.. _accounting/batch/creation:

Batch creation
==============

To create customer or vendor batch payments and add existing payments to them, follow these steps:

#. Make sure all payments to be included in the batch have been :ref:`registered
   <accounting/payments/from-invoice-bill>`.
#. Open the **Accounting** app and go to :menuselection:`Customers --> Batch Payments` or
   :menuselection:`Vendors --> Batch payments` according to the nature of the payment and click
   :guilabel:`New`.
#. Next, configure the batch payment:

   - :guilabel:`Batch Type`: select whether the money is being transferred to your account
     (:guilabel:`Inbound`) or to someone else's account (:guilabel:`Outbound`).
   - :guilabel:`Bank`: the bank :doc:`journal <../get_started/journals>` to use for this batch.
   - :guilabel:`Payment Method`: the payment method used for the invoices' payments. Only payments
     matching the payment method selected will appear.
   - :guilabel:`Date`: the batch's creation date.
   - :guilabel:`Reference`: the reference of the batch. Leave it empty to generate it automatically.
   - :guilabel:`Add a line`: click it to select the payments to include in the batch.

#. Once all desired payments are included, click :guilabel:`Validate` to finalize the batch.

Alternatively, you can select the relevant payments and create a batch payment directly from them:

#. Make sure all payments to be included in the batch have been :ref:`registered
   <accounting/payments/from-invoice-bill>`.
#. Open the **Accounting** app and go to :menuselection:`Customers --> Payments` or
   :menuselection:`Vendors --> Payments` and select all payments to include in the batch.
#. Click :guilabel:`Create Batch`, *or* :icon:`fa-cog` :guilabel:`(Actions)`, and select
   :guilabel:`Create batch payment`.
#. In the view form, review the selected payments. If any individual payments are missing, click
   :guilabel:`Add a line`, then select the missing payments to include in the batch.
#. If you're using ISO 20022 as :guilabel:`Payment Method`, you can define the charge baring options
   in the :guilabel:`Charge Bearer` field.
#. Once all desired payments are included, click :guilabel:`Validate` to finalize the batch.

To view existing batch payments, go to :menuselection:`Customers --> Batch Payments` or
:menuselection:`Vendors --> Batch Payments`.

.. note::
   - All payments in a batch *must* use the same payment method.
   - Once validated, no additional payments can be added to a batch. You can delete the batch if
     necessary by clicking :icon:`fa-cog` :guilabel:`(Actions)` and then :icon:`fa-trash-o`
     :guilabel:`(Delete)`.

.. tip::
   - Click :icon:`fa-print` :guilabel:`Print` to download a list of the included payments.
   - To filter payments by payment method, click on the :guilabel:`Payment Method` column header
     during the batch payment creation step.

.. _accounting/batch/bank_reconciliation:

Bank reconciliation
===================

Once the :doc:`bank transactions <../bank/transactions>` have been created in your database, you can
:ref:`reconcile them with the batch payment <accounting/reconciliation/reconcile>`.

.. image:: batch/batch-reconciliation.png
   :alt: Reconciling the batch payment with all its transactions

.. note::
   If a specific payment could not be processed by the bank or is missing, remove the line
   corresponding to that payment by using the :icon:`fa-trash-o` (:guilabel:`Delete`) button before
   validating the reconciliation of the batch payment.

.. _accounting/batch/bank-accounts:

Bank accounts
=============

Odoo distinguishes between :guilabel:`Banks` (the financial institution issuing the account) and
:guilabel:`Bank Accounts` (the specific account number and routing details).

You can store banking details for both your own company and your :doc:`contacts
<../../../essentials/contacts>`. Odoo automatically uses this information when needed, such as when
generating batch payment files.

To protect your business against :ref:`phishing scams <accounting/batch/phishing>`, Odoo configures
all new bank accounts as "untrusted" by default, preventing outgoing wire transfers until you
:ref:`manually verify and trust <accounting/batch/bank-account-configuration>` the account.

.. seealso::
   :doc:`sepa_payments`
   :ref:`NACHA <l10n_us/nacha>`

.. _accounting/batch/bank-account-configuration:

Configuration
-------------

.. note::
   The **Contacts** app can be :ref:`installed <general/install>` from the **Apps** dashboard.

To configure bank accounts for your own company or its customers or vendors, open the **Contacts**
app, select a contact, and click the :guilabel:`Accounting` tab. Then, click the :guilabel:`Bank
accounts` field and either select an existing account or :guilabel:`Create...` one.

To create or configure a bank account, fill in these fields:

- :guilabel:`Account Number`: The bank account number.
- :guilabel:`BIC/SWIFT`: The :abbr:`BIC (Business Identifier Code)` or :abbr:`SWIFT (Society for
  Worldwide Interbank Financial Telecommunication)` code of the bank.
- :guilabel:`Holder Name`: The name of the bank account's holder.
- Toggle :guilabel:`Send Money` to mark the account as :guilabel:`Trusted`. Marking the account as
  :guilabel:`Trusted` enables you to send money to this account, so only do this when you are
  certain the information is correctly entered and was not provided by a :ref:`phishing attack
  <accounting/batch/phishing>`.
- :guilabel:`Company`: In a multi-company environment, select the companies having access to the
  account or leave blank for unrestricted access.

.. tabs::

   .. tab:: :guilabel:`Note`

      Write an internal note about the bank account if desired.

   .. tab:: :guilabel:`Bank Information`

      - :guilabel:`Bank Name`: Enter the name of the bank.
      - :guilabel:`Bank Address`: Enter the address of the bank.

When done, click :guilabel:`Save`.

.. note::
   Some countries may require additional bank information such as :guilabel:`Routing Number` (e.g.,
   the United States). Check the :doc:`fiscal localization <../../../finance/fiscal_localizations>`
   of your country.

.. _accounting/batch/phishing:

Phishing attacks
----------------

A **phishing attack** is an online scam designed to trick individuals or companies into giving away
sensitive information or money by sending out fraudulent communication. Fraudsters pretend to be
legitimate companies and may use partial information to give credibility to their requests.

There are several types of phishing attacks, including **invoice fraud**. In this case, the
fraudster pretends to be a genuine supplier following up on unpaid bills or sending a new invoice,
but with different payment information than usual and with fake contact details.

To protect yourself from these types of phishing attacks, remain vigilant when you receive
unexpected invoices or payment requests.

.. important::
   In case of doubt, **we recommend contacting the vendor by phone**. Make sure to call an official
   phone number by searching yourself, as the URLs, email addresses, and phone numbers written in
   the communication you received may be fake.
