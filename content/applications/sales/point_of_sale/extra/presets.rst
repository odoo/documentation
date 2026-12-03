=======
Presets
=======

Presets are preconfigured settings used to quickly apply predefined configurations to POS orders,
such as the fiscal position, pricelist, opening hours, order capacity limit, etc. They are
particularly useful for businesses that need different configurations depending on the type of sale.

.. example::
   - Restaurants can use presets to adjust pricelists and capacities based on the order type, such
     as :guilabel:`Dine In`, :guilabel:`Takeout`, or :guilabel:`Delivery`.

   - Flower shops can use presets to apply different taxes when selling flowers and plants (taxed as
     goods) versus creating arrangements for funerals or weddings (taxed as services). Presets can
     also help streamline returns and apply different pricelists (with discounts) for loyal
     customers and/or members.

.. seealso::
   `Odoo Presets Tutorial <https://www.odoo.com/slides/slide/manage-presets-12827>`_

Configuration
=============

.. _pos/presets/create-presets:

Create presets
--------------

.. note::
   If a :doc:`restaurant POS <../../point_of_sale/restaurant>` exists in the database, preconfigured
   presets are automatically available.

To create a preset, go to :menuselection:`Point of Sale --> Configuration --> Presets`, click
:guilabel:`New`, then configure the preset as follows:

- Enter a preset :guilabel:`Label`.
- Optionally, hover over the camera image and click the :icon:`edit` (:guilabel:`Edit`) button to
  add an image displayed in :ref:`self-ordering mode <extra/presets/apply-presets>`.
- :guilabel:`Pricelist`: Select or :doc:`configure a pricelist
  <../../sales/products_prices/prices/pricing>`.
- :guilabel:`Fiscal Position`: Select or :doc:`configure a fiscal position
  </applications/finance/accounting/taxes/fiscal_positions>`. Fiscal positions are especially
  important in environments where customers must pay different tax rates depending on the type of
  order.
- :guilabel:`Manage orders by time`: Enable this option to define time slots for scheduling orders.
  Then,

  - choose a working time in the :guilabel:`Schedule based on` field;
  - define the :guilabel:`Preparation capacity` to indicate how many orders can be handled in a
    given time frame;
  - configure the working hours in the :guilabel:`Schedule` tab.

- :guilabel:`Identification`: Specify whether order identification details (such as a
  :guilabel:`Name` or an :guilabel:`Address`) are required.
- :guilabel:`Return mode`: Select this mode only to process returns. All items added to the cart
  are entered as negative quantities.
