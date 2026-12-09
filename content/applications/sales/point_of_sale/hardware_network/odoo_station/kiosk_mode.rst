:show-content:

==========
Kiosk mode
==========

**Kiosk mode** locks the device in :doc:`Odoo Station <../odoo_station>`. In kiosk mode, users:

- stay on the station;
- cannot open other apps, the device settings, or the notifications;
- need the :ref:`admin PIN <pos/odoo-station/configuration/admin>` to leave the station.

Kiosk mode is required for devices used by the public, such as a self-ordering kiosk or an order
status screen. For devices used by employees, it is optional.

Set up the app first, as explained in :ref:`pos/odoo-station/first-launch`.

.. _pos/odoo-station/kiosk-mode/methods:

Choose a method
===============

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Device
     - Method
     - What to do
   * - Sunmi :icon:`fa-star`
     - Device owner, automatic
     - Nothing: Odoo Station becomes the device owner on its first connection to Odoo.
   * - Landi C20Pro, iMin
     - Manufacturer's lock
     - Nothing: Odoo Station uses the lock of the terminal.
   * - Any device that can be reset to factory settings
     - :ref:`Device owner <pos/odoo-station/kiosk-mode/device-owner>`
     - Follow the :ref:`device owner setup <pos/odoo-station/kiosk-mode/device-owner>`.
   * - Any other device, including the Landi M20SE
     - :ref:`Odoo Station Lock <pos/odoo-station/kiosk-mode/odoo-station-lock>`
     - Follow the steps shown in the app.

**Device owner** is the most secure method: Odoo Station controls the device fully, and users cannot
leave the app.

**Odoo Station Lock** is less secure: users may briefly see parts of the device outside the app, but
they are sent back to Odoo Station.

.. _pos/odoo-station/kiosk-mode/device-owner:

Device owner
------------

The device owner setup makes Odoo Station the **device owner** of the Android device, and is the
most secure way to use kiosk mode. There are three methods to make Odoo Station the device owner:

- :doc:`QR code <kiosk_mode/qr_code>`: for new devices or ones that can be factory reset. The device
  installs Odoo Station by itself.
- :doc:`NFC tag <kiosk_mode/nfc_tag>`: for new devices or devices that can be factory reset and
  support NFC. This is the fastest method for setting up multiple devices.
- :doc:`ADB <kiosk_mode/adb>`: for devices that are already in use and need to retain their data, or
  devices that cannot scan a QR code. This method requires a computer.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Criteria
     - QR code
     - NFC tag
     - ADB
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
     - Slow
   * - Additional requirements
     - A camera
     - NFC
     - No account on the device

.. _pos/odoo-station/kiosk-mode/odoo-station-lock:

Odoo Station Lock
-----------------

**Odoo Station Lock** is a small companion app. It uses an Android accessibility service to keep
users in Odoo Station. The app offers it only when the device cannot be locked another way.

Odoo Station installs it itself. In the :ref:`admin menu <pos/odoo-station/configuration/admin>`,
the Odoo Station Lock service appears in the list of permissions to review, and the app guides each
step:

#. **Install**: if Android asks, turn on :guilabel:`Allow from this source`, then come back. If Play
   Protect offers to scan the app, accept, then install.
#. **Turn it on**: in the :guilabel:`Accessibility` settings, turn on :guilabel:`Odoo Station Lock`,
   then tap :guilabel:`Allow`.
#. **Restricted setting** (Android 13 and later): if Android refuses with :guilabel:`Restricted
   setting`, open the app info from the dialog in Odoo Station. Then, tap the :icon:`fa-ellipsis-v`
   :guilabel:`(three dots)` icon, choose :guilabel:`Allow restricted settings`, come back, and turn
   the service on.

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

   .. card:: ADB setup
      :target: kiosk_mode/adb

      Set up a device that is already in use from a computer, without erasing its data.

   .. card:: Troubleshooting
      :target: kiosk_mode/troubleshooting

      Solve issues with the device owner command, the connection, the app install, or the PIN.

.. toctree::
   :titlesonly:

   kiosk_mode/qr_code
   kiosk_mode/nfc_tag
   kiosk_mode/adb
   kiosk_mode/troubleshooting
