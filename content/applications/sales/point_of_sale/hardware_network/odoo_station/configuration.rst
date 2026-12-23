=============
Configuration
=============

.. _pos/odoo-station/configuration/admin:

Once :doc:`Odoo Station <../odoo_station>` is :ref:`started <pos/odoo-station/first-launch>`, its
settings are available in the admin menu. To open the admin menu, use one of the following ways:

- Tap five times in one of the four corners of the screen.
- In the point of sale, click the :icon:`fa-bars` :guilabel:`(menu)` icon, then click
  :guilabel:`Admin menu`.

If an admin PIN is set, enter it. The admin menu contains the following options:

- :guilabel:`Signed in as`: shows the Odoo user signed in on the device. Tap it to log out.
- :guilabel:`Reload page`: reloads the station. To reload it from the main screen, swipe down from
  the top of the screen.
- :guilabel:`Open Odoo`: opens the Odoo backend, for example to change the configuration of the
  database.
- :ref:`Settings <pos/odoo-station/configuration/lock>`: sets the lock mode and the display of the
  device.
- :ref:`Connected devices <pos/odoo-station/configuration/devices>`: adds and tests printers and
  other devices.
- :guilabel:`System info`: shows whether Odoo Station can use kiosk mode and whether it is the
  **device owner**, and other information about the device.
- :guilabel:`Software update`: checks automatically for updates of the app.
- :ref:`Obox <pos/odoo-station/configuration/obox>`: renames the station, unpairs the device from
  the Obox app of Odoo, and allows the app to run in the background.
- :guilabel:`Show Android home screen`: leaves the app and shows the Android home screen.
- :guilabel:`Quit station`: goes back to the list of stations.

.. important::
   If the admin PIN is forgotten, it can always be :ref:`reset
   <pos/odoo-station/technical-reference/forgotten-pin>`.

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
     - :doc:`Kiosk mode <kiosk_mode>`.

The :guilabel:`Settings` also set:

- the brightness of the screen;
- whether the status bar, the side buttons, and the sound are enabled.

.. _pos/odoo-station/configuration/devices:

Connected devices
=================

In :guilabel:`Connected devices`, tap :guilabel:`Add a device` to add the printers connected to the
Android device. The app then automatically detects the devices. Tap a device to add it, then tap
:guilabel:`Test print` to check a printer.

When a printer is added, a pop-up offers to use it as a printer for the point of sale. Tap
:guilabel:`Use` to add the printer to the configuration of the point of sale, or :guilabel:`Ignore`
to skip it. The pop-up can appear at several moments.

.. image:: configuration/printer-pop-up.png
   :width: 500px
   :alt: Pop-up offering to use the printer in the point of sale.

To add a printer connected to the device from Odoo, go to :menuselection:`Point of Sale -->
Configuration --> Printers`. In the printer form, click :guilabel:`Select a printer connected to
this device`, below the :guilabel:`Printer Type` field.

.. note::
   The devices also appear in the :ref:`Obox <pos/odoo-station/obox>` app. However, removing a
   printer in Odoo Station does not remove it from the Obox app.

.. tip::
   If a detected device was ignored, that is, not added as a printer of the selected point of sale,
   the :guilabel:`Forget ignored devices` option appears in the admin menu. Tap it to show the setup
   pop-up again.

.. _pos/odoo-station/configuration/obox:

Obox
====

:ref:`Obox <pos/odoo-station/obox>` links Odoo Station to the **Obox** app of Odoo. Once the device
is connected, as explained in :ref:`pos/odoo-station/connect-obox`, Odoo can use the printers
connected to it and manage the device from the backend.

In the :guilabel:`Obox` option of the admin menu, it is possible to:

- change the name of the station;
- tap :guilabel:`Run in the background` to allow Odoo Station to run in the background;
- tap :guilabel:`Unpair Obox` to unpair the device from the **Obox** app of Odoo.

.. image:: configuration/obox.png
   :width: 500px
   :alt: Obox settings of Odoo Station.

.. seealso::
   - :doc:`kiosk_mode`
   - :doc:`technical_reference`
