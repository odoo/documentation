.. |LNA| replace:: :abbr:`LNA (Local Network Access)`

================
Receipt printers
================

Receipt printers integrate with Point of Sale systems to receive print jobs directly from the POS.
Once properly configured and connected, this integration enables automatic receipt printing for
every completed transaction.

.. important::
   Epson printers are strongly recommended. The following printers are compatible with Odoo:

   - Network-based printers that support the ePOS communication protocol (without IoT), such as
     the TM-m30 iii (model 112 or 152).
   - ePOS printers with USB connectivity that require an :doc:`IoT connection
     </applications/general/iot/connect>`.
   - ESC/POS printers that require an :doc:`IoT connection
     </applications/general/iot/connect>` using either a USB or network-based interface.

   Bluetooth printers are not compatible with Odoo.

.. seealso::
   - `Receipt printers without IoT (video tutorial)
     <https://youtu.be/OUUi6N_xT-U?si=NZ9PPrsXDUcJ4kSy>`_
   - `Receipt printers with IoT (video tutorial)
     <https://youtu.be/ORojunUs5Bs?si=FrDJ0N-9f8SJlQrA>`_

.. _pos/epos-printers/configuration:

Configuration
=============

To configure the printer, connect it to a power source, then to the network using either Wi-Fi or
an Ethernet cable. Then, power the printer on; an automatic ticket with the printer's IP address
gets printed upon connection. Keep it for the configuration process.

To link the printer with the Point of Sale, follow the next steps:

#. Go to :menuselection:`Point of Sale --> Configuration --> Settings`.
#. Scroll down to the :guilabel:`Connected Devices` section and enable :guilabel:`Receipt Printers`.
#. Click the :guilabel:`Printers` field, then select :guilabel:`Create`.
#. In the :guilabel:`Create Receipt Printers` popup, enter the printer's :guilabel:`Name`.
#. Specify the printer's purpose by selecting either :guilabel:`Preparation` or :guilabel:`Receipt`.
#. Set the :guilabel:`Printer Type` to :ref:`IP address <pos/epos-printers/supported-printers>` or
   :ref:`IoT <pos/epos-printers/iot-supported-printers>`.
#. Depending on the selected :guilabel:`Printer Type`, enter the :guilabel:`Epson Printer IP
   Address` or select the relevant :guilabel:`IoT Device`.
#. Enable :guilabel:`Use Local Network Access` to allow the printer to be detected through
   :doc:`Local Network Access (LNA) <pos_lna>`.
#. Select the :guilabel:`Paper Size` supported by the printer.
#. Click :guilabel:`Save`.

.. note::
   Once configured, printers can be managed from :menuselection:`Point of Sale --> Configuration
   --> Printers`.

.. tip::
   Activate :ref:`developer mode <developer-mode>` to reveal the :guilabel:`Connection Timeout`
   field. This field sets the maximum delay (in milliseconds) allowed for the printer to respond
   before a print job is marked as failed. Increase the value if timeouts occur frequently due to a
   slow network or older printer hardware.

.. seealso::
   - :doc:`pos_lna`
   - :doc:`epos_ssc`
   - :doc:`/applications/general/iot/devices/printer`

.. _pos/epos-printers/supported-printers:

Directly supported ePOS printers
================================

The **Epson TM-m30 i/ii/iii (Wi-Fi or Ethernet only) models** are recommended, as they are integrated with Odoo Point of
Sale.

Other Wi-Fi or Ethernet Epson printer models that support the **ePoS protocol** should also be
compatible.

It is also recommended to activate :doc:`pos_lna` instead of generating a :ref:`self-signed certificate
<pos/epos-ssc/certificate>` to allow the communication between the point of sale and the printer.

.. important::
   - The printer must be capable of operating in HTTP mode.
   - When using LNA:

     - the printer must have a **static IP address**; otherwise, it may become unreachable. The static IP should be
       configured through the router.
     - certain settings of Epson printers :ref:`must be disabled <pos/epos-printers/lna-epson>`.

.. _pos/epos-printers/lna-epson:

Epson printer setup with LNA
----------------------------

Before activating :doc:`pos_lna` when configuring an Epson printer, follow these steps:

#. Open the browser, type the printer's IP address in the search bar (e.g., `https://192.168.1.25`),
   and press `Enter`.
#. On the security warning page, click :guilabel:`Advanced`, then :guilabel:`Proceed to [IP address]
   (unsafe)` to force the connection.
#. On the EPSON platform, click :guilabel:`Advanced Settings`, then :guilabel:`Administrator Login`
   to log in to the printer's homepage.
#. Type the initial password located at the back of the printer in the :guilabel:`Current Password`
   field, then press `Enter`.
#. Go to :menuselection:`Print --> Secure Printing` and tick the :guilabel:`Disable` option.
#. Go to :menuselection:`Network Security --> SSL/TLS --> Basic` and tick the :guilabel:`Disable`
   option.

.. _pos/epos-printers/sunmi-devices:

Sunmi POS systems
-----------------

`Sunmi POS devices <https://www.sunmi.com/en/products>`_ are Android-based systems that combine POS
management and printing functionality. The `Sunmi D3 <https://www.sunmi.com/en/d3-family>`_ and
`Sunmi T3 <https://www.sunmi.com/en/t3-family/>`_ include a built-in receipt printer.

To learn more about setting up a Sunmi device, check the :doc:`odoo_station` page.

.. _pos/epos-printers/iot-supported-printers:

IoT-connected printers
======================

The following printers require an :doc:`IoT connection </applications/general/iot/devices/printer>` to
be compatible with Odoo:

- Epson TM-T20 family (incompatible ePOS software)
- Epson TM-T88 family (incompatible ePOS software)

.. _pos/epos-printers/troubleshooting:

Troubleshooting
===============

To resolve common hardware issues, including connectivity failures, configuration errors, and
physical maintenance, follow the instructions below:

- If Google Chrome denies access to local devices, printers and IoT boxes will fail to connect.
  :ref:`Grant the necessary browser permissions <pos/lna/browser-permission>` to restore the
  connection.
- Check the printer's blinking lights to help identify the source of a problem.
- If the printer does not print the first automatic ticket with the IP address, check the network
  cable or Wi-Fi connection.
- If the receipt comes out blank, the paper roll may be upside down; try flipping it.
- If the POS cannot connect to the printer, make sure the printer's IP address entered in Odoo
  matches the one on the first automatically printed ticket. Also, ensure the router assigns the
  printer a static IP address.
