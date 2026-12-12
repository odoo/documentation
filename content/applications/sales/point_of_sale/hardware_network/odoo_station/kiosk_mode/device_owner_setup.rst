:show-content:

==================
Device owner setup
==================

The device owner setup makes :doc:`Odoo Station <../../odoo_station>` the **device owner** of the
Android device. It is the most secure way to use :doc:`kiosk mode <../kiosk_mode>`. There are three
methods to make Odoo Station the device owner:

- :doc:`QR code <device_owner_setup/qr_code>`: for a new device, or one that can be factory reset.
  The device installs Odoo Station by itself.
- :doc:`NFC tag <device_owner_setup/nfc_tag>`: for new devices, or ones that can be factory reset,
  with NFC. It is the fastest method to set up many devices.
- :doc:`ADB <device_owner_setup/adb>`: for a device that is already in use and must keep its data,
  or that cannot scan a QR code. This method requires a computer.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * -
     - QR code
     - NFC tag
     - ADB
   * - New or factory reset device
     - Yes
     - Yes
     - Yes
   * - Device in use, keeps its data
     - No
     - No
     - Yes
   * - Needs a computer
     - No
     - No
     - Yes
   * - Installs the app by itself
     - Yes
     - Yes
     - No
   * - Joins the Wi-Fi by itself
     - Yes
     - Yes
     - No
   * - Good for many devices
     - Yes
     - Yes, the fastest
     - Slow
   * - Requires
     - A camera
     - NFC
     - No account on the device

.. cards::

   .. card:: QR code
      :target: device_owner_setup/qr_code

      Set up a new or factory reset device by scanning a QR code on its welcome screen.

   .. card:: NFC tag
      :target: device_owner_setup/nfc_tag

      Write one NFC tag, then tap it on each new or factory reset device to set it up.

   .. card:: ADB
      :target: device_owner_setup/adb

      Set up a device that is already in use from a computer, without erasing its data.

   .. card:: Troubleshooting
      :target: device_owner_setup/troubleshooting

      Solve issues with the device owner command, the connection, the app install, or the PIN.

.. toctree::
   :titlesonly:

   device_owner_setup/qr_code
   device_owner_setup/nfc_tag
   device_owner_setup/adb
   device_owner_setup/troubleshooting
