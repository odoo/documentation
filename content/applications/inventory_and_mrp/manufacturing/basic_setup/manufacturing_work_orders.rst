====================================
Manufacturing orders and work orders
====================================

.. |MO| replace:: :abbr:`MO (manufacturing order)`
.. |MOs| replace:: :abbr:`MOs (manufacturing orders)`
.. |BoM| replace:: :abbr:`BoM (bill of materials)`

Odoo **Manufacturing** allows users to manufacture products using manufacturing orders (MOs) and
work orders.

At its most basic level, manufacturing can be performed in one step. When using one-step
manufacturing, Odoo creates an |MO| and generates transfers to move components out of inventory and
finished products into stock.

.. tip::
   The number of steps used in manufacturing is set at the warehouse level, allowing for each
   warehouse to use a different number of steps. To change the number of steps used for a specific
   warehouse, first navigate to :menuselection:`Inventory --> Configuration --> Settings` and enable
   :guilabel:`Multi-Step Routes`. Then, navigate to :menuselection:`Inventory --> Configuration -->
   Warehouses`, then select a warehouse from the :guilabel:`Warehouses` page.

   On the :guilabel:`Warehouse Configuration` tab, find the :guilabel:`Manufacture` radio input
   field and select one of the three options:

   - :guilabel:`Manufacture (1 step)`.
   - :guilabel:`Pick components then manufacture (2 steps)`.
   - :guilabel:`Manufacture (1 step)`
   - :guilabel:`Pick components then manufacture (2 steps)`
   - :guilabel:`Pick components, manufacture, then store products (3 steps)`

   .. image:: manufacturing_work_orders/warehouse-manufacture-field.png
      :alt: Select the number of steps the warehouse should use for manufacturing.

.. seealso::
   - :doc:`one_step_manufacturing`
   - :doc:`two_step_manufacturing`
   - :doc:`three_step_manufacturing`

.. _manufacturing/manufacturing-orders/create-mo:

Create a manufacturing order
============================

To manufacture a product in Odoo **Manufacturing**:

#. Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders`, then click
   :guilabel:`New` to create a new |MO|.
#. Select the product to be produced from the :guilabel:`Product` drop-down menu. The
   :guilabel:`Bill of Material` field auto-populates with the associated |BoM|.

   If a product has more than one |BoM| configured for it, the specific |BoM| can be selected in the
   :guilabel:`Bill of Material` field, and the :guilabel:`Product` field auto-populates with the
   associated product.

#. Specify the :guilabel:`Quantity` of the product to be produced.

   After a |BoM| is selected, the :guilabel:`Components` and :guilabel:`Work Orders` tabs
   auto-populate with the components and operations specified on the |BoM|.

#. If additional components or operations are required, add them to the :guilabel:`Components` and
   :guilabel:`Work Orders` tabs by clicking :guilabel:`Add a line`.
#. Finally, click :guilabel:`Confirm` to confirm the |MO|.

.. _manufacturing/basic_setup/process-mo:

Process a manufacturing order
=============================

Work orders can be completed from the :ref:`Work Orders tab <manufacturing/basic_setup/wo-tab>` or
from :ref:`Shop Floor <manufacturing/basic_setup/shop-floor>`.

.. _manufacturing/basic_setup/wo-tab:

Process form work orders tab
----------------------------

To complete work orders from the |MO| itself:

#. Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders`, then select
   an |MO|.
#. Open the :guilabel:`Work Orders` tab.
#. When work begins on the first work order that needs to be completed, click the :icon:`play_arrow`
   :guilabel:`(Start)` button for that work order. Odoo **Manufacturing** then starts a timer that
   tracks how long the work order takes to complete.

   .. image:: manufacturing_work_orders/wo-start.png
      :alt: Click the Start button to start work on a work order.

#. When the work order is completed, click the :icon:`check` :guilabel:`(Done)` button for that work
   order.
#. Repeat the same process for each work order listed in the :guilabel:`Work Orders` tab.

   .. image:: manufacturing_work_orders/wo-operation-in-process.png
      :alt: Click the Done button to complete work on a work order.

#. After all work orders are complete, click :guilabel:`Produce` at the top of the |MO| form. The
   |MO| is marked as :guilabel:`Done` and the manufactured products are entered into inventory.

.. _manufacturing/basic_setup/shop-floor:

Process from Shop Floor
-----------------------

Alternatively, use *Shop Floor* to complete work orders.

