=============
Worldline API
=============

`Worldline <https://worldline.com/>`_ offers payment solutions through :doc:`payment terminals
<../terminals>` to handle customer transactions in Point Of Sale.

.. seealso::
   To connect a Worldline terminal using the CTEP protocol through an IoT system, refer to the
   :doc:`Worldline (IoT Box) <worldline_axepta>` documentation.

.. important::
   - This integration does not require an :doc:`IoT system </applications/general/iot>`.
   - Only the **Castles S1F2** and **Castles S1U2** terminals are currently supported.

.. _pos/worldline-api/credentials:

Worldline account configuration
===============================

Contact Worldline to get a terminal enabled for the Worldline Terminal API, and request the
following information:

- the **Merchant ID**;
- the **Terminal ID** of each terminal to connect;
- an **API key** for the Worldline Terminal API.

.. note::
   - Make sure the currency used by the point of sale is activated on the terminal. Otherwise,
     transactions are rejected with an error stating that the currency is not supported by the
     terminal.
   - Worldline provides separate credentials for its test environment. Use them together with the
     :guilabel:`Worldline Test Mode` option to test the payment flow without real transactions.

.. _pos/worldline-api/odoo-configuration:

Odoo configuration
==================

To connect the Worldline terminal with Odoo Point of Sale, follow these steps:

#. Go to :menuselection:`Point of Sale --> Configuration --> Payment Methods` and :doc:`create a
   payment method <../../payment_methods>`.
#. Set the :guilabel:`Journal` field to :guilabel:`Bank`.
#. Select the desired point of sale in the :guilabel:`Point of Sale` field.
#. Set the :guilabel:`Integration` field to :guilabel:`Terminal`.
#. In the payment terminal cards displayed below, locate the :guilabel:`Worldline API` card:

   - If the card shows an :guilabel:`Activate` button, click it to install the Worldline API
     integration. The payment method is saved and the page reloads.
   - Click :guilabel:`Setup` on the :guilabel:`Worldline API` card. The :guilabel:`Integrate with`
     field is set to :guilabel:`Worldline API`

#. Fill in the following fields with the information :ref:`provided by Worldline
   <pos/worldline-api/credentials>`:

   - :guilabel:`Worldline Merchant ID`
   - :guilabel:`Worldline Terminal ID`
   - :guilabel:`Worldline API Key`

#. Enable :guilabel:`Worldline Test Mode` if needed.
#. Save the payment method.
#. Click :guilabel:`Test` below the payment method's image to check that the Worldline credentials
   are valid and the connection is successful.

.. note::
   - Refunds are processed as unreferenced refunds: the customer must present their card on the
     terminal to receive a refund.