- :guilabel:`Color`: Define the preset button's color in the :ref:`register
  <pos/use/open-register>`.

.. _pos/presets/self-ordering-tab:

Self Ordering tab
~~~~~~~~~~~~~~~~~

To display a preset in :doc:`self-ordering mode <self_order>`, go to the :guilabel:`Self Ordering`
tab, click the :icon:`toggle_off` :guilabel:`(toggle-off)` icon to enable :guilabel:`Available in
self`, then customize the fields as follows:

- :guilabel:`Service at`: Choose between :guilabel:`Pickup zone`, :guilabel:`Table`, or
  :guilabel:`Delivery`.

  To add an automatic delivery fee to self-orders, set the field to :guilabel:`Delivery`, then
  customize the displayed delivery fields as follows:

  - :guilabel:`Sender address`: Enter the address deliveries are sent from. By default, the
    company's address is used.
  - :guilabel:`Fixed Price`: Enter the cost of delivery.
  - :guilabel:`Free if order amount is above`: Enter the minimum order amount for free delivery.
  - :guilabel:`Max radius`: Enter the delivery distance limit and select the unit of length next to
    the value, either kilometers (:guilabel:`km`) or miles (:guilabel:`mi`). The delivery distance
    is calculated as the straight-line distance from the :guilabel:`Sender address`, and the radius
    is checked only if the :ref:`Google Places API is connected to Odoo
    <address_autocomplete/odoo-configuration>`.

    .. note::
       If the :guilabel:`Max radius` is set to `0`, then delivery is allowed to any address.

  - :guilabel:`Delivery Product`: Select a product to determine the delivery fee's :ref:`income
    account and taxes <accounting/get_started/products>`. The delivery fee is added to orders only
    if a product is selected.

  .. important::
     Set :guilabel:`Identification` to :guilabel:`Address` to ensure the customer adds a delivery
     address at checkout.

- :guilabel:`Email Confirmation`: Select an :doc:`email template
  </applications/general/companies/email_template>`.

.. _pos/presets/options-tab:

Options tab
~~~~~~~~~~~

To add a service fee to orders or ask for the number of guests, go to the :guilabel:`Options` tab,
then configure the following fields:

- Click the :icon:`toggle_off` :guilabel:`(toggle-off)` icon to enable :guilabel:`Service Fee` and
  add an automatic service fee to orders. Then customize the fields as follows:

  - :guilabel:`Service Fee Product`: Select a product to :ref:`determine the income account and
    taxes <accounting/get_started/products>` for the service fee.
  - Service fee :guilabel:`Type`: Choose either :guilabel:`Fixed Price` or :guilabel:`Percent` of
    the order total. If set to :guilabel:`Percent`, specify whether the fee is :guilabel:`Based on`
    the order total before or after discounts are applied.

    .. note::
       Discounts are applied through :ref:`discount and loyalty programs <pos/pricing/loyalty>`,
       :ref:`global and line discounts <pos/pricing/discounts>`, and :ref:`pricelists
       <pos/pricing/pricelists>`.

- Enable the :guilabel:`Guest` option to prompt users to enter the number of guests when
  :ref:`taking an order <pos/restaurant/orders>`.

Assign presets
--------------

To assign presets to a POS, follow these steps:

#. Go to the :ref:`POS settings <pos/use/settings>` and select the relevant :guilabel:`Point of
   Sale`.
#. In the :guilabel:`Point of Sale` section, enable :guilabel:`Take out / Delivery / Members`.
#. In the :guilabel:`Available` field:

    - If presets are available, select the relevant presets or click :guilabel:`Search more...`,
      then :guilabel:`Create New` :ref:`to create and configure <pos/presets/create-presets>` a new
      preset.
    - If no presets are available, click :guilabel:`Create ...`, then :ref:`configure
      <pos/presets/create-presets>` the preset.

#. In the :guilabel:`Default` field, select a default preset.
#. Click :guilabel:`Save`.

After the presets have been assigned, click :icon:`east` :guilabel:`Configure Presets` under the
same setting to :ref:`configure <pos/presets/create-presets>` the desired presets.

.. tip::
   - Alternatively, to configure and edit presets, go to :menuselection:`Point of Sale -->
     Configuration --> Presets`.
   - Presets are automatically enabled when creating a new restaurant point of sale :ref:`through
     the onboarding screen <pos/use/create-pos>` and selecting the :guilabel:`Restaurant` card.

.. _extra/presets/apply-presets:

Apply presets to POS orders
===========================

Presets are available in both the :ref:`POS register <pos/use/open-register>` and the
:doc:`self-ordering mode <self_order>` (provided the :guilabel:`Available in self` feature is
:ref:`enabled <pos/presets/self-ordering-tab>`). The workflow varies based on the :ref:`preset
configuration <pos/presets/create-presets>`.

.. tabs::

   .. tab:: POS register

      In the :ref:`POS register <pos/use/open-register>`, when a new order is created, the default
      preset is selected automatically. In a :doc:`restaurant <../restaurant>`, when an order that
      is not assigned to a table is created, the :guilabel:`Select preset` pop-up appears, prompting
      the user to select a preset.

      To change the preset, click the preset button:

      - If only two presets are available, the other available preset is selected.
      - If more than two presets are available, the :guilabel:`Select preset` pop-up appears.

      .. image:: presets/presets-button.png
         :alt: Default presets "Dine In" button.

      .. image:: presets/register-select-preset.png
         :alt: Select a preset in the POS register.
         :scale: 70%

      The features :ref:`configured for presets <pos/presets/create-presets>` trigger specific
      actions in the POS register:

      - If :guilabel:`Identification` is required for the selected preset, you must enter specific
        information (depending on the selected option) before proceeding to checkout:

        - :guilabel:`Name`: When creating a new order, after selecting the preset, select or enter
          an order name (only for :doc:`restaurant points of sale <../restaurant>`).

          .. tip::
             To modify the order name, click the :icon:`more_vert` (:guilabel:`vertical ellipsis`)
             icon and select :icon:`edit_square` :guilabel:`Set Order Name`.

        - :guilabel:`Address`: Ensure the selected or newly created customer has an address
          assigned. Click the customer's name :ref:`in the pad <pos/use/customers>` to select a
          different customer or :ref:`edit <pos/use/customers>` the :ref:`customer's details
          <contacts/contact-form>` if needed.

          .. tip::
             Use the :icon:`search` :guilabel:`Search Customers...` bar to find a customer.


      - If the :guilabel:`Manage orders by time` option is enabled for the selected preset, select a
        date and time. Time slots that reach :guilabel:`Preparation capacity` appear in red. Click
        the selected time in the POS interface header to modify the time slot.

      - If the :guilabel:`Guest` feature is enabled for the selected preset, a pop-up appears
        prompting you to enter the number of guests, and the amount per guest is displayed (the
        total amount divided by the number of guests).

        .. image:: presets/guest-count.png
           :alt: Enter the number of guests in the POS register.
           :scale: 70%
      - If the :guilabel:`Service Fee` option is enabled for the selected preset, a service fee is
        automatically added to the order:

        - If the fee :guilabel:`Type` is :guilabel:`Percent`, the service fee order line cannot be
          changed.
        - If the fee :guilabel:`Type` is :guilabel:`Fixed Price`, the :ref:`quantity and price
          <pos/use/sell>` of the service fee order line can be modified, for example, to increase
          the fee if there are several guests.

   .. tab:: Self ordering

      In :ref:`self-ordering mode <pos/self_order/use>`, if several presets are available, the
      customer must select one at the start of the order. The presets are displayed with their
      images. If only one preset is available, the preset is selected automatically.

      .. image:: presets/kiosk-presets.png
         :alt: Presets in the self-ordering kiosk.
         :scale: 60%

      The features :ref:`configured for presets <pos/presets/create-presets>` trigger specific
      actions in self-ordering mode:

      - If the :guilabel:`Manage orders by time` option is enabled, customers must select a date and
        time in the :guilabel:`Select an hour` pop-up. Time slots that reach :guilabel:`Preparation
        capacity` are not selectable.
      - Customers may need to enter specific information in the :guilabel:`We need more info`
        pop-up:

        - If :guilabel:`Identification` is required:

          - :guilabel:`Name`: Customers must enter their :guilabel:`Name` and :guilabel:`Phone`
            number.
          - :guilabel:`Address`: Customers must enter their :guilabel:`Name`, :guilabel:`Phone`
            number, and address details.

        - If the :guilabel:`Email confirmation` field is set: Customers must enter their
          :guilabel:`Email` to proceed.

      - If the :guilabel:`Service at` field in the :ref:`Self Ordering tab
        <pos/presets/self-ordering-tab>` is set to:

        - :guilabel:`Table`: In kiosk mode, customers must enter a tracker number at checkout.
        - :guilabel:`Delivery`: A delivery fee is added automatically to orders that do not qualify
          for free delivery, and customers cannot modify it. If :guilabel:`Identification` is set to
          :guilabel:`Address`, customers must enter their delivery address at checkout, and if the
          :ref:`Google Places API is connected to Odoo <address_autocomplete/odoo-configuration>`, a
          list of addresses appears for the customer to choose from. Only addresses within the
          :guilabel:`Max radius` are accepted; otherwise, customers are prompted to choose a
          different preset.

      - If the :guilabel:`Service Fee` option is enabled, a service fee is automatically added to
        the order, and customers cannot modify it.

.. seealso::
  - :doc:`preparation`
  - :doc:`UrbanPiper order management for food delivery <../restaurant/food_delivery/urban_piper>`
