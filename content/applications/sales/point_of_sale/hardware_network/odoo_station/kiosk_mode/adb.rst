=========
adb setup
=========

Set up :doc:`Odoo Station <../../odoo_station>` in :doc:`kiosk mode <../kiosk_mode>` on a device
using `Android Debug Bridge (adb) <https://developer.android.com/tools/adb>`_. `adb` is a
command-line tool available on Windows, macOS, and Linux that lets a computer communicate with an
Android device. The device can already be in use and does not need to be factory reset.

To set up a device with `adb`, follow these steps, each explained in its own section below:

#. :ref:`Install adb on the computer <pos/odoo-station/adb/install>`.
#. :ref:`Turn on the developer options on the device <pos/odoo-station/adb/developer-options>`.
#. :ref:`Connect the device to the computer <pos/odoo-station/adb/connect>`.
#. :ref:`Install Odoo Station <pos/odoo-station/adb/install-app>`, if the app is not already on the
   device.
#. :ref:`Remove the accounts <pos/odoo-station/adb/accounts>` from the device.
#. :ref:`Make Odoo Station the device owner <pos/odoo-station/adb/device-owner>`.
#. Optionally, :ref:`set the database and the admin PIN <pos/odoo-station/adb/options>`.
#. :ref:`Turn off debugging <pos/odoo-station/adb/debugging>`.

.. _pos/odoo-station/adb/install:

Install adb on the computer
===========================

Install `adb` on a computer as follows:

.. tabs::

   .. tab:: Windows

      #. Right-click the :guilabel:`Start` button, then click :guilabel:`Terminal` (or
         :guilabel:`Windows PowerShell`).
      #. Run the following command:

         .. code-block:: console

            winget install Google.PlatformTools

   .. tab:: macOS

      #. Press `⌘ + Space`, type `Terminal`, and press `Enter`.
      #. Run the following command:

         .. code-block:: console

            brew install android-platform-tools

   .. tab:: Linux (Debian, Ubuntu)

      #. Press `Ctrl + Alt + T` to open a terminal.
      #. Run the following command:

         .. code-block:: console

            sudo apt install adb

   .. tab:: Linux (Fedora)

      #. Press `Ctrl + Alt + T` to open a terminal.
      #. Run the following command:

         .. code-block:: console

            sudo dnf install android-tools

If `adb` is already installed, the terminal says so. In both cases, check the version of `adb`:

#. Close and reopen the terminal, so that it detects the new installation.
#. Run the following command:

   .. code-block:: console

      adb version

   The output shows the installed version.

The version must be 30 or higher to connect over Wi-Fi. If it is lower, `download the SDK Platform
Tools <https://developer.android.com/tools/releases/platform-tools>`_ and install them manually.

.. _pos/odoo-station/adb/developer-options:

Turn on the developer options on the device
===========================================

To turn on the developer options, follow these steps:

#. On the device, open :guilabel:`Settings`, then search for `build` to find :guilabel:`Build
   number`. It is usually in :guilabel:`About tablet`, :guilabel:`About phone`, or :guilabel:`About
   device`, depending on the device.
#. Tap :guilabel:`Build number` seven times, until the device says that developer mode is on.

.. seealso::
   `Android documentation: Enable developer options
   <https://developer.android.com/studio/debug/dev-options#enable>`_

.. _pos/odoo-station/adb/connect:

Connect the device
==================

Connect the device to the computer over Wi-Fi or with a USB cable.

.. tabs::

   .. tab:: Wi-Fi

      This option requires Android 11 or later. The device and the computer must be on the same
      Wi-Fi network.

      #. On the device, go to :menuselection:`Settings --> System --> Developer options`, enable
         :guilabel:`Wireless debugging`, then tap :guilabel:`Wireless debugging` to open its screen.
      #. Tap :guilabel:`Pair device with pairing code`. A window shows an IP address and port, and a
         six-digit code.
      #. On the computer, run the following command:

         .. code-block:: console

            adb pair <ip_address>:<port> <pairing_code>

         Replace:

         - `<ip_address>:<port>` with the IP address and port shown in the pairing window, such as
           `192.168.1.50:37123`;
         - `<pairing_code>` with the six-digit code shown in the pairing window, such as `123456`.

         The window closes on the device: it is paired.
      #. In the terminal, run the following command:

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
      #. On the device, tap :guilabel:`Allow` on the pop-up that asks to allow USB
         debugging.

To check the connection, run the following command in the terminal:

.. code-block:: console

   adb devices

In the command output, the device must be listed with its serial number followed by `device`, such
as `R52N1234567 device`. If the device is listed as `unauthorized`, or if the list is empty, see
:ref:`pos/odoo-station/troubleshooting/connection`.

.. _pos/odoo-station/adb/install-app:

Install Odoo Station
====================

Odoo Station must be installed on the device. Some devices come with the app already installed: in
that case, skip this step. To install the app from the computer, follow these steps:

#. On the computer, download `odoo-station-latest-release.apk
   <https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk>`_.
#. In the terminal, go to the download folder, then install the app with the following command:

   .. code-block:: console

      adb install odoo-station-latest-release.apk

.. _pos/odoo-station/adb/accounts:

Remove the accounts
===================

Android can only make Odoo Station the :ref:`device owner
<pos/odoo-station/kiosk-mode/device-owner>` of a device that has no account. This includes Google
accounts, manufacturer accounts such as Samsung or Xiaomi accounts, and work profiles.

To remove the accounts, follow these steps:

#. Open :menuselection:`Settings --> Accounts` (or :guilabel:`Passwords & accounts`).
#. Remove every account. Data that an account has not synced is removed from the device.

The accounts can be added back once the setup is done.

.. _pos/odoo-station/adb/device-owner:

Make Odoo Station the device owner
==================================

.. danger::
   Once Odoo Station is the device owner, it can only be removed by a factory reset, which erases
   all data on the device.

Run the following command:

.. code-block:: console

   adb shell dpm set-device-owner com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver

If the command output starts with `Success: Device owner set`, Odoo Station is the device owner and
the device can be locked in :doc:`kiosk mode <../kiosk_mode>`. If the output is different, see
:ref:`pos/odoo-station/troubleshooting/device-owner`.

.. _pos/odoo-station/adb/options:

Set the database and the admin PIN
==================================

This step is optional: the database URL and the admin PIN can also be set on the device, during the
:ref:`first launch <pos/odoo-station/first-launch>`. To set them from the computer, run the
following command:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --es database_url '<database>' --es pin '<pin>'"

Replace:

- `<database>` with the Odoo database URL, such as `mycompany.odoo.com`;
- `<pin>` with the admin PIN, such as `1234`. Use digits only, at least four. The PIN is needed to
  leave a station.

To set only one of them, delete `--es database_url '<database>'` or `--es pin '<pin>'`. For all
settings, see :ref:`pos/odoo-station/technical-reference/settings`.

.. _pos/odoo-station/adb/debugging:

Turn off debugging
==================

.. warning::
   Write down the admin PIN of Odoo Station first. With debugging turned off, a forgotten PIN may
   require a factory reset. See :ref:`pos/odoo-station/technical-reference/forgotten-pin`.

On the device, go to :menuselection:`Settings --> System --> Developer options` and disable
:guilabel:`USB debugging` and :guilabel:`Wireless debugging`. This prevents anyone from sending
commands to the device.
