=============
Configuration
=============

Once :doc:`Odoo Station <../../odoo_station>` is :doc:`started <first_launch>`, its settings are
available in the admin menu.

.. _pos/odoo-station/configuration/admin:

Open the admin menu
===================

To open the admin menu, use one of the following ways:

- Tap five times in one of the four corners of the screen.
- In the point of sale, click the :icon:`fa-bars` :guilabel:`(menu)` icon, then click
  :guilabel:`Admin menu`.

If an admin PIN is set, enter it.

.. image:: configuration/admin-menu.png
   :width: 400px
   :alt: Admin menu of Odoo Station.

The admin menu contains the following options:

- :guilabel:`Signed in as`: shows the Odoo user signed in on the device. Tap it to log out.
- :guilabel:`Reload page`: reloads the station. To reload it from the main screen, swipe down from
  the top of the screen.
- :guilabel:`Open Odoo`: opens the Odoo backend, for example to change the configuration of the
  database.
- :ref:`Settings <pos/odoo-station/configuration/lock>`: sets the lock mode and the display of the
  device.
- :ref:`Connected devices <pos/odoo-station/configuration/devices>`: adds and tests printers and
  other devices.
- :ref:`System info <pos/odoo-station/configuration/system-info>`: shows information about the
  device.
- :guilabel:`Software update`: checks automatically for updates of the app.
- :ref:`Obox <pos/odoo-station/configuration/obox>`: renames the station, unpairs the device from
  the Obox app of Odoo, and allows the app to run in the background.
- :guilabel:`Show Android home screen`: leaves the app and shows the Android home screen.
- :guilabel:`Quit station`: goes back to the list of stations.

.. important::
   If the admin PIN is forgotten, see :ref:`pos/odoo-station/technical-reference/forgotten-pin`.

.. _pos/odoo-station/configuration/lock:

Settings
========

In :guilabel:`Settings`, choose the **lock mode**:

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Lock mode
     - Effect
     - Configuration needed
   * - :guilabel:`Not locked`
     - Anyone can open the admin menu and change settings.
     - None.
   * - :guilabel:`Locked to this station`
     - Admin menu requires a PIN, but users can leave the app.
     - None.
   * - :guilabel:`Locked in the app`
     - Admin menu requires a PIN, and users cannot leave the app.
     - :doc:`Kiosk mode <../kiosk_mode>`.

The :guilabel:`Settings` also set:

- the brightness of the screen;
- whether the status bar, the side buttons, and the sound are enabled.

.. image:: configuration/settings.png
   :width: 500px
   :alt: Settings of Odoo Station.

.. _pos/odoo-station/configuration/devices:

Connected devices
=================

In :guilabel:`Connected devices`, add the ePOS printers connected to the Android device. The app
detects the devices automatically. Tap a device to add it, then tap :guilabel:`Test print` to check
a printer.

.. image:: configuration/connected-devices.png
   :width: 500px
   :alt: Connected devices of Odoo Station.

The devices also appear in the **Obox** app of Odoo. However, removing a printer in Odoo Station
does not remove it from the Obox app.

When a printer is added, a pop-up offers to use it as a printer of the point of sale. Tap
:guilabel:`Use` to add the printer to the configuration of the point of sale, or :guilabel:`Ignore`
to skip it. The pop-up can appear at several moments.

.. image:: configuration/printer-pop-up.png
   :width: 500px
   :alt: Pop-up offering to use the printer in the point of sale.

A printer connected to the device can also be added from Odoo, in the :ref:`point of sale settings
<pos/epos-printers/configuration>`. In the printer form, click :guilabel:`Select a printer connected
to this device`, below the :guilabel:`Printer Type` field.

.. image:: configuration/backend-printer.png
   :width: 500px
   :alt: Option to select a printer connected to the device in the point of sale settings.

.. tip::
   If a detected device was ignored, that is, not added as a printer of the selected point of sale,
   the :guilabel:`Forget ignored devices` option appears in the admin menu. Tap it to show the setup
   pop-up again.

.. _pos/odoo-station/configuration/system-info:

System info
===========

:guilabel:`System info` shows whether Odoo Station can use the **kiosk mode** and whether it is the
**device owner**, and other information about the device.

.. image:: configuration/system-info.png
   :width: 500px
   :alt: System information in Odoo Station.

.. _pos/odoo-station/configuration/obox:

Obox
====

In :guilabel:`Obox`, it is possible to:

- change the name of the station;
- tap :guilabel:`Run in the background` to allow Odoo Station to run in the background;
- tap :guilabel:`Unpair Obox` to unpair the device from the **Obox** app of Odoo.

.. image:: configuration/obox.png
   :width: 500px
   :alt: Obox settings of Odoo Station.

.. seealso::
   - :doc:`../kiosk_mode`
   - :doc:`../technical_reference`
