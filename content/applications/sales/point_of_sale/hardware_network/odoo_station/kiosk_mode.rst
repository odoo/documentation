:show-content:

==========
Kiosk mode
==========

**Kiosk mode** locks the device in :doc:`Odoo Station <../odoo_station>`. When kiosk mode is
enabled, users:

- stay on the station;
- cannot leave Odoo Station or open other apps;
- cannot access the device settings or the notifications;
- need the :ref:`admin PIN <pos/odoo-station/configuration/admin>` to leave the station.

Kiosk mode is required for devices used by customers, such as a self-ordering kiosk or an order
status screen. For devices used by employees, it is optional.

.. important::
   Before setting up kiosk mode, :ref:`set up Odoo Station <pos/odoo-station/first-launch>`.

.. _pos/odoo-station/kiosk-mode/methods:

Choose a method
===============

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Device
     - Method
     - Process
   * - Sunmi
     - Device owner, automatic
     - Odoo Station becomes the device owner on its first connection to Odoo.
   * - Landi C20Pro, iMin
     - Manufacturer's lock
     - Odoo Station uses the terminal's lock.
   * - Any device that can be reset to factory settings
     - :ref:`Device owner <pos/odoo-station/kiosk-mode/device-owner>`
     - Follow the :ref:`device owner setup <pos/odoo-station/kiosk-mode/device-owner>`.
   * - Any other device, including the Landi M20SE
     - :ref:`Odoo Station Lock <pos/odoo-station/kiosk-mode/odoo-station-lock>`
     - Follow the steps shown in the app.

.. note::
   - **Device owner** is the most secure method, as Odoo Station controls the device fully, and
     users cannot leave the app.
   - **Odoo Station Lock** is less secure, as users may briefly see parts of the device outside the
     app, but they are sent back to Odoo Station.

.. _pos/odoo-station/kiosk-mode/device-owner:

Device owner
------------

The device owner setup makes Odoo Station the **device owner** of the Android device and is the most
secure way to use kiosk mode. There are three methods to make Odoo Station the device owner:

- :doc:`QR code <kiosk_mode/qr_code>`: for new devices or ones that can be factory reset. The device
  installs Odoo Station by itself.
- :doc:`NFC tag <kiosk_mode/nfc_tag>`: for new devices or devices that can be factory reset and
  support NFC. This is the fastest method for setting up multiple devices.
- :doc:`adb <kiosk_mode/adb>`: for devices that are already in use and need to retain their data, or
  devices that cannot scan a QR code. This method requires a computer.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Criteria
     - QR code
     - NFC tag
     - adb
   * - New or factory reset device
     - Yes
     - Yes
     - Yes
   * - Device already in use
     - No
     - No
     - Yes
   * - Computer required
     - No
     - No
     - Yes
   * - Automatic app installation
     - Yes
     - Yes
     - No
   * - Automatic Wi-Fi connection
     - Yes
     - Yes
     - No
   * - Multiple device setup
     - Yes
     - Yes, the fastest
     - Yes, the slowest
   * - Additional requirements
     - A camera
     - NFC
     - No account on the device

.. _pos/odoo-station/kiosk-mode/odoo-station-lock:

Odoo Station Lock
-----------------

**Odoo Station Lock** is a small companion app. It uses an Android accessibility service to keep
users in Odoo Station. The app offers it only when the device cannot be locked another way.

Odoo Station installs it itself and guides each step. To set up Odoo Station Lock, follow these
steps:

#. If Android blocks the installation, turn on :guilabel:`Allow from this source` to let Odoo
   Station install apps, then go back to Odoo Station.
#. If Play Protect offers to scan the app, accept the scan.
#. Tap :guilabel:`Install` to install Odoo Station Lock.
#. In the :guilabel:`Accessibility` settings, turn on :guilabel:`Odoo Station Lock`.
#. Tap :guilabel:`Allow` to let Odoo Station Lock keep users in Odoo Station.

.. note::
   On Android 13 and later, Android may refuse to turn on the service and show :guilabel:`Restricted
   setting`. In that case:

   #. In the dialog shown by Odoo Station, open the app info.
   #. Tap the :icon:`fa-ellipsis-v` :guilabel:`(three dots)` icon, then tap :guilabel:`Allow
      restricted settings`.
   #. Go back to the :guilabel:`Accessibility` settings and turn on :guilabel:`Odoo Station Lock`.

.. _pos/odoo-station/kiosk-mode/sunmi-mdm:

Sunmi kiosk mode and MDM
========================

- **Sunmi kiosk mode**: if an MDM puts Odoo Station in Sunmi's kiosk mode, Sunmi holds the lock and
  Odoo Station keeps the bars hidden while a station is open. Odoo Station never turns on Sunmi's
  kiosk mode itself.
- **Other MDMs** (Android Enterprise): an MDM can set the admin PIN and the lock of the app through
  its managed configuration. See :ref:`pos/odoo-station/technical-reference/mdm`.

.. _pos/odoo-station/kiosk-mode/leave:

Leave kiosk mode
================

Open the :ref:`admin menu <pos/odoo-station/configuration/admin>` with the admin PIN, then:

- tap :guilabel:`Quit station` to return to the list of stations;
- tap :guilabel:`Show Android home screen` to reach the device settings and other apps. Coming back
  to Odoo Station locks the station again. This option is hidden when the system holds the lock, as
  in Sunmi's kiosk mode.

.. cards::

   .. card:: QR code setup
      :target: kiosk_mode/qr_code

      Set up a new or factory reset device by scanning a QR code on its welcome screen.

   .. card:: NFC tag setup
      :target: kiosk_mode/nfc_tag

      Write one NFC tag, then tap it on each new or factory reset device to set it up.

   .. card:: adb setup
      :target: kiosk_mode/adb

      Set up a device that is already in use from a computer, without erasing its data.

   .. card:: Troubleshooting
      :target: kiosk_mode/troubleshooting

      Solve issues with the adb method: device owner command, connection, app install, or PIN.

.. toctree::
   :titlesonly:

   kiosk_mode/qr_code
   kiosk_mode/nfc_tag
   kiosk_mode/adb
   kiosk_mode/troubleshooting
