=========
Safaricom
=========

**Safaricom** is a payment service that allows customers to pay with **M-Pesa** from their mobile
phone. Two payment types are available:

- **M-PESA Express**: a payment request is sent to the customer's phone, and the customer confirms
  the payment by entering their M-Pesa PIN.
- **Lipa na M-PESA**: the customer pays using the business till number or by scanning a QR code
  displayed in the POS, and the cashier selects the received transaction in the POS.

.. note::
   Safaricom payments do not require an IoT Box to operate.

.. _pos/safaricom/pos_configuration:

Odoo POS configuration
======================

To connect Safaricom M-Pesa with Odoo Point of Sale, follow these steps:

#. Go to :menuselection:`Point of Sale --> Configuration --> Payment Methods` and :doc:`create a
   payment method <../../payment_methods>`.
#. Set the :guilabel:`Journal` field to :guilabel:`Bank`.
#. Select the desired point of sale in the :guilabel:`Point of Sale` field.
#. Set the :guilabel:`Integration` field to :guilabel:`Terminal`.
#. Click :guilabel:`Activate` or :guilabel:`Setup` under the Safaricom integration from the list of
   providers if needed.
#. Optionally, set the :guilabel:`Integrate with` field to :guilabel:`M-Pesa`.
#. Disable :guilabel:`Test Mode` to process real payments. Leave it enabled to use the Safaricom
   sandbox environment.
#. Select the :guilabel:`Payment Type`: :guilabel:`M-PESA Express` or :guilabel:`Lipa na M-PESA`.
#. Fill in the :guilabel:`Consumer Key` and :guilabel:`Consumer Secret` fields.
#. Fill in the :guilabel:`Business Short Code` field with the business short code and the till
   number separated by a dash (e.g., ``123456-789012``).
#. If the :guilabel:`Payment Type` is set to :guilabel:`M-PESA Express`, fill in the
   :guilabel:`Passkey` field.
#. Save the payment method form.

.. important::
   The :guilabel:`Consumer Secret` and :guilabel:`Passkey` provide access to the Safaricom account
   and must be kept secure.

.. note::
   When the :guilabel:`Payment Type` is set to :guilabel:`Lipa na M-PESA`, the callback URLs are
   automatically registered with Safaricom when the payment method is created. If they were
   deleted, click :guilabel:`Register URLs` on the payment method form to register them again.
