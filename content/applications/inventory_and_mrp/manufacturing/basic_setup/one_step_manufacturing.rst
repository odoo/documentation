======================
One-step manufacturing
======================

.. _manufacturing/management/one_step_manufacturing:
.. |BOM| replace:: :abbr:`BoM (Bill of Materials)`
.. |MO| replace:: :abbr:`MO (Manufacturing Order)`

Odoo **Manufacturing** allows users to manufacture products using one, two, or three steps. When
using one-step manufacturing, Odoo creates a manufacturing order (MO), but does not generate
transfers for the movement of components out of inventory or finished products into stock. Inventory
counts still update based on the number of components used and products manufactured, but the act of
transferring them to and from inventory is not tracked.

.. tip::
   The number of steps used in manufacturing is set at the warehouse level, allowing for each
   warehouse to use a different number of steps. To change the number of steps used for a specific
   warehouse, first navigate to :menuselection:`Inventory --> Configuration --> Settings` and enable
   :guilabel:`Multi-Step Routes`. Then, navigate to :menuselection:`Inventory --> Configuration -->
   Warehouses` and select a warehouse from the :guilabel:`Warehouses` page.

   On the :guilabel:`Warehouse Configuration` tab, find the :guilabel:`Manufacture` radio input
   field and select one of the three options: :guilabel:`Manufacture (1 step)`, :guilabel:`Pick
   components then manufacture (2 steps)`, or :guilabel:`Pick components, manufacture, then store
   products (3 steps)`.

   .. image:: one_step_manufacturing/manufacturing-type.png
      :alt: The Manufacture radio input field on a warehouse configuration page.

.. _manufacturing/one-step/create-mo:

Create manufacturing order
==========================

To manufacture a product in Odoo **Manufacturing**, begin by navigating to
:menuselection:`Manufacturing --> Operations --> Manufacturing Orders`, and then click
:guilabel:`New` to create a new |MO|.

On the new |MO|, select the product to be produced from the :guilabel:`Product` drop-down menu. The
:guilabel:`Bill of Material` field auto-populates with the associated bill of materials (BoM).

If a product has more than one |BOM| configured for it, the specific |BOM| can be selected in the
:guilabel:`Bill of Material` field, and the :guilabel:`Product` field auto-populates with the
associated product.

After a |BOM| is selected, the :guilabel:`Components` and :guilabel:`Work Orders` tabs
auto-populate with the components and operations specified on the |BOM|. If additional components or
operations are required for the |MO| being configured, add them to the :guilabel:`Components` and
:guilabel:`Work Orders` tabs by clicking :guilabel:`Add a line`.

Finally, click :guilabel:`Confirm` to confirm the |MO|.

Process manufacturing order
===========================

An |MO| is processed by completing all of the work orders listed under its :guilabel:`Work Orders`
tab. This can be done on the |MO| itself, or from the *Shop Floor* module.

Basic workflow
--------------

To complete work orders from the |MO| itself, begin by navigating to :menuselection:`Manufacturing
--> Operations --> Manufacturing Orders`, and then select an |MO|.

On the |MO| page, select the :guilabel:`Work Orders` tab. Once work begins on the first work order
that needs to be completed, click the :icon:`play_arrow` :guilabel:`(Start)` icon for that work
order. Odoo **Manufacturing** then starts a timer that keeps track of how long the work order takes
to complete.

.. image:: one_step_manufacturing/start-button.png
   :alt: The Start button for an operation on a manufacturing order.

When the work order is completed, click the :icon:`check` :guilabel:`(Done)` icon for that work
order. Repeat the same process for each work order listed on the :guilabel:`Work Orders` tab.

.. image:: one_step_manufacturing/done-button.png
   :alt: The Done button for an operation on a manufacturing order.

After completing all of the work orders, click :guilabel:`Produce` at the top of the screen to mark
the |MO| as :guilabel:`Done` and register the manufactured products into inventory.

.. note::
   **Manufacturing** administrators can reopen a :guilabel:`Done` |MO| by clicking :guilabel:`Set to
   In Progress`.

Shop Floor workflow
-------------------

Alternatively, use *Shop Floor* to complete work orders.

Open *Shop Floor* in one of two ways:

- From the main Odoo dashboard, open the :menuselection:`Shop Floor` module. On the
  :guilabel:`Overview`, select an |MO| to work on.
- Navigate to :menuselection:`Manufacturing --> Operations --> Manufacturing Orders` and open an
  |MO|. Click the :icon:`oi_view-kanban` :guilabel:`Shop Floor` smart button,

*Shop Floor* displays the work center where the work order is configured to be carried out. The page
shows a card for the work order that displays the |MO| number, the product and number of units to be
produced, and the steps required to complete the work order.

.. image:: one_step_manufacturing/work-order-card.png
   :alt: A work order card on a work center page in the Shop Floor module.

A work order is processed by completing each step listed on its card. This can be done by clicking
on a step and completing the pop-up window that appears or providing requested information. Steps
can be completed in any order.

After completing all of the steps for a work order, a button appears on the footer of the work order
card. If any other work orders must be completed before the |MO| can be closed, the button is titled
:guilabel:`Mark as Done`. If there are no additional work orders to complete, the button is titled
:guilabel:`Produce`.

Clicking :guilabel:`Mark as Done` causes the work order card to disappear. The work order's status
is marked as :guilabel:`Done` on the |MO|, and the next work order appears in the *Shop Floor*
module on the work center page where it is configured to be carried out. Process additional work
orders using the instructions detailed in this section.

Clicking :guilabel:`Close Production` causes the work order card to fade away. Once it disappears,
the |MO| is marked as :guilabel:`Done`, and the units of the product that were produced are entered
into inventory.

.. tip::
   This section details the basic workflow for processing an |MO| in the *Shop Floor* module. For a
   more in-depth explanation of the module and all of its features, please see the
   :doc:`../shop_floor/shop_floor_overview` documentation.
