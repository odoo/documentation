:show-content:

.. image:: odoo_station/odoo-station-logo.svg
   :width: 80px
   :alt: Odoo Station logo.

============
Odoo Station
============

To install Odoo Station on an Android device, scan this QR code with the device or `download the app
<https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk>`_.

.. image:: odoo_station/download-qr-code.svg
   :width: 150px
   :alt: QR code to download Odoo Station.

**Odoo Station** is an Android app that turns an Android device, such as a POS terminal, a tablet,
or a handheld device, into a dedicated Odoo device. It opens Odoo on the device and lets Odoo use
the printers connected to it.

The setup depends on two questions: which device is used, and who uses it.

.. _pos/odoo-station/sunmi-question:

Is the device a Sunmi device?
=============================

`Sunmi devices <https://www.sunmi.com/en/products>`_ are the recommended devices for Odoo Station.
With a Sunmi device, most of the setup is skipped: choose a device, then read how to use the
:doc:`Odoo Station app <odoo_station/app>`.

.. cards::

   .. card:: Recommended devices
      :target: odoo_station/recommended_devices

      Compare the Sunmi devices and their use cases.

   .. card:: Odoo Station app
      :target: odoo_station/app

      Start the app for the first time and connect it to Odoo.

.. _pos/odoo-station/users-question:

Who uses the device?
====================

For any other Android device, the setup depends on who uses the device:

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Used by
     - Examples
     - What to do
   * - Customers
     - A self-ordering kiosk, an ordering tablet on a table
     - Lock the device in :doc:`kiosk mode <odoo_station/kiosk_mode>`, so that customers cannot
       leave Odoo Station.
   * - Employees
     - A POS terminal, a kitchen display, a handheld device for waiters
     - Install the app and use it as is. :doc:`Kiosk mode <odoo_station/kiosk_mode>` is optional.

.. cards::

   .. card:: Kiosk mode
      :target: odoo_station/kiosk_mode

      Understand kiosk mode and choose between the device owner setup and Odoo Station Lock.

   .. card:: Odoo Station app
      :target: odoo_station/app

      Start the app for the first time and connect it to Odoo.

.. _pos/odoo-station/terms:

Key terms
=========

- **Station**: the Odoo screen the device opens, such as a point of sale, a self-ordering kiosk, or
  a kitchen display.
- **Kiosk mode**: locks the device in Odoo Station. Users cannot open other apps or the device
  settings. See :doc:`odoo_station/kiosk_mode`.
- **Device owner**: an Android status that gives Odoo Station full control of the device. It is
  required for the most secure kiosk mode. See :doc:`odoo_station/kiosk_mode/device_owner_setup`.
- **Admin PIN**: the code needed to leave a station or change the settings of the app.

.. toctree::
   :titlesonly:

   odoo_station/recommended_devices
   odoo_station/app
   odoo_station/kiosk_mode
   odoo_station/technical_reference
