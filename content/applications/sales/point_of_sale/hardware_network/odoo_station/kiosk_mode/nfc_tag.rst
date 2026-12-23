=============
NFC tag setup
=============

Set up :doc:`Odoo Station <../../odoo_station>` in :doc:`kiosk mode <../kiosk_mode>` on any number
of devices with a single NFC tag. The devices must support NFC and be new or factory reset.

.. important::
   - Each manufacturer decides whether its devices read a setup tag on the welcome screen. If
     nothing happens when tapping the tag, use the :doc:`QR code method <qr_code>` instead.
   - The following items are required to set up an NFC tag:

     - An NFC tag large enough for the content. A card, a sticker, or a key fob all work.
     - An Android phone or an iPhone with NFC to write the tag.
     - An NFC writing app on that phone, such as NFC Tools.

.. _pos/odoo-station/nfc-tag/write:

Prepare the NFC tag
===================

To prepare the tag, follow these steps:

#. Open the NFC writing app on the phone.
#. Add a record of type :guilabel:`Data` (custom MIME type).
#. Set the content type to:

   .. code-block:: text

      application/com.android.managedprovisioning

#. Set the data to:

   .. code-block:: text

      android.app.extra.PROVISIONING_DEVICE_ADMIN_COMPONENT_NAME=com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver
      android.app.extra.PROVISIONING_DEVICE_ADMIN_PACKAGE_DOWNLOAD_LOCATION=https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk
      android.app.extra.PROVISIONING_DEVICE_ADMIN_SIGNATURE_CHECKSUM=1nMgAsotAcn9_JRzWtBzzyw2ECkfS_ddkcIdN7IY6JE
      android.app.extra.PROVISIONING_LEAVE_ALL_SYSTEM_APPS_ENABLED=true

   Optionally, to set the Wi-Fi network, language, and time zone in advance, add any of these lines
   to the data:

   .. code-block:: text

      android.app.extra.PROVISIONING_WIFI_SSID=MyWiFi
      android.app.extra.PROVISIONING_WIFI_PASSWORD=MyPassword
      android.app.extra.PROVISIONING_WIFI_SECURITY_TYPE=WPA
      android.app.extra.PROVISIONING_LOCALE=en_US
      android.app.extra.PROVISIONING_TIME_ZONE=Europe/Brussels

   Replace the example values as follows:

   .. list-table::
      :header-rows: 1

      * - Line
        - Value
      * - `PROVISIONING_WIFI_SSID`
        - The name of the Wi-Fi network.
      * - `PROVISIONING_WIFI_PASSWORD`
        - The Wi-Fi password. Remove the line for an open network.
      * - `PROVISIONING_WIFI_SECURITY_TYPE`
        - `WPA`, `WEP`, or `NONE` for an open network.
      * - `PROVISIONING_LOCALE`
        - The language of the device, such as `en_US` or `fr_BE`.
      * - `PROVISIONING_TIME_ZONE`
        - The time zone of the device, such as `Europe/Brussels`.

   Lines left out are asked on the device.
#. Hold the tag against the back of the phone to write it.

.. _pos/odoo-station/nfc-tag/tap:

Set up the device
=================

To set up Odoo Station on a device, follow these steps:

#. If the device is not new, factory reset it. The steps depend on the device: see the `Android
   help: Reset your Android device to factory settings
   <https://support.google.com/android/answer/6088915>`_.
#. Turn on the device.
#. On the welcome screen, hold the tag against the back of the device, where the NFC antenna is
   located.
#. Accept the screens that follow. The device joins the Wi-Fi network, downloads Odoo Station, and
   sets it up.

.. danger::
   A factory reset erases everything on the device. For a device that must keep its data, use the
   :doc:`adb method <adb>` instead.

.. _pos/odoo-station/nfc-tag/troubleshooting:

Troubleshooting
===============

.. _pos/odoo-station/nfc-tag/troubleshooting/ignored:

The tag is ignored
------------------

Check that the tag is large enough for the content and has the right content type. Then, move the
tag slowly along the back of the device. If it is still ignored, use the :doc:`QR code method
<qr_code>`.

.. _pos/odoo-station/nfc-tag/troubleshooting/cannot-set-up:

Can't set up device appears
---------------------------

The device could not download or verify the app. Check the Wi-Fi network and make sure it reaches
the internet. Then, check the data of the tag, and write the tag again if needed.

.. seealso::
   `Android documentation: NFC method
   <https://developers.google.com/android/management/provision-device#nfc_method>`_
