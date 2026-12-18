=========
ADB setup
=========

Use this method for a device that is already in use, or that cannot scan a QR code. Nothing is
erased: a few commands are run from a computer to set up :doc:`Odoo Station <../../odoo_station>`.
The `adb` commands are the same on Windows, macOS, and Linux.

.. _pos/odoo-station/adb/install:

Install adb on the computer
===========================

`adb` is the Android tool that sends commands to a device. Its commands are typed in a terminal:

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Computer
     - How to open a terminal
   * - Windows
     - Right-click the :guilabel:`Start` button, then click :guilabel:`Terminal` (or
       :guilabel:`Windows PowerShell`).
   * - macOS
     - Press `⌘ + Space`, type `Terminal`, and press `Enter`.
   * - Linux
     - Press `Ctrl + Alt + T`.

Then, install `adb`:

.. tabs::

   .. tab:: Windows

      .. code-block:: console

         winget install Google.PlatformTools

   .. tab:: macOS

      .. code-block:: console

         brew install android-platform-tools

   .. tab:: Linux (Debian, Ubuntu)

      .. code-block:: console

         sudo apt install adb

   .. tab:: Linux (Fedora)

      .. code-block:: console

         sudo dnf install android-tools

Close and reopen the terminal, then check the installed version:

.. code-block:: console

   adb version

.. important::
   The version must be 30 or higher to connect over Wi-Fi. If it is lower, `download the SDK
   Platform Tools <https://developer.android.com/tools/releases/platform-tools>`_ and install them
   manually.

.. _pos/odoo-station/adb/developer-options:

Turn on the developer options on the device
===========================================

#. Open :menuselection:`Settings --> About tablet`, :guilabel:`About phone`, or :guilabel:`About
   device`. The name depends on the device.
#. Tap :guilabel:`Build number` seven times, until the device says that developer mode is on.

   .. image:: adb/build-number.png
      :width: 500px
      :alt: Build number in the device settings.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Brand
     - Where to tap seven times
   * - Google Pixel, most tablets
     - :menuselection:`Settings --> About tablet --> Build number`
   * - Samsung
     - :menuselection:`Settings --> About tablet --> Software information --> Build number`
   * - Lenovo
     - :menuselection:`Settings --> About tablet --> Software version`
   * - Xiaomi, Redmi, POCO
     - :menuselection:`Settings --> About phone --> OS version` (or :guilabel:`MIUI version`)
   * - Sunmi, OPPO, Realme, OnePlus
     - :menuselection:`Settings --> About device --> Version --> Build number`

.. tip::
   Open :guilabel:`Settings` and search for `build`, or read the `Android documentation: Enable
   developer options <https://developer.android.com/studio/debug/dev-options#enable>`_.

.. _pos/odoo-station/adb/connect:

Connect the device
==================

Connect the device to the computer over Wi-Fi (recommended) or with a USB cable.

.. tabs::

   .. tab:: Wi-Fi

      This option requires Android 11 or later. The device and the computer must be on the same
      Wi-Fi network.

      #. On the device, go to :menuselection:`Settings --> System --> Developer options`, enable
         :guilabel:`Wireless debugging`, and open it.
      #. Tap :guilabel:`Pair device with pairing code`. A window shows an IP address and port, and a
         six-digit code.

         .. image:: adb/wireless-debugging.png
            :width: 500px
            :alt: Wireless debugging screen of the device.

      #. On the computer, run the following command:

         .. code-block:: console

            adb pair <ip_address>:<port> <pairing_code>

         Replace:

         - `<ip_address>:<port>` with the IP address and port shown in the pairing window, such as
           `192.168.1.50:37123`;
         - `<pairing_code>` with the six-digit code shown in the pairing window, such as `123456`.

         The window closes on the device: it is paired.
      #. Run the following command:

         .. code-block:: console

            adb connect <ip_address>:<port>

         Replace `<ip_address>:<port>` with the IP address and port now shown under :guilabel:`IP
         address & Port` on the :guilabel:`Wireless debugging` screen, such as
         `192.168.1.50:41235`. This port is different from the pairing port.

      .. seealso::
         `Android documentation: Connect to a device over Wi-Fi
         <https://developer.android.com/tools/adb#connect-to-a-device-over-wi-fi>`_

   .. tab:: USB cable

      #. On the device, go to :menuselection:`Settings --> System --> Developer options` and enable
         :guilabel:`USB debugging`.
      #. Plug the device into the computer.
      #. On the device, tap :guilabel:`Allow` when it asks to trust the computer.

