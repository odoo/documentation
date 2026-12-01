:show-content:

===============
Payment methods
===============

Configure a payment method with Odoo Point of Sale to provide customers with various payment
options, including cash, card payments through a :ref:`configured payment terminal
<pos/terminals/configuration>`, :doc:`online payments <../../finance/payment_providers>`, or
:doc:`customer accounts <payment_methods/customer_credit>`.

.. cards::

   .. card:: Cash machines
      :target: payment_methods/cash_machines

      Integrate cash machines to automate cash handling and transaction validation.

   .. card:: Customer account
      :target: payment_methods/customer_credit

      Allow customers to pay on credit, deposit funds, and manage their debt directly from the POS.

   .. card:: QR code payments
      :target: payment_methods/qr_code_payment

      Generate QR codes for customers to scan and pay using mobile banking apps.

   .. card:: Payment terminals
      :target: payment_methods/terminals

      Connect and configure supported card terminals (e.g., Adyen, Stripe, Ingenico) to process card
      payments.

.. seealso::
   `Payment methods (video tutorial) <https://www.youtube.com/watch?v=eHr4tS8Wmss>`_

Configuration
-------------

To create a payment method, go to :menuselection:`Point of Sale --> Configuration --> Payment
Methods`, click :guilabel:`New`, and follow the next steps:

#. Enter a name for the payment method.
#. Select the payment method type:

   - :guilabel:`Cash`: For cash payments and :doc:`cash machines <payment_methods/cash_machines>`.
   - :guilabel:`Bank`: For card, terminal, and QR code payments.
   - :guilabel:`Customer Account`: To let customers pay using their :doc:`customer account
     <payment_methods/customer_credit>`.
   - :guilabel:`Online`: To link the payment method to a :doc:`payment provider
     <../../finance/payment_providers>` and enable online payments, select a provider in
     the :guilabel:`Allowed Providers` field or click :icon:`fa-arrow-right` :guilabel:`Payment
     Providers` to install one.
#. Select the preferred :doc:`Journal <../../finance/accounting/get_started/journals>` to record all
   transactions (:guilabel:`Cash` and :guilabel:`Bank` methods only). Optionally, add extra
   accepted :ref:`currencies <pos/payment_methods/multi-currency>` in the :guilabel:`Currencies`
   field.
#. Select the appropriate :guilabel:`Point of Sale` to enable the payment method.
#. Set the :guilabel:`Integration` field to one of the following options:

   - :guilabel:`None required`: For cash payments.
   - :guilabel:`Terminal`: :ref:`Set up a terminal <pos/terminals/configuration>` and allow card
     payments.
   - :guilabel:`Bank App (QR Code)`: Add at least one :ref:`bank account
     <accounting/journals/bank>` to the journal to enable :doc:`QR code payments
     <payment_methods/qr_code_payment>` with a bank app. Select a :guilabel:`QR Code Format` in the
     form.
   - :guilabel:`Cash Machine`: Connect a :doc:`Cashdro <payment_methods/cash_machines/cashdro>`,
     a :doc:`Cashmatic <payment_methods/cash_machines/cashmatic>`,
     or a :doc:`Glory <payment_methods/cash_machines/glory>` :doc:`cash machine
     <payment_methods/cash_machines>` to automate the point of sale's cash transactions.
     Only available for :guilabel:`Cash` methods.

   For :guilabel:`Terminal`, :guilabel:`Quick Pay (QR Code)`, and :guilabel:`Cash Machine`, then
   select the device or provider in the :guilabel:`Integrate with` field.
#. Save.

.. note::
   - The :guilabel:`Delivery Payment` option links a payment method to online orders placed through
     :doc:`Urban Piper <restaurant/urban_piper>`. Select the appropriate
     :guilabel:`Delivery Provider` to associate with the payment method.
   - If the Accounting app is installed, use the :guilabel:`Intermediary Account` field, if needed,
     to record transactions for this payment method in a specific receivable account for
     better traceability. Leave the field empty to use the company's default :ref:`receivable
     account <accounting/accounts-receivable-payable>`. When a :ref:`journal
     <accounting/journals/bank>` is selected, an :ref:`Outstanding Account
     <accounting/journals/outstanding-accounts>` can also be set if required.

.. tip::
   - Use a dedicated :ref:`cash journal <accounting/journals/cash>` to record cash payments.
   - Always set the :guilabel:`Journal` to :guilabel:`Bank` when :ref:`configuring a payment
     terminal <pos/terminals/configuration>`.
   - You can manage all configured payment methods linked to a POS in the :ref:`POS settings
     <pos/use/settings>` by navigating to the :guilabel:`Payment` section and adding or removing
     them via the dropdown under :guilabel:`Payment Methods`.

.. _pos/payment_methods/multi-currency:

Multi-currency payments
-----------------------

:guilabel:`Cash` and :guilabel:`Bank` payment methods can accept payments in currencies other than
the POS currency. To do so, :ref:`activate the currencies <multi-currency/config-enable>`, then add
them to the payment method's :guilabel:`Currencies` field. Other payment method types only accept
the POS currency.

On the payment screen, the payment method then displays one button per currency, each showing the
amount due converted into that currency. Click the relevant currency button to add a payment line
in that currency; the currency code is displayed on the payment line.

Payments are converted into the order's currency using the :ref:`currency rates
<multi-currency/config-rates>` configured in the database.

One-click payment
-----------------

The one-click payment feature allows you to bypass the payment screen for a faster checkout. To
activate this setting, navigate to the :ref:`POS settings <pos/use/settings>`, scroll down to the
:guilabel:`Payment` section, and enable :guilabel:`One-click Payment`. Then, select one or multiple
payment methods in the :guilabel:`Payment Methods` field.

Once activated and configured, :ref:`open the POS register <pos/use/open-register>` and add products
to the cart. The previously selected payment methods are displayed as shortcut buttons next to the
:guilabel:`Payment` button. Clicking a payment method validates the order immediately and brings
you to the payment confirmation screen.

.. important::
   While cash payments are supported, the one-click payment feature assumes the amount received is
   exact. If the customer requires change, use the standard :guilabel:`Payment` button to enter the
   amount tendered manually.

.. note::
   The feature is unavailable for online, delivery, and customer account payment methods, and for
   methods integrated with a terminal, a cash machine, or a QR code provider.

.. toctree::
   :titlesonly:

   payment_methods/cash_machines
   payment_methods/customer_credit
   payment_methods/qr_code_payment
   payment_methods/terminals
