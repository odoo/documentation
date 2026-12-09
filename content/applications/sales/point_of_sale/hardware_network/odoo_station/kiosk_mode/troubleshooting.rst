===============
Troubleshooting
===============

This page lists the most common problems encountered when setting up Odoo Station in kiosk mode
with the :doc:`adb method <adb>`, with their solutions. Find the symptom that matches the situation,
such as an error message or a behavior, and follow the corresponding solution.

.. note::
   Problems with the :doc:`QR code <qr_code>` and :doc:`NFC tag <nfc_tag>` methods are explained at
   the end of their own page.

.. _pos/odoo-station/troubleshooting/device-owner:

The device owner command fails
==============================

If the :ref:`device owner command <pos/odoo-station/adb/device-owner>` does not answer `Success:
Device owner set`, check the following table:

.. list-table::
   :header-rows: 1

   * - The output contains
     - Solution
   * - `already some accounts on the device`
     - Remove every account, then run the device owner command again. To see which accounts are
       left, run `adb shell dumpsys account`.
   * - `already several users on the device`
     - Remove the other users, the guests, and the work profile, as explained in the `Android help:
       Delete, switch, or add users <https://support.google.com/android/answer/2865483>`_. To list
       the users, run `adb shell pm list users`.
   * - `already set`
     - If the device owner command was already run, the setup is done. Otherwise, another app
       manages the device: factory reset it, then :ref:`choose a method
       <pos/odoo-station/kiosk-mode/methods>` to set it up again.
   * - `already has a profile owner`
     - Remove the work profile in :menuselection:`Settings --> Accounts`, then run the device owner
       command again.
   * - `Unknown admin`
     - Odoo Station is not installed, or a different build is installed. :ref:`Install the app
       <pos/odoo-station/adb/install-app>`, then run the device owner command again.

.. tip::
   If nothing helps, factory reset the device and use the :doc:`QR code method <qr_code>`. A freshly
   reset device has no account, so this always works.

.. _pos/odoo-station/troubleshooting/connection:

Device not detected
===================

.. list-table::
   :header-rows: 1

   * - `adb devices` output
     - Solution
   * - Nothing under `List of devices attached`
     - If the device is connected over USB, check that :guilabel:`USB debugging` is enabled and try
       another cable, as some cables only charge. On Windows, install the USB driver of the
       manufacturer.
   * - `unauthorized`
     - Tap :guilabel:`Allow` on the device. If nothing appears, unplug the cable, tap
       :guilabel:`Revoke USB debugging authorizations` in the developer options, and plug the cable
       in again.
   * - `offline`
     - Unplug and plug the cable in again, or disable and enable :guilabel:`Wireless debugging`.
   * - `adb: command not found`
     - `adb` is not installed, or the terminal was not reopened. See :ref:`Install adb
       <pos/odoo-station/adb/install>`.

.. _pos/odoo-station/troubleshooting/wifi-pairing:

Wi-Fi pairing errors
====================

If the `adb pair` or `adb connect` command fails, check the following table:

.. list-table::
   :header-rows: 1

   * - The output contains
     - Solution
   * - `Failed: Wrong password or protocol fault`
     - The code expired. Use the current code shown on the device.
   * - `failed to connect` or `No route to host`
     - Connect the device and the computer to the same Wi-Fi network. If the network blocks devices
       from communicating with each other, use a USB cable instead.
   * - `Connection refused`
     - The port is wrong. Pairing uses the port of the pairing window; connecting uses the port of
       the main :guilabel:`Wireless debugging` screen.

.. _pos/odoo-station/troubleshooting/install:

App installation errors
=======================

If the `adb install` command fails, check the following table:

.. list-table::
   :header-rows: 1

   * - The output contains
     - Solution
   * - `INSTALL_FAILED_UPDATE_INCOMPATIBLE`
     - Another build of the app is installed. Uninstall it first.
   * - `INSTALL_FAILED_VERSION_DOWNGRADE`
     - A newer version of the app is already installed. No further action is needed.
   * - `INSTALL_FAILED_INSUFFICIENT_STORAGE`
     - Free some space on the device.
   * - `No such file or directory`
     - The terminal is not in the download folder. Type `adb install`, followed by a space, then
       drag the file into the terminal.

.. _pos/odoo-station/troubleshooting/pin:

The device is locked and the PIN is forgotten
=============================================

See :ref:`pos/odoo-station/technical-reference/forgotten-pin`.
