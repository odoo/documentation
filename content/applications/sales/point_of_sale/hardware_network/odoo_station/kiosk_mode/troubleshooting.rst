===============
Troubleshooting
===============

.. _pos/odoo-station/troubleshooting/device-owner:

The device owner command fails
==============================

If the :ref:`device owner command <pos/odoo-station/adb/device-owner>` does not answer `Success:
Device owner set`, check the following table:

.. list-table::
   :header-rows: 1

   * - The answer contains
     - Cause
     - Solution
   * - `already some accounts on the device`
     - An account is still set up. Android only locks down a device that has none.
     - Remove every account, then run the command again. To see which accounts are left, use the
       command below.
   * - `already several users on the device`
     - The device has a second user, a guest, or a work profile.
     - Remove them in :menuselection:`Settings --> System --> Multiple users`. To list them, use the
       command below.
   * - `already set`
     - The device already has a device owner.
     - If the command was already run, the setup is done. Otherwise, another app manages the device:
       factory reset it, then use the :doc:`QR code method <qr_code>`.
   * - `already has a profile owner`
     - The device has a work profile.
     - Remove the work profile in :menuselection:`Settings --> Accounts`, then run the command
       again.
   * - `Unknown admin`
     - Odoo Station is not installed, or a different build is installed.
     - :ref:`Install the app <pos/odoo-station/adb/install-app>`, then run the command again.

To list the accounts left on the device, run:

.. code-block:: console

   adb shell dumpsys account

To list the users, run:

.. code-block:: console

   adb shell pm list users

.. tip::
   If nothing helps, factory reset the device and use the :doc:`QR code method <qr_code>`. A freshly
   reset device has no account, so this always works.

.. _pos/odoo-station/troubleshooting/connection:

The computer does not see the device
====================================

.. list-table::
   :header-rows: 1

   * - What `adb devices` shows
     - Solution
   * - Nothing under `List of devices attached`
     - Check that :guilabel:`USB debugging` is enabled. Try another cable, as some cables only
       charge. On Windows, install the USB driver of the manufacturer.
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

Wi-Fi pairing fails
===================

.. list-table::
   :header-rows: 1

   * - The answer contains
     - Solution
   * - `Failed: Wrong password or protocol fault`
     - The code was not accepted. The code changes each time: read the one on the device and try
       again.
   * - `failed to connect` or `No route to host`
     - The device and the computer are not on the same Wi-Fi network, or the network blocks devices
       from communicating with each other. Use a USB cable instead.
   * - `Connection refused`
     - The port is wrong. Pairing uses the port of the pairing window; connecting uses the port of
       the main :guilabel:`Wireless debugging` screen.

.. _pos/odoo-station/troubleshooting/install:

The app does not install
========================

.. list-table::
   :header-rows: 1

   * - The answer contains
     - Solution
   * - `INSTALL_FAILED_UPDATE_INCOMPATIBLE`
     - Another build of the app is installed. Uninstall it first.
   * - `INSTALL_FAILED_VERSION_DOWNGRADE`
     - A newer version is already installed. Nothing else is needed.
   * - `INSTALL_FAILED_INSUFFICIENT_STORAGE`
     - Free some space on the device.
   * - `No such file or directory`
     - The terminal is not in the download folder. Type `adb install`, followed by a space, then
       drag the file into the terminal.

.. _pos/odoo-station/troubleshooting/qr-nfc:

The QR code or the NFC tag does nothing
=======================================

.. list-table::
   :header-rows: 1

   * - Issue
     - Solution
   * - Six taps do nothing.
     - The device has no QR code reader in its setup. Use the :doc:`ADB method <adb>`.
   * - The tag is ignored.
     - Check that the tag is large enough for the content and was written with the right content
       type. Move the tag slowly along the back of the device. Otherwise, use the :doc:`QR code
       method <qr_code>`.
   * - :guilabel:`Can't set up device` appears.
     - The app could not be downloaded, or its signature did not match. Check the Wi-Fi network,
       then create the :ref:`custom QR code <pos/odoo-station/qr-code/advanced>` again.

.. _pos/odoo-station/troubleshooting/pin:

The device is locked and the PIN is forgotten
=============================================

See :ref:`pos/odoo-station/technical-reference/forgotten-pin`.
