=============
QR code setup
=============

Use this method for a device that is new or can be factory reset. The device installs :doc:`Odoo
Station <../../odoo_station>` by itself and becomes fully locked. No computer is needed.

.. important::
   Depending on the manufacturer, the device must support the QR code setup on its welcome screen.
   If the device does not support it, use the :doc:`ADB method <adb>` instead.

.. _pos/odoo-station/qr-code/reset:

Device factory reset
====================

.. danger::
   Performing a factory reset erases everything on the device: photos, apps, and accounts are
   removed. For a device that must keep its data, use the :doc:`ADB method <adb>` instead.

Skip this section if the device is new and shows its welcome screen. Otherwise, to factory reset the
device, go to :menuselection:`Settings --> System --> Reset options`. Then, choose :guilabel:`Erase
all data (factory reset)` and confirm.

.. note::
   On Samsung devices, go to :menuselection:`Settings --> General management --> Reset --> Factory
   data reset`.

.. _pos/odoo-station/qr-code/scan:

Scan the QR code
================

#. On the welcome screen of the device, which is the first screen after a factory reset and asks to
   choose a language, quickly tap the same spot of the screen six times in a row. This opens the QR
   code setup.

   .. image:: qr_code/welcome-screen.png
      :width: 500px
      :alt: Welcome screen of an Android device.

#. If the device asks for it, connect to a Wi-Fi network so that it can download the QR code reader.
#. Scan the default QR code below. The device then asks for the language, the time zone, the Wi-Fi
   network, the Odoo database, and the admin PIN. To set these values in advance instead of entering
   them on the device, scan a :ref:`custom QR code <pos/odoo-station/qr-code/advanced>`.

   .. image:: qr_code/default-qr-code.png
      :width: 180px
      :alt: Default QR code to set up Odoo Station.

#. Accept the screens that follow. The device downloads Odoo Station, sets it up automatically, and
   launches it.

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

   Keep the first four lines as they are. The other lines are optional:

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
        - The Odoo database the app connects to.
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

.. list-table::
   :header-rows: 1

   * - Issue
     - Solution
   * - Nothing happens after six taps.
     - Tap on an empty part of the screen, not on a button. Some devices have no QR code reader: use
       the :doc:`ADB method <adb>`.
   * - The camera opens, but nothing is scanned.
     - Raise the screen brightness, enlarge the QR code, and hold the device 20 to 30 cm away.
   * - :guilabel:`Can't set up device` or :guilabel:`Contact your IT admin` appears.
     - The device could not download the app. Check the Wi-Fi name and password, and make sure the
       network reaches the internet.
   * - The device asks for a Google account.
     - The QR code was not scanned on the welcome screen. Factory reset the device and start again.

.. seealso::
   - :doc:`troubleshooting`
   - `Android documentation: QR code method
     <https://developers.google.com/android/management/provision-device#qr_code_method>`_
