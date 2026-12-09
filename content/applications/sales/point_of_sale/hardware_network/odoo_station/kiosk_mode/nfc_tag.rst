=============
NFC tag setup
=============

Use this method for a device that is new, can be factory reset, and supports NFC. Write one NFC tag,
then tap it on each device to set up :doc:`Odoo Station <../../odoo_station>`. This method is also
convenient for setting up many devices.

.. important::
   - Each manufacturer decides whether its devices read a setup tag on the welcome screen. If
     nothing happens when tapping the tag, use the :doc:`QR code method <qr_code>` instead.
   - The following items are required to set up an NFC tag:

     - An NFC tag large enough for the content. A card, a sticker, or a key fob all work.
     - An Android phone or an iPhone with NFC to write the tag.
     - An NFC writing app on that phone, such as NFC Tools.

.. _pos/odoo-station/nfc-tag/write:

Write the tag
=============

#. Open the NFC writing app on the phone.
#. Add a record of type :guilabel:`Data` (custom MIME type).
#. Enter this content type:

   .. code-block:: text

      application/com.android.managedprovisioning

#. Enter this content as the data:

   .. code-block:: text

      android.app.extra.PROVISIONING_DEVICE_ADMIN_COMPONENT_NAME=com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver
      android.app.extra.PROVISIONING_DEVICE_ADMIN_PACKAGE_DOWNLOAD_LOCATION=https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk
      android.app.extra.PROVISIONING_DEVICE_ADMIN_SIGNATURE_CHECKSUM=1nMgAsotAcn9_JRzWtBzzyw2ECkfS_ddkcIdN7IY6JE
      android.app.extra.PROVISIONING_LEAVE_ALL_SYSTEM_APPS_ENABLED=true

   Optionally, add any of the following lines at the end of the data. They set the Wi-Fi network,
   the language, and the time zone in advance, so that they do not have to be entered on each
   device:

   .. code-block:: text

      android.app.extra.PROVISIONING_WIFI_SSID=MyWiFi
      android.app.extra.PROVISIONING_WIFI_PASSWORD=MyPassword
      android.app.extra.PROVISIONING_WIFI_SECURITY_TYPE=WPA
      android.app.extra.PROVISIONING_LOCALE=en_US
      android.app.extra.PROVISIONING_TIME_ZONE=Europe/Brussels

   See the :ref:`QR code method <pos/odoo-station/qr-code/advanced>` for the meaning of each line.
   Fields left out are asked on the device.
#. Hold the tag against the back of the phone to write it.

.. _pos/odoo-station/nfc-tag/tap:

Tap the tag on the device
=========================

#. Factory reset the device if it is not new: go to :menuselection:`Settings --> System --> Reset
   options --> Erase all data`.
#. On the welcome screen, hold the tag against the back of the device, where its NFC antenna is.
#. Accept the screens that follow. The device joins the Wi-Fi network, downloads Odoo Station, and
   sets it up.

.. danger::
   A factory reset erases everything on the device. For a device that must keep its data, use the
   :doc:`ADB method <adb>` instead.

.. seealso::
   - :ref:`pos/odoo-station/troubleshooting/qr-nfc`
   - `Android documentation: NFC method
     <https://developers.google.com/android/management/provision-device#nfc_method>`_
