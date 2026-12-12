===================
Technical reference
===================

.. _pos/odoo-station/technical-reference/settings:

Settings
========

The QR code, the NFC tag, the `adb` command, and an MDM all use the same keys:

.. list-table::
   :header-rows: 1
   :widths: 25 20 55

   * - Key
     - Type
     - Effect
   * - `database_url`
     - Text
     - The Odoo database to connect to, such as `mycompany.odoo.com`.
   * - `kiosk_url`
     - Text
     - Opens this page as a kiosk, without signing in. Without `database_url`, the database is the
       server of this address. Set `pin` with it; otherwise, the person in front of the device
       chooses the PIN when the app opens for the first time.
   * - `pin`
     - Text
     - The admin PIN, with digits only and at least four of them. Users cannot leave a station
       without it. On a staff station, the admin menu still chooses between locking to the station
       or in the app.
   * - `stay_in_app`
     - `true` or `false`
     - Users cannot leave the app either.
   * - `always_on`
     - `true` or `false`
     - Keeps Obox running in the background. Obox is the part of the app that lets Odoo use the
       printers and devices connected to the Android device.
   * - `exit_station`
     - `true` or `false`
     - Leaves the current station. A PIN and a lock set with these keys are kept.
   * - `reset`
     - `true` or `false`
     - Forgets the station, the PIN, the settings, the web data, and the database, unpairs the
       device from Odoo, then applies the other keys.

A key that is not set keeps its current value.

.. _pos/odoo-station/technical-reference/change-settings:

Change the settings later
=========================

Send the keys with `adb`. Text keys use `--es`, and `true` or `false` keys use `--ez`:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.provisioning.AdbCommandActivity --es database_url 'mycompany.odoo.com' --es kiosk_url 'https://mycompany.odoo.com/pos-self/1' --es pin '1234' --ez stay_in_app true"

To leave the current station, run:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.provisioning.AdbCommandActivity --ez exit_station true"

To forget everything, run:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.provisioning.AdbCommandActivity --ez reset true"

.. _pos/odoo-station/technical-reference/forgotten-pin:

Forgotten admin PIN
===================

To set a new admin PIN, use one of the following options:

- From Odoo, when the device is paired: set a new PIN in the configuration Odoo sends to the device.
- From an MDM: send a new `pin`.
- From a computer, when debugging is still enabled: send a new PIN with `adb`:

  .. code-block:: console

     adb shell "am start -n com.odoo.mobile.station/com.odoo.station.provisioning.AdbCommandActivity --es pin '1234'"

- As a last resort: :ref:`factory reset the device
  <pos/odoo-station/technical-reference/factory-reset>`. Everything on it is erased.

.. _pos/odoo-station/technical-reference/factory-reset:

Factory reset a locked device
=============================

When the settings cannot be opened, reset the device with its buttons:

#. Turn the device off.
#. Hold the power and volume buttons until a menu appears. The buttons to hold depend on the brand.
#. With the volume buttons, choose :guilabel:`Wipe data/factory reset`. Confirm with the power
   button.

.. seealso::
   - The support site of the manufacturer for the exact buttons
   - `Android help: Reset your Android device to factory settings
     <https://support.google.com/android/answer/6088915>`_

.. _pos/odoo-station/technical-reference/stop:

Stop managing the device
========================

Android does not allow removing a device owner from the settings. To stop Odoo Station from managing
the device, factory reset it.

.. _pos/odoo-station/technical-reference/mdm:

MDM
===

Odoo Station declares the following keys as managed configuration: `database_url`, `kiosk_url`,
`pin`, `stay_in_app`, `always_on`, `exit_station`, and `reset`.

Any Android Enterprise MDM lists these keys in the settings of the app and applies them remotely.
The effect of each key is described in :ref:`pos/odoo-station/technical-reference/settings`.

.. _pos/odoo-station/technical-reference/technical:

Technical details
=================

.. list-table::
   :stub-columns: 1

   * - Package
     - `com.odoo.mobile.station`
   * - Device admin
     - `com.odoo.mobile.station/com.odoo.station.app.DeviceAdminReceiver`
   * - App download
     - `https://download.odoocdn.com/mobile/android/odoo-station-latest-release.apk`
   * - NFC record type
     - `application/com.android.managedprovisioning`
