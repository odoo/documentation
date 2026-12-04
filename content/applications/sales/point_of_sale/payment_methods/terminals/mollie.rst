======
Mollie
======

**Mollie** is a payment service that offers payment solutions through physical :doc:`payment
terminals <../terminals>`, tap terminals, and terminal apps for Android and iOS devices.

.. note::
   Mollie payment terminals do not require an IoT Box to operate.

.. seealso::
   `List of supported countries
   <https://help.mollie.com/hc/en-us/articles/33911501243154-In-person-payments-supported-countries>`_

.. _pos/mollie/mollie_configuration:

Mollie configuration
====================

To configure a Mollie terminal, create a `Mollie account <https://my.mollie.com>`_, then follow
these steps:

#. In the left menu, go to :menuselection:`In-person payments`.
#. Check that the desired payment terminal is listed.
#. Click the :guilabel:`Developers` icon in the bottom left corner.
#. Copy the :guilabel:`Live API key`; it is required for the :ref:`Odoo POS configuration
   <pos/mollie/pos_configuration>` process.

.. important::
    The :guilabel:`Live API key` provides access to the Mollie account and must be kept secure.

.. note::
   Refer to the `Mollie website <https://www.mollie.com/products/pos-payments>`_ for a full list of
   supported terminals and their setup instructions.

.. _pos/mollie/pos_configuration:

Odoo POS configuration
======================

To connect the Mollie terminal with Odoo Point of Sale, follow these steps:

#. Go to :menuselection:`Point of Sale --> Configuration --> Payment Methods` and :doc:`create a
   payment method <../../payment_methods>`.
#. Click :guilabel:`Bank` in the :guilabel:`Type` field.
#. Set the :guilabel:`Journal` field to :guilabel:`Bank`.
#. Select the desired point of sale in the :guilabel:`Point of Sale` field.
#. Set the :guilabel:`Integration` field to :guilabel:`Terminal`.
#. Set the :guilabel:`Integrate with` field to :guilabel:`Mollie`.

   .. note::
      Make sure to paste the API key in the :ref:`Mollie payment provider form
      <payment_providers/mollie/configure_odoo>`.
#. Click :guilabel:`Connect Terminal` to detect the terminals linked to the Mollie account:

   - If a single terminal is detected and no terminal is set yet, its ID is filled in the
     :guilabel:`Mollie Terminal ID` field automatically.
   - Otherwise, select the terminal to use in the :guilabel:`Discovered Mollie terminals` dialog
     and click :guilabel:`Confirm`.

#. Click :guilabel:`Test` to check that Odoo can reach the terminal. A notification shows the
   terminal's status, brand, model, serial number, and supported currency.

.. note::
   - The :guilabel:`Test` button only appears once the :guilabel:`Mollie Terminal ID` field is set.
   - The terminal ID can also be entered manually. Find it on the Mollie dashboard, under
     the :guilabel:`In-person payments` section, by selecting the terminal and clicking
     :guilabel:`Terminal information`.
