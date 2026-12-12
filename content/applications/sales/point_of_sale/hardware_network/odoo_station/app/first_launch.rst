============
First launch
============

This page explains how to start :doc:`Odoo Station <../../odoo_station>` for the first time, from
the welcome screen to a working point of sale.

.. note::
   Some steps can be skipped if they were set in advance, during the :doc:`device owner setup
   <../kiosk_mode/device_owner_setup>`.

.. _pos/odoo-station/first-launch/welcome:

Get started
===========

Open the Odoo Station app, then tap :guilabel:`Get started`.

.. image:: first_launch/welcome.png
   :width: 500px
   :alt: Welcome screen of Odoo Station.

.. _pos/odoo-station/first-launch/name:

Name the device
===============

Enter a name for the device, then tap :guilabel:`Next`. Choose a clear name to recognize the device
easily in Odoo, for example with its location or its function:

- `Kiosk 1`
- `Kitchen display`
- `Register Front Desk`

.. image:: first_launch/device-name.png
   :width: 500px
   :alt: Device name field in Odoo Station.

.. _pos/odoo-station/first-launch/permissions:

Allow the permissions
=====================

The app may ask for access to some features of the device, such as running in the background or
displaying over other apps. Allow them, so that Odoo Station works correctly.

.. image:: first_launch/permissions.png
   :width: 500px
   :alt: Permission request of Odoo Station.

.. _pos/odoo-station/first-launch/database:

Connect to the database
=======================

Enter the URL of the Odoo database, such as `mycompany.odoo.com`, then tap :guilabel:`Continue`.

.. image:: first_launch/database.png
   :width: 500px
   :alt: Database connection screen of Odoo Station.

Alternatively, connect the device with Obox:

.. spoiler:: Connect with Obox

   #. Tap :guilabel:`Connect with Obox`. The device shows its serial number.

      .. image:: first_launch/obox-serial.png
         :width: 500px
         :alt: Serial number of the device in Odoo Station.

   #. On another device, such as a computer, open the **Obox** app in Odoo, then click
      :guilabel:`Connect`.

      .. image:: first_launch/obox-connect.png
         :width: 500px
         :alt: Connect in the Obox app of Odoo.

      The device is usually detected automatically, for example when the browser can access the
      local network. Otherwise, enter the IP address and the serial number of the device manually.

   #. The device appears in the Obox app, with the name chosen in the :ref:`first step
      <pos/odoo-station/first-launch/name>`. The devices that the station can access are also
      listed. They are set up later, as explained in :ref:`pos/odoo-station/configuration/devices`.

      .. image:: first_launch/obox-device.png
         :width: 500px
         :alt: Connected device in the Obox app of Odoo.

Once the device is connected, the Obox app offers more options: reload the page, lock the screen
(for a kiosk), update the app, view general information, take a screenshot, and retrieve the logs.

.. image:: first_launch/obox-kiosk.png
   :width: 500px
   :alt: Options for kiosks in the Obox app of Odoo.

.. _pos/odoo-station/first-launch/devices:

Set up the devices
==================

The app then offers to connect printers, scanners, and other devices. Tap :guilabel:`Skip` for now:
devices can be added later, as explained in :ref:`pos/odoo-station/configuration/devices`.

.. _pos/odoo-station/first-launch/station:

Select a station
================

Tap the station the device opens. The list shows the points of sale of the Odoo database.

.. image:: first_launch/stations.png
   :width: 500px
   :alt: List of stations in Odoo Station.

.. _pos/odoo-station/first-launch/sign-in:

Log in to the database
======================

Log in to Odoo as usual.

.. image:: first_launch/login.png
   :width: 500px
   :alt: Odoo login page in Odoo Station.

If a pop-up offers to use a detected printer, skip it for now. Printers can be set up later, as
explained in :ref:`pos/odoo-station/configuration/devices`.

.. _pos/odoo-station/first-launch/pin:

Choose the admin PIN
====================

Choose the admin PIN. It must have at least four digits. The PIN is needed to leave a station and to
change the settings of the app.

.. image:: first_launch/pin.png
   :width: 500px
   :alt: Admin PIN screen of Odoo Station.

.. important::
   - Avoid easy codes, such as `0000` or `1234`.
   - If the PIN is forgotten, see :ref:`pos/odoo-station/technical-reference/forgotten-pin`.

The point of sale opens and is ready to use.

.. tip::
   To open the :ref:`admin menu <pos/odoo-station/configuration/admin>`, tap five times in one of
   the four corners of the screen, then enter the admin PIN.

.. seealso::
   - :doc:`configuration`
   - :doc:`../technical_reference`
