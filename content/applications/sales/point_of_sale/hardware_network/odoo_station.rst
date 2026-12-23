:show-content:

============
Odoo Station
============

**Odoo Station** is an Android app that turns a POS terminal, a tablet, or a handheld device into a
dedicated Odoo device. It opens the :ref:`point of sale <pos/use/open-register>`, :ref:`kitchen
display <pos/preparation/application>`, :ref:`self-ordering kiosk <pos/self_order/configuration>`,
or order status screen directly, without going through the Odoo backend, and can keep users in that
station. It also lets Odoo send print requests to the printers connected to the device: built-in,
USB, or Bluetooth ESC/POS printers. In Odoo, these printers appear as **Obox** devices.

.. _pos/odoo-station/download:

App download
============

Odoo Station is not available on the Google Play Store. Install it using one of the following
methods:

- On a **Sunmi device**: from the Sunmi App Store.
- On any **Android device**: scan the QR code below with the device, or open the `download link
  <https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk>`_ on it.

  .. image:: odoo_station/download-qr-code.svg
     :width: 150px
     :alt: QR code to download Odoo Station.

.. _pos/odoo-station/device:

Compatible Android devices
==========================

Odoo Station runs on any device with **Android 10 or later**. It works best on **Android 13 or
later**, with an up-to-date **Android System WebView**.

On Sunmi, iMin, and Landi terminals, Odoo Station prints on the built-in printer and uses the
manufacturer's own features to lock the device, if required. Sunmi devices give Odoo Station the
most control over the device, with no extra setup.

.. seealso::
   :doc:`odoo_station/tested_devices`

.. _pos/odoo-station/first-launch:

First launch
============

To start Odoo Station for the first time and open the point of sale, follow these steps:

#. Open the Odoo Station app, then tap :guilabel:`Get started`.
#. Enter a name for the device or select one of the default suggestions, then tap :guilabel:`Next`.
   Choose a clear name to recognize the device in Odoo, for example with its location or its
   function, such as `Kitchen display`.
#. Enter the URL of the Odoo database, such as `mycompany.odoo.com`, then tap :guilabel:`Continue`.
#. Tap the station the device opens. The list shows the points of sale of the Odoo database.
#. Log in to Odoo as usual.
#. Optionally, choose an admin PIN of at least four digits. The PIN is needed to leave a station and
   to change the settings of the app.

.. note::
   - Steps already configured during the :ref:`device owner setup
     <pos/odoo-station/kiosk-mode/device-owner>` can be skipped.
   - The app may ask for access to some features of the device, such as running in the background or
     displaying over other apps. Allow them, so that Odoo Station works correctly.
   - If a pop-up offers to use a detected printer, skip it for now. Printers can be set up later, as
     explained in :ref:`pos/odoo-station/configuration/devices`.
   - Avoid easy PINs, such as `0000` or `1234`. A :ref:`new PIN can always be set
     <pos/odoo-station/technical-reference/forgotten-pin>`.

.. tip::
   - Instead of entering the URL of the database, tap :guilabel:`Connect with Obox` to :ref:`connect
     the device from Odoo <pos/odoo-station/connect-obox>`.
   - To open the :ref:`admin menu <pos/odoo-station/configuration/admin>`, tap five times in one of
     the four corners of the screen, then enter the admin PIN.

.. _pos/odoo-station/uses:

Odoo Station usage
==================

- **For employees**: a point of sale, a kitchen display, or a handheld device for waiters. An
  optional :ref:`admin PIN <pos/odoo-station/first-launch>` keeps the settings, the other stations,
  and the Odoo backend out of reach.
- **For customers**: a self-ordering kiosk or an order status screen. :doc:`Lock the device
  <odoo_station/kiosk_mode>` so that customers cannot leave Odoo Station.

.. _pos/odoo-station/obox:

Obox
====

**Obox** is the Odoo app that lists the devices running Odoo Station and the printers connected to
them. Odoo uses it to print on these printers and to manage the devices from the backend, for
example to reload the station or retrieve the logs.

The first time a device is :ref:`added in the app <pos/odoo-station/configuration/devices>`, or a
detected device is accepted, the app is registered in Odoo as an Obox. As long as no device is
added, no Obox is set up.

.. _pos/odoo-station/connect-obox:

Connect with Obox
-----------------

Connecting with Obox is an alternative to entering the URL of the database during the :ref:`first
launch <pos/odoo-station/first-launch>`. To connect the device with Obox, follow these steps:

#. On the database screen of the first launch, tap :guilabel:`Connect with Obox`. The device shows
   its serial number.
#. On another device, such as a computer, open the **Obox** app in Odoo, then click
   :guilabel:`Connect`. The device is usually detected automatically, for example when the browser
   can access the local network. Otherwise, enter the IP address and the serial number of the device
   manually.
#. The app may ask for access to some features of the device, such as running in the background or
   displaying over other apps. Allow them, so that Odoo Station works correctly.
#. The device appears in the Obox app, with the name chosen during the first launch. The devices
   that the station can access are also listed. They are set up as explained in
   :ref:`pos/odoo-station/configuration/devices`.
#. Once the device is connected, the Obox app offers more options: reload the page, lock the screen
   (for a kiosk), update the app, view general information, take a screenshot, and retrieve the
   logs.

.. seealso::
   :ref:`Obox settings <pos/odoo-station/configuration/obox>`

.. toctree::
   :titlesonly:

   odoo_station/configuration
   odoo_station/kiosk_mode
   odoo_station/tested_devices
   odoo_station/technical_reference
