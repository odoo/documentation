:show-content:

==========
Kiosk mode
==========

**Kiosk mode** locks the device in :doc:`Odoo Station <../odoo_station>`. In kiosk mode, users:

- stay on the station or in the app;
- cannot open other apps, the device settings, or the notifications;
- need the :ref:`admin PIN <pos/odoo-station/configuration/admin>` to leave the station.

Kiosk mode is recommended for any device used by customers, such as a self-ordering kiosk or an
ordering tablet. For a device used by employees, it is optional. The lock options are explained in
:ref:`pos/odoo-station/configuration/lock`.

.. _pos/odoo-station/kiosk-mode/methods:

Choose a method
===============

There are two methods to enable kiosk mode:

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * -
     - Device owner (recommended)
     - Odoo Station Lock
   * - Security
     - Full: users cannot leave the app.
     - Partial: users may briefly see parts of the device outside the app, but they are sent back to
       it.
   * - Setup
     - A :doc:`device owner setup <kiosk_mode/device_owner_setup>` with a QR code, an NFC tag, or
       ADB.
     - Steps shown in the app.

.. _pos/odoo-station/kiosk-mode/device-owner:

Device owner
------------

This is the most secure method. Odoo Station becomes the **device owner** of the Android device and
controls it fully. Use this method for devices used by customers whenever possible.

.. cards::

   .. card:: Device owner setup
      :target: kiosk_mode/device_owner_setup

      Make Odoo Station the device owner with a QR code, an NFC tag, or ADB.

.. _pos/odoo-station/kiosk-mode/odoo-station-lock:

Odoo Station Lock
-----------------

.. image:: kiosk_mode/odoo-station-lock-logo.svg
   :width: 80px
   :alt: Odoo Station Lock logo.

Use Odoo Station Lock when the device owner setup is not possible. Odoo Station Lock is less secure:
users may briefly see parts of the device outside the app, but they are sent back to Odoo Station.

To enable Odoo Station Lock, open Odoo Station and follow the steps shown in the app.

.. toctree::
   :titlesonly:

   kiosk_mode/device_owner_setup
