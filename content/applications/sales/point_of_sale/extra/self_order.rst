=============
Self-ordering
=============

The self-ordering mode allows customers to browse the menu or product catalog, place an order,
and complete payment using their mobile device or a self-ordering kiosk.

.. _pos/self_order/configuration:

Configuration
=============

To enable the self-ordering mode, access the :ref:`POS settings <pos/use/settings>`, scroll
down to the :guilabel:`Mobile self-order & Kiosk` section, and, under the :guilabel:`QR menu & Kiosk
activation` setting, set the :guilabel:`Self Ordering` field to the desired mode: :guilabel:`QR
menu`, :guilabel:`QR menu + Ordering`, or :guilabel:`Kiosk`.

.. tip::
   - To disable the self-ordering mode, set the :guilabel:`Self Ordering` field to
     :guilabel:`Disable`.
   - To ensure all :ref:`additional settings <pos/self_order/additional-settings>` are correctly
     applied, click :icon:`east` :guilabel:`Preview Web interface` under the :guilabel:`Self
     Ordering` field.

.. tabs::

   .. group-tab:: QR menu

      Select :guilabel:`QR menu` or :guilabel:`QR menu + Ordering` to allow customers to
      scan a QR code with their personal device, access the menu or product catalog, place an order
      and make a payment. Click the following internal links to configure the mode:

      - Click :icon:`east` :guilabel:`Print QR Codes` to download a .pdf document with the generated
        QR codes.
      - Click :icon:`east` :guilabel:`Download QR Codes` to download a compressed file with the
        generated QR codes.
      - Click :icon:`east` :guilabel:`Free Metal / Wood Stands` to `order QR code stands from Odoo
        <https://www.odoo.com/app/point-of-sale-restaurant-qr-code>`_.

      To customize QR codes, scan the relevant one to acquire its URL, then use a generator (e.g.,
      `QR code monkey <https://www.qrcode-monkey.com>`_, `QR code generator
      <https://www.qr-code-generator.com>`_, or `JustMakeTheQRCode.com
      <https://justmaketheqrcode.com/>`_) to create a custom QR code.

      .. note::
         In :ref:`restaurants <pos/restaurant/floors>`, printing or downloading QR codes generates
         as many QR codes as the number of available tables. In **shops**, only one generic QR
         code is generated.

   .. group-tab:: Kiosk

      Select :guilabel:`Kiosk` to let customers browse the menu or product catalog, place orders,
      and pay directly at a self-ordering kiosk.

      .. seealso::
         `Setting up a kiosk (video tutorial) <https://www.youtube.com/watch?v=qwQ695rO-eA>`_

.. _pos/self_order/additional-settings:

Additional settings
-------------------

Additional settings can be configured once the :ref:`Self Ordering field is set up
<pos/self_order/configuration>`:

.. tabs::

   .. tab:: Home buttons

      To set up the buttons displayed on the kiosk or mobile device interfaces when customers are
      self-ordering, click :icon:`east` :guilabel:`Home buttons`, then follow these steps:

      #. Click :guilabel:`New` to add a new button.
      #. Type a name in the :guilabel:`Label` column.
      #. In the :guilabel:`URL` column, enter the destination for the button using one of the
         following formats:

         - Type the URL preceded by `https://` to redirect customers to a specific website.
         - Type `/products` to create a button that redirects customers to the product catalog.
      #. Select the :guilabel:`Points of Sale` where this button should appear on the self-ordering
         interface.
      #. Select a predefined :guilabel:`Style` from the dropdown menu.

      .. note::
         - Leaving the :guilabel:`Points of Sale` column empty shares the button with all points
           of sale.
         - The :guilabel:`Preview` column automatically updates to show the button's appearance for
           the selected :guilabel:`Style`.

   .. tab:: Service location and payment options

      In the :guilabel:`Service at` field, specify where the service takes place by selecting
      :guilabel:`Table` or :guilabel:`Pickup zone`. Then, in the :guilabel:`Pay after` field, define
      when customers pay. Depending on the self-ordering type, service location, and POS type,
      customers can pay after their :guilabel:`Meal` or after :guilabel:`Each order` and choose from
      different payment options.

      .. note::
         Service zones can also be defined for :doc:`presets <presets>` used for self-ordering.

      .. tabs::

         .. group-tab:: QR menu

            - **Restaurants**: Customers can be served at their :guilabel:`Table` or at the
              :guilabel:`Pickup zone`.

              - For :guilabel:`Table` service, they can pay after their :guilabel:`Meal` or after
                :guilabel:`Each order`.
              - For :guilabel:`Pickup zone` service, they can only pay after :guilabel:`Each order`.

            - **Shops**: Customers can only be served at the :guilabel:`Pickup zone` and pay after
              :guilabel:`Each order`.
            - Customers can pay :doc:`online </applications/finance/payment_providers>` or using any
              configured :doc:`payment method <../payment_methods>`. If the :guilabel:`Online
              Payment` field is left empty, customers pay at the cashier.

         .. group-tab:: Kiosk

            - Customers can be served at their :guilabel:`Table` or at the :guilabel:`Pickup zone`,
              but they must pay after :guilabel:`Each order`.
            - Payment via a terminal is only possible with :doc:`Adyen
              <../payment_methods/terminals/adyen>`, :doc:`Stripe
              <../payment_methods/terminals/stripe>`, or :doc:`Viva.com
              <../payment_methods/terminals/viva_com>` terminals.
            - To pay :doc:`online </applications/finance/payment_providers>`, customers must scan
              the displayed QR code.
            - For :guilabel:`cash` payments, a notification prompts customers to pay at the
              counter.
      .. note::
         Regardless of the self-ordering configuration, only one :guilabel:`Online Payment` method
         can be added.

      .. tip::
         Click :icon:`east` :guilabel:`Payment Methods` to :doc:`create or edit payment
         methods <../payment_methods>`.

      .. seealso::
         - :doc:`/applications/finance/payment_providers`
         - :doc:`../payment_methods`

   .. tab:: Launch on IoT Box

      This option allows for using an :doc:`IoT Box </applications/general/iot/iot_box>` connected
      to a touchscreen as a self-ordering kiosk.

      #. :doc:`Connect an IoT Box </applications/general/iot/connect>` to your Odoo database.
      #. Ensure a touchscreen :doc:`display </applications/general/iot/devices/screen>` is
         connected.
      #. Select the IoT Box from the :guilabel:`Launch on` field.

      .. note::
         Once connected to the IoT box, the touchscreen display appears as two separate
         devices in the IoT box's list of devices: a display and a keyboard input device.

   .. tab:: Language

      Enable multiple languages for the self-ordering interface. The suggested languages are those
      already installed in Odoo. When several languages are installed, select a :guilabel:`Default`
      language and, if desired, additional :guilabel:`Available` languages. To add more languages,
      follow these steps:

      #. Click :icon:`east` :guilabel:`Add Languages`.
      #. Add as many languages as needed to the :guilabel:`Languages` field.
      #. Click :guilabel:`Add`.
      #. Add those languages to the :guilabel:`Available` field.

      .. seealso::
         :doc:`/applications/general/users/language`

   .. tab:: Splash screens

      Splash screens are introductory screens displayed when the self-ordering interface or kiosk is
      launched. They typically contain branding, welcome messages, or usage instructions.

      - To add a splash screen image, click :icon:`attach_file` :guilabel:`Add Media`, select and
        open an image.
      - To remove a splash screen image, hover over the image and click :icon:`close`
        (:guilabel:`Delete`).

      .. note::
         You can add multiple splash screen images at once.

   .. tab:: Background

      Add a custom image to the self-ordering interface to match your business's style. To do so, go
      to the :guilabel:`Background` section and click :icon:`attach_file` :guilabel:`Set background
      image`.

      If necessary, click the default :guilabel:`Color` to change it and define a color scheme for
      buttons and backgrounds.