#. Open *Shop Floor* in one of two ways:

   - From the main Odoo dashboard, open the :menuselection:`Shop Floor` module. On the
     :guilabel:`Overview`, select an |MO| to work on.
   - Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders` and open an
     |MO|. Click the :icon:`oi_view-kanban` :guilabel:`Shop Floor` smart button,

   .. tip::
      If *Shop Floor* has not been opened before, the :guilabel:`Activate Your Work Center` button
      appears. Click it to open the :guilabel:`Select Work Centers` window. Select the work centers
      to display, then click :guilabel:`Confirm`.

   *Shop Floor* displays the work center where the work order is configured to be carried out. The
   page shows a card for the work order that displays the |MO| number, the product and number of
   units to be produced, and the steps required to complete the work order.

   .. image:: manufacturing_work_orders/work-order-card.png
      :alt: A work order card on a work center page in the Shop Floor module.

#. Process a work order by completing each step listed on its card. Click on a step and complete the
   pop-up window that appears or providing requested information.
#. After completing all of the steps for a work order, a button appears on the footer of the work
   order card. Click it to proceed:

   - :guilabel:`Mark as Done`: Appears if any other work orders must be completed before the |MO|
     can be closed. The work order card disappears, and the work order's status is marked as
     :guilabel:`Done` on the |MO|. The next work order appears in the *Shop Floor* module on the
     work center page where it is configured to be carried out. Process additional work orders using
     the instructions detailed in this section.
   - :guilabel:`Produce`: Appears if there are no additional work orders to complete. The work order
     card disappears, and the |MO| is marked as :guilabel:`Done`. The units of the product that were
     produced are entered into inventory.

.. tip::
   This section details the basic workflow for processing an |MO| in the *Shop Floor* module. For a
   more in-depth explanation of the module and all of its features, please see the
   :doc:`../shop_floor/shop_floor_overview` documentation.

.. _manufacturing/basic_setup/partially-complete-mo:

Partially complete the MO
-------------------------

To produce a partial quantity of the manufacturing order, enter the number in the
:guilabel:`Quantity` field at the top of the manufacturing order, then click :guilabel:`Produce`. If
the quantity of consumed materials does not match the quantity of products produced, a
:guilabel:`Consumption Warning` pop-up window appears. Click :guilabel:`Confirm` to keep the
existing quantity of consumed materials, or click :guilabel:`Update Quantities & Validate` to match
the consumed quantities to the partial MO quantity of products produced.

Click :guilabel:`Close Production` in the :guilabel:`You produced less than the initial demand`
pop-up window, and a second :guilabel:`Consumption Warning` pop-up window appears. Click
:guilabel:`Confirm` to keep the existing quantity of consumed materials, or click :guilabel:`Update
Quantities & Validate` to match the consumed quantities to the full MO quantity of products
produced.

The |MO| is marked as :guilabel:`Done` and the manufactured products are registered into inventory.

.. seealso::
   To create a backorder for the remaining quantity, see :ref:`Manufacturing backorders
   <manufacturing/manufacturing-backorders/create-backorder-manufacturing-app>`.

.. _manufacturing/manufacturing_work_orders/cancel:

Cancel a manufacturing order
============================

If an |MO| is no longer required, cancel it:

#. Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders`.
#. Open a manufacturing order.
#. Click the :guilabel:`Cancel` button above the |MO| form.
#. Click :guilabel:`Cancel this order` in the confirmation pop-up window.

Reopen a canceled manufacturing order
-------------------------------------

If an |MO| was canceled in error, reopen it by clicking the :guilabel:`Reset to Draft` button above
the |MO| form. The |MO| is reset to *draft* state.

.. note::
   If you cancel a *confirmed* |MO| and reopen it, it will be reset to *draft* state.

.. _manufacturing/basic_setup/wo-components:

Add or edit work order components
=================================

Components can be edited from the work order form:

#. Open a work order form by navigating to :menuselection:`Manufacturing --> Operations --> Work
   Orders`.
#. Select a work order from the list.
#. In the work order form, open the :guilabel:`Components` tab.
#. Mark components as :guilabel:`Consumed` by selecting the checkbox for them on the product line.
#. Add components by clicking the :guilabel:`Add component` link and adding them from the
   :guilabel:`Products` form.
#. After all additional components are added, return to the work order form by clicking
   :guilabel:`Back to Order`.

.. _manufacturing/basic_setup/wo-properties:

Work order properties
=====================

Add properties to a work order to customize it:

#. Open a work order form by navigating to :menuselection:`Manufacturing --> Operations --> Work
   Orders`.
#. Select a work order from the list.
#. In the work order form, click the :icon:`more_vert` :guilabel:`(Actions)` icon, then select
   :icon:`settings_applications` :guilabel:`Edit Properties`.
#. Add a property to the work order form.
#. To add additional properties, click the :icon:`add` :guilabel:`Add Property` link.
#. When all properties are added, click the :icon:`more_vert` :guilabel:`(Actions)` icon, then
   select :icon:`settings_applications` :guilabel:`Save Properties`. The properties are added to the
   form.

.. example::
   In the work order form for a `Table`, a `Wood Type` property is added to track the type of wood
   used for a product.

   .. image:: manufacturing_work_orders/wo-add-property.png
      :alt: Add a property to a work order form.

.. seealso::
   :doc:`../../../essentials/property_fields`

Lot/serial number tracking
==========================

*Lot numbers* and *serial numbers* are used to identify and track products in Odoo. Serial numbers
are used to assign unique numbers to individual products, while lot numbers are used to assign a
single number to multiple units of a specific product.

When manufacturing products are tracked using lots or serial numbers, Odoo requires the lot or
serial number to be assigned to each product before manufacturing can be completed. This ensures
that each product is properly tracked from the moment it enters inventory.

Configure products for tracking
-------------------------------

By default, Odoo tracks the quantity of each product on hand, but does not track individual units of
a product. Lot or serial number tracking must be enabled for each product individually.

To track a product using lots or serial numbers:

#. Navigate to :menuselection:`Inventory --> Configuration --> Settings`, then scroll down to the
   :guilabel:`Traceability` section and select the :guilabel:`Lots & Serial Numbers` checkbox.
   Finally, click :guilabel:`Save` to save the change.
#. Next, click on :menuselection:`Inventory --> Products --> Products` and select a product to
   track.
#. In the :guilabel:`General Information` tab, update the :guilabel:`Tracking` field.

   The default :guilabel:`Tracking` setting is :guilabel:`By Quantity`, which only tracks the
   quantity on hand. Select :guilabel:`By Lots` to track the product using lot numbers, or
   :guilabel:`By Unique Serial Number` to track the product using serial numbers.

Doing so enables the :guilabel:`Lot/Serial Number` field on an |MO| or the :guilabel:`Register
Production` instruction on a work order operation.

.. figure:: manufacturing_work_orders/mo-lot-serial-number.png
   :alt: The lot or serial number appears on the manufacturing order.

   :guilabel:`Lot/Serial Number` field on the |MO|.

.. figure:: manufacturing_work_orders/wo-instructions-register-production.png
   :alt: Register Production is an instruction type available when configuring a work order.

   :guilabel:`Register Production` instruction type to generate lot/serial number on a work order
   card.

Configure an MO for products with lot or serial numbers
-------------------------------------------------------

To manufacture a product tracked by lots or serial numbers:

#. Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders`.
#. Click :guilabel:`New` to create a new |MO|.
#. In the :guilabel:`Product` field, select a product tracked using lots or serial numbers and enter
   the desired :guilabel:`Quantity`.
#. Click :guilabel:`Confirm` to confirm the |MO|.

After the |MO| is confirmed, the :guilabel:`Lot/Serial Number` field appears above the tabs of the
|MO| form. By default, this field is empty.

Lot number manufacturing
~~~~~~~~~~~~~~~~~~~~~~~~

To populate the :guilabel:`Lot/Serial Number` field with a lot number, click the :guilabel:`Generate
Lot Number` button next to the field. Doing so automatically generates a lot using the next
available number and enters it in the field.

Alternatively, click in the :guilabel:`Lot/Serial Number` field and select an existing lot number,
or manually enter a new lot number and click :guilabel:`Create "#"`  in the drop-down menu.

.. image:: manufacturing_work_orders/generate-lot.png
   :alt: Enter or generate a lot number for the products in a manufacturing order.

Either of these methods assigns a lot number to the products in the |MO| before production is
finished. It is also possible to complete production and close the |MO| by clicking
:guilabel:`Produce` without assigning a lot number. Doing so automatically generates and assigns a
lot using the next available number.

Serial number manufacturing
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Generate or assign serial numbers in one of the following ways:

- Click the :guilabel:`Produce` button to close the |MO| and automatically generate and assign
  serial numbers for the quantity of the products being produced.
- Enter serial numbers manually in the :guilabel:`Lot/Serial Number` field.
- Click the :guilabel:`Generate Serial Numbers` button.

  A serial number is generated and assigned for single-unit |MOs|.

  .. image:: manufacturing_work_orders/generate-serial.png
     :alt: Enter or generate a serial number for the products in a manufacturing order.

  For multi-unit |MOs|, The :guilabel:`Assign Serial Numbers` window opens. The next available
  serial number populates the :guilabel:`First SN` field. This value can be changed. Specify how
  many serial numbers to generate in the :guilabel:`Number of SN` field, then click
  :guilabel:`Generate`. Finally, click :guilabel:`Apply` to apply the serial numbers to the products
  in the |MO|.

  .. image:: manufacturing_work_orders/assign-sns.png
     :alt: Complete the fields of the Assign Serial Numbers window to generate serial numbers.

On the |MO|, click :guilabel:`Produce` to mark the products as produced and mark the |MO| as
:guilabel:`Done`.

.. seealso::
   :doc:`../advanced_configuration/work_order_dependencies`