Check the connection:

.. code-block:: console

   adb devices

The device must be listed as `device`. If it is listed as `unauthorized`, or if the list is empty,
see :ref:`pos/odoo-station/troubleshooting/connection`.

.. _pos/odoo-station/adb/install-app:

Install Odoo Station
====================

Skip this step if the app is already installed on the device.

#. On the computer, download `odoo-station-latest-release.apk
   <https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk>`_.
#. In the terminal, go to the download folder and install the app:

   .. tabs::

      .. tab:: Windows

         .. code-block:: console

            cd $HOME\Downloads
            adb install odoo-station-latest-release.apk

      .. tab:: macOS, Linux

         .. code-block:: console

            cd ~/Downloads
            adb install odoo-station-latest-release.apk

.. _pos/odoo-station/adb/accounts:

Remove the accounts
===================

Android only accepts a device owner on a device without any account: no Google account, no Samsung
or Xiaomi account, no work profile, and no second user.

#. Open :menuselection:`Settings --> Accounts` (or :guilabel:`Passwords & accounts`).
#. Remove every account. Data that an account has not synced is removed from the device.

The accounts can be added back once the setup is done.

.. _pos/odoo-station/adb/device-owner:

Make Odoo Station the device owner
==================================

.. danger::
   This cannot be undone without erasing the device. To stop Odoo Station from managing the device
   later, the device must be factory reset.

Run the following command:

.. code-block:: console

   adb shell dpm set-device-owner com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver

The answer starts with `Success: Device owner set`. The device can now be fully locked.

If the answer is different, check the following table:

.. list-table::
   :header-rows: 1

   * - The answer contains
     - Solution
   * - `already some accounts on the device`
     - An account is still on the device. :ref:`Remove the accounts
       <pos/odoo-station/adb/accounts>`, then run the command again.
   * - `already several users on the device`
     - Remove the other users, guests, and the work profile in :menuselection:`Settings --> System
       --> Multiple users`.
   * - `already set`
     - If the command was already run, the setup is done. Otherwise, another app manages the device:
       factory reset it, then use the :doc:`QR code method <qr_code>`.
   * - `Unknown admin`
     - Odoo Station is not installed. :ref:`Install it <pos/odoo-station/adb/install-app>`, then run
       the command again.

All the cases are listed in :ref:`pos/odoo-station/troubleshooting/device-owner`.

.. _pos/odoo-station/adb/options:

Choose what the device opens
============================

This step is optional: the options can also be set on the device screen. To set them from the
computer, run the following command:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --es database_url '<database>' --es pin '<pin>'"

Replace:

- `<database>` with the Odoo database the app connects to, such as `mycompany.odoo.com`;
- `<pin>` with the admin PIN, such as `1234`. Use digits only, at least four. The PIN is needed to
  leave a station.

Remove `--es database_url '<database>'` or `--es pin '<pin>'` to leave out an option. All the
options are listed in the :ref:`reference <pos/odoo-station/technical-reference/settings>`.

.. _pos/odoo-station/adb/debugging:

Turn off debugging
==================

On the device, go to :menuselection:`Settings --> System --> Developer options` and disable
:guilabel:`USB debugging` and :guilabel:`Wireless debugging`, so that nobody can send commands to
the device.

.. warning::
   Write down the admin PIN of Odoo Station first. With debugging turned off, a forgotten PIN may
   require a factory reset. See :ref:`pos/odoo-station/technical-reference/forgotten-pin`.
