===================
Technical reference
===================

.. _pos/odoo-station/technical-reference/settings:

Settings
========

The QR code, the NFC tag, the `adb` command, and an MDM use the same keys. `exit_station` and
`reset` are actions, so they only work with `adb`.

.. list-table::
   :header-rows: 1
   :widths: 18 14 48 20

   * - Key
     - Type
     - Effect
     - Where
   * - `database_url`
     - Text
     - The Odoo database to connect to, such as `mycompany.odoo.com`.
     - QR code, NFC tag, `adb`, MDM
   * - `pin`
     - Text
     - The admin PIN: digits only, at least four of them. Users cannot leave a station without it.
     - QR code, NFC tag, `adb`, MDM
   * - `stay_in_app`
     - `true` or `false`
     - Users cannot leave the app either.
     - QR code, NFC tag, `adb`, MDM
   * - `exit_station`
     - `true` or `false`
     - Leaves the current station. A PIN and a lock set with these keys are kept.
     - `adb`
   * - `reset`
     - `true` or `false`
     - Forgets the station, the PIN, the settings, the web data, and the database, unpairs the
       device from Odoo, then applies the other keys.
     - `adb`

With the QR code, the NFC tag, and `adb`, a key that is not set keeps its current value. With an
MDM, removing `pin` or `stay_in_app` from the configuration removes the lock.

.. _pos/odoo-station/technical-reference/change-settings:

Change the settings later
=========================

Send the keys with `adb`. Text keys use `--es`, and `true` or `false` keys use `--ez`:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --es database_url 'mycompany.odoo.com' --es pin '1234' --ez stay_in_app true"

To leave the current station, run:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --ez exit_station true"

To forget everything, run:

.. code-block:: console

   adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --ez reset true"

.. _pos/odoo-station/technical-reference/forgotten-pin:

Forgotten admin PIN
===================

To set a new admin PIN, use one of the following options:

- From Odoo, when the device is paired: open the kiosk on the device again from Odoo, with a new
  PIN.
- From an MDM: send a new `pin`.
- From a computer, when debugging is still enabled: send a new PIN with `adb`:

  .. code-block:: console

     adb shell "am start -n com.odoo.mobile.station/com.odoo.station.app.provisioning.AdbCommandActivity --es pin '1234'"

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

.. _pos/odoo-station/technical-reference/mdm:

MDM
===

Odoo Station declares these keys as managed configuration: `database_url`, `pin`, and `stay_in_app`.

Any Android Enterprise MDM lists these keys in the settings of the app and applies them remotely.
The effect of each key is described in :ref:`pos/odoo-station/technical-reference/settings`. An
unchanged configuration is not applied twice.

To start a fleet of devices again, clear the data of Odoo Station from the MDM. The app applies the
MDM configuration again at its next start.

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
