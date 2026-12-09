=================
Connect with Obox
=================

Connect :doc:`Odoo Station <../odoo_station>` to Odoo from the **Obox** app, instead of entering the
URL of the database.

#. On the database screen of the :ref:`first launch <pos/odoo-station/first-launch>`, tap
   :guilabel:`Connect with Obox`. The device shows its serial number.

   .. image:: connect_with_obox/obox-serial.png
      :width: 500px
      :alt: Serial number of the device in Odoo Station.

#. On another device, such as a computer, open the **Obox** app in Odoo, then click
   :guilabel:`Connect`.

   .. image:: connect_with_obox/obox-connect.png
      :width: 500px
      :alt: Connect in the Obox app of Odoo.

   The device is usually detected automatically, for example when the browser can access the local
   network. Otherwise, enter the IP address and the serial number of the device manually.

#. The app may ask for access to some features of the device, such as running in the background or
   displaying over other apps. Allow them, so that Odoo Station works correctly.

   .. image:: connect_with_obox/permissions.png
      :width: 500px
      :alt: Permission request of Odoo Station.

#. The device appears in the Obox app, with the name chosen during the :ref:`first launch
   <pos/odoo-station/first-launch>`. The devices that the station can access are also listed. They
   are set up later, as explained in :ref:`pos/odoo-station/configuration/devices`.

   .. image:: connect_with_obox/obox-device.png
      :width: 500px
      :alt: Connected device in the Obox app of Odoo.

#. Once the device is connected, the Obox app offers more options: reload the page, lock the screen
   (for a kiosk), update the app, view general information, take a screenshot, and retrieve the
   logs.

   .. image:: connect_with_obox/obox-kiosk.png
      :width: 500px
      :alt: Options for kiosks in the Obox app of Odoo.
