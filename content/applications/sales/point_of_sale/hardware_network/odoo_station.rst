:show-content:

============
Odoo Station
============

**Odoo Station** is an Android app that turns a POS terminal, a tablet, or a handheld device into a
dedicated Odoo device. It opens the point of sale, kitchen display, self-ordering kiosk, or order
status screen directly, without going through the Odoo backend, and can keep users in that station.
It also lets Odoo print on the printers connected to the device: built-in, USB, or Bluetooth ESC/POS
printers. In Odoo, these printers appear as **Obox** devices.

.. important::
   Odoo Station requires Odoo 20 or later.

.. _pos/odoo-station/download:

Download the app
================

Odoo Station is not available on the Google Play Store. Install it in one of these ways:

- On a **Sunmi device**: from the Sunmi App Store.
- On any **Android device**: scan the QR code below with the device, or open the `download link
  <https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk>`_ on it.

  .. image:: odoo_station/download-qr-code.svg
     :width: 150px
     :alt: QR code to download Odoo Station.

.. _pos/odoo-station/device:

Which Android device?
=====================

Odoo Station runs on any device with **Android 10 or later**. **Android 13 or later** is
recommended, with an up-to-date **Android System WebView**.

On Sunmi, iMin, and Landi terminals, Odoo Station prints on the built-in printer and uses the
manufacturer's own features to lock the device, if required. Sunmi is recommended because it gives
Odoo Station the most control over the device, with no extra setup.

.. cards::

   .. card:: Tested devices
      :target: odoo_station/tested_devices

      Compare the tested devices and their use cases.

.. _pos/odoo-station/first-launch:

First launch
============

To start Odoo Station for the first time, from the welcome screen to a working point of sale, follow
these steps:

#. Open the Odoo Station app, then tap :guilabel:`Get started`.
#. Enter a name for the device or select one of the default suggestions, then tap :guilabel:`Next`.
   Choose a clear name to recognize the device in Odoo, for example with its location or its
   function, such as `Kitchen display`.
#. Enter the URL of the Odoo database, such as `mycompany.odoo.com`, then tap :guilabel:`Continue`.
#. Tap the station the device opens. The list shows the points of sale of the Odoo database.
#. Log in to Odoo as usual.
#. Optionally, choose an admin PIN of at least four digits. The PIN is needed to leave a station and
   to change the settings of the app.

The point of sale opens and is ready to use.

.. note::
   - Some steps can be skipped if they were set in advance, during the :ref:`device owner setup
     <pos/odoo-station/kiosk-mode/device-owner>`.
   - The app may ask for access to some features of the device, such as running in the background or
     displaying over other apps. Allow them, so that Odoo Station works correctly.
   - If a pop-up offers to use a detected printer, skip it for now. Printers can be set up later, as
     explained in :ref:`pos/odoo-station/configuration/devices`.
   - Avoid easy PINs, such as `0000` or `1234`. A :ref:`new PIN can always be set
     <pos/odoo-station/technical-reference/forgotten-pin>`.

.. tip::
   - Instead of entering the URL of the database, tap :guilabel:`Connect with Obox` to connect the
     device from Odoo, as explained in :doc:`odoo_station/connect_with_obox`.
   - To open the :ref:`admin menu <pos/odoo-station/configuration/admin>`, tap five times in one of
     the four corners of the screen, then enter the admin PIN.

.. _pos/odoo-station/uses:

Two ways to use Odoo Station
============================

- **For employees**: a point of sale, a kitchen display, or a handheld device for waiters. An
  optional :ref:`admin PIN <pos/odoo-station/first-launch>` keeps the settings, the other stations,
  and the Odoo backend out of reach.
- **For the public**: a self-ordering kiosk or an order status screen. :doc:`Lock the device
  <odoo_station/kiosk_mode>` so that customers cannot leave Odoo Station.

.. _pos/odoo-station/obox:

Is Obox needed?
===============

**Obox** is the Odoo app that lists the devices running Odoo Station and the printers connected to
them. Odoo uses it to print on these printers and to manage the devices from the backend, for
example to reload the station or retrieve the logs.

The first time a device is :ref:`added in the app <pos/odoo-station/configuration/devices>`, or a
detected device is accepted, the app is registered in Odoo as an Obox. As long as no device is
added, no Obox is set up.

.. toctree::
   :titlesonly:

   odoo_station/configuration
   odoo_station/kiosk_mode
   odoo_station/connect_with_obox
   odoo_station/tested_devices
   odoo_station/technical_reference