.. tip::
   Use :doc:`presets <presets>` in self-ordering mode to define :doc:`fiscal positions
   </applications/finance/accounting/taxes/fiscal_positions>` to :ref:`adjust the tax rate
   <pos/pricing/taxes>` based on whether customers dine in or take their order to go.

.. _pos/self_order/use:

Using the self-ordering mode
============================

Once the self-ordering mode configuration is completed, make it accessible to customers by either
displaying printed QR codes or installing a self-service kiosk.

.. important::
   :ref:`The POS register must be open <pos/use/open-register>` for customers to place an order.

.. tabs::

   .. group-tab:: QR menu

      On the POS user's end, access the self-ordering interface by

      - Scanning a downloaded or printed QR code; or
      - Clicking the :guilabel:`Mobile Menu` button on the POS card.

      On the customers' end,

      #. Access the self-ordering interface by scanning a downloaded or printed QR code.
      #. Click the :ref:`Home button <pos/self_order/additional-settings>` to reach the menu or
         catalog.
      #. Select the items, then click :guilabel:`Order` to place an order.
      #. Follow the instructions on-screen to assign a table and pay for the order.

      .. tip::
         On the :guilabel:`Your Order` page, customers can click the :icon:`add` icon next to
         :guilabel:`Add an order note` to enter additional information or special requests, such as
         `Burger without onions, please`, and click :guilabel:`Apply`. These notes are then
         displayed on the :doc:`preparation display <preparation>`.

   .. group-tab:: Kiosk

      On the POS user's end, click the :guilabel:`Start Kiosk` button on the POS card.

      On the customers' end,

      #. Click the :ref:`home button <pos/self_order/additional-settings>` from a self-ordering
         kiosk to open the menu or product catalog.
      #. Select the items, then click :guilabel:`Order` to place an order.
      #. Follow the instructions on-screen to assign a table, if relevant, and pay for the order.

      .. note::
         - If an IoT Box is configured as a kiosk, the self-ordering interface opens directly on
           the connected touchscreen. Otherwise, it opens in a new browser tab on the device used
           to access it.
         - Once the register is open, :guilabel:`Start Kiosk` switches to :guilabel:`Open Kiosk` on
           the POS card.
         - Click :guilabel:`Open Kiosk` on the POS card to reopen the self-ordering interface in a
           new tab or to refresh the kiosk's IoT Box touchscreen display if it is already running.
         - Configure :doc:`presets <presets>` to streamline the ordering process.

.. note::
   Once an order is placed, it is automatically sent to :doc:`the preparation screen <preparation>`
   and added to the list of POS orders.

.. _pos/self_order/product-information-display:

Product information display in self-ordering mode
-------------------------------------------------

To view product information in the self-ordering menu or product catalog, customers can click the
:icon:`info` (:guilabel:`info`) icon next to the product name.

The :ref:`product description <pos/products/configuration>` is displayed, as well as the
:ref:`product tag and tag description <pos/products/tags>`, if relevant.

.. image:: self_order/product_information_display.png
   :alt: Pizza Margherita information in the self-ordering menu.
   :scale: 80%
