=============
QR code setup
=============

Set up :doc:`Odoo Station <../../odoo_station>` in :doc:`kiosk mode <../kiosk_mode>` by scanning a
QR code on a device. The device must be new or factory reset. No computer is needed: the QR code can
be scanned from any screen, such as the one showing this page.

Depending on the manufacturer, the device must support the QR code setup on its welcome screen. If
it does not, use the :doc:`NFC tag method <nfc_tag>` or the :doc:`adb method <adb>` instead.

.. _pos/odoo-station/qr-code/setup:

Set up the device
=================

.. danger::
   A factory reset erases all the data on the device. To keep the data, use the :doc:`adb method
   <adb>` instead.

To set up Odoo Station on a device, follow these steps:

#. If the device is not new, factory reset it. The steps depend on the device: see the `Android
   help: Reset your Android device to factory settings
   <https://support.google.com/android/answer/6088915>`_.
#. Turn on the device.
#. On the welcome screen, tap an empty area six times quickly. This opens the QR code setup.

   .. image:: qr_code/welcome-screen.png
      :width: 500px
      :alt: Welcome screen of an Android device.

#. If prompted, connect to Wi-Fi to download the QR code reader.
#. Scan the QR code below.

   .. image:: qr_code/default-qr-code.png
      :width: 180px
      :alt: QR code to set up Odoo Station.

#. Follow the instructions on the device. Depending on the device, it asks for the language, the
   time zone, and the Wi-Fi network if it is not connected yet. The device then downloads Odoo
   Station, sets it up, and launches it.
#. In Odoo Station, follow the :ref:`first launch <pos/odoo-station/first-launch>` steps, such as
   entering the URL of the Odoo database and the admin PIN.

.. note::
   To set these values in advance instead of entering them on the device, scan a :ref:`custom QR
   code <pos/odoo-station/qr-code/advanced>`.

.. _pos/odoo-station/qr-code/advanced:

.. spoiler:: Advanced: create a custom QR code

   To skip some steps on the device, create a custom QR code with a QR code generator. Choose one
   that encodes plain text and does not shorten it into a link. Use the following text and remove
   the lines that are not needed:

   .. code-block:: json

      {
        "android.app.extra.PROVISIONING_DEVICE_ADMIN_COMPONENT_NAME": "com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver",
        "android.app.extra.PROVISIONING_DEVICE_ADMIN_PACKAGE_DOWNLOAD_LOCATION": "https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk",
        "android.app.extra.PROVISIONING_DEVICE_ADMIN_SIGNATURE_CHECKSUM": "1nMgAsotAcn9_JRzWtBzzyw2ECkfS_ddkcIdN7IY6JE",
        "android.app.extra.PROVISIONING_LEAVE_ALL_SYSTEM_APPS_ENABLED": true,
        "android.app.extra.PROVISIONING_LOCALE": "en_US",
        "android.app.extra.PROVISIONING_TIME_ZONE": "Europe/Brussels",
        "android.app.extra.PROVISIONING_WIFI_SSID": "MyWiFi",
        "android.app.extra.PROVISIONING_WIFI_SECURITY_TYPE": "WPA",
        "android.app.extra.PROVISIONING_WIFI_PASSWORD": "MyPassword",
        "android.app.extra.PROVISIONING_ADMIN_EXTRAS_BUNDLE": {
          "database_url": "mycompany.odoo.com",
          "pin": "1234"
        }
      }

   Keep the braces `{` and `}` and the first four settings, from
   `PROVISIONING_DEVICE_ADMIN_COMPONENT_NAME` to `PROVISIONING_LEAVE_ALL_SYSTEM_APPS_ENABLED`, as
   they are. The other settings are optional:

   .. list-table::
      :header-rows: 1

      * - Line
        - Value
      * - `PROVISIONING_LOCALE`
        - The language of the device, such as `en_US` or `fr_BE`.
      * - `PROVISIONING_TIME_ZONE`
        - The time zone of the device, such as `Europe/Brussels`.
      * - `PROVISIONING_WIFI_SSID`
        - The name of the Wi-Fi network.
      * - `PROVISIONING_WIFI_SECURITY_TYPE`
        - `WPA`, `WEP`, or `NONE` for an open network.
      * - `PROVISIONING_WIFI_PASSWORD`
        - The Wi-Fi password. Remove the line for an open network.
      * - `database_url`
        - The URL of the Odoo database, such as `mycompany.odoo.com`.
      * - `pin`
        - The admin PIN of Odoo Station. It must have at least four digits.

   The `database_url` and `pin` lines are :ref:`Odoo Station settings
   <pos/odoo-station/technical-reference/settings>`. Keep them inside
   `PROVISIONING_ADMIN_EXTRAS_BUNDLE`, or remove the whole `PROVISIONING_ADMIN_EXTRAS_BUNDLE` block
   if none is needed.

   .. important::
      - The text must stay valid JSON: every line ends with a comma, except the last one of each
        block.
      - If the QR code contains the Wi-Fi password or the admin PIN, use a QR code generator that
        runs on the computer rather than a website, and do not share the QR code.

.. _pos/odoo-station/qr-code/troubleshooting:

Troubleshooting
===============

.. _pos/odoo-station/qr-code/troubleshooting/no-reader:

Nothing happens after six taps
------------------------------

Tap an empty area of the screen, not a button. If nothing happens, the device does not support the
QR code setup: either its hardware, such as the camera, or its software does not allow it. Use the
:doc:`NFC tag method <nfc_tag>` or the :doc:`adb method <adb>` instead.

.. _pos/odoo-station/qr-code/troubleshooting/no-scan:

The camera opens, but nothing is scanned
----------------------------------------

Increase the brightness of the screen showing the QR code, enlarge the QR code, and hold the device
20 to 30 cm away.

.. _pos/odoo-station/qr-code/troubleshooting/cannot-set-up:

Can't set up device or Contact your IT admin appears
----------------------------------------------------

The device could not download or verify the app. Check the Wi-Fi network and make sure it reaches
the internet. With a custom QR code, also check the Wi-Fi name and password in it, then create the
:ref:`custom QR code <pos/odoo-station/qr-code/advanced>` again if needed.

.. _pos/odoo-station/qr-code/troubleshooting/google-account:

The device asks for a Google account
------------------------------------

The QR code was not scanned on the welcome screen. Factory reset the device and start again.

.. seealso::
   `Android documentation: QR code method
   <https://developers.google.com/android/management/provision-device#qr_code_method>`_
