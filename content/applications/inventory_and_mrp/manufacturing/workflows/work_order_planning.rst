===================================
Plan work orders using dependencies
===================================

.. |BOM| replace:: :abbr:`BOM (Bill of Materials)`

Work orders can be planned after they are confirmed. If :doc:`work order dependencies
<../advanced_configuration/work_order_dependencies>` are configured for a bill of materials (BOM),
the **Manufacturing** app can plan when work orders are scheduled based on those dependencies.

From a manufacturing order
==========================

To plan the work orders for a manufacturing order, navigate to :menuselection:`Manufacturing -->
Operations --> Manufacturing Orders`.

Next, select a manufacturing order for a product with work order dependencies set on its |BOM|, or
create a new manufacturing order by clicking :guilabel:`New`. If a new manufacturing order is
created, select a |BOM| configured with work order dependencies from the :guilabel:`Bill of
Material` drop-down field, then click :guilabel:`Confirm`.

After confirming the manufacturing order, open the :guilabel:`Work Orders` tab to view the work
orders required to complete it. Any work orders that are **not** blocked by a different work order
display a :guilabel:`To Do` tag in the :guilabel:`Status` column.

Work orders that are blocked by other work orders display a :guilabel:`Blocked` tag instead. After
the blocking work orders are completed, the tag updates to :guilabel:`To Do`.

.. image:: work_order_planning/work-order-status.png
   :alt: The status tags for work orders on a manufacturing order.

To schedule the manufacturing order's work orders, click the :guilabel:`Plan` button at the top of
the page. After doing so, the :guilabel:`Start date` field for each work order on the
:guilabel:`Work Orders` tab populates with a scheduled start date and time.

.. note::
   If the :guilabel:`Start date` field is not visible in the :guilabel:`Work Orders` tab, click the
   :icon:`tune` :guilabel:`(optional columns)` icon and select :guilabel:`Start date`.

A blocked work order is scheduled at the end of the time period specified in the :guilabel:`Expected
Duration` field of the work order that precedes it.

.. image:: work_order_planning/scheduled-start-date.png
   :alt: The Scheduled Start Date field for work orders on a manufacturing order.

.. example::
   A manufacturing order is created for Product A. The manufacturing order has two operations: Cut
   and Assemble. Each operation has an expected duration of 60 minutes, and the Assemble operation
   is blocked by the Cut operation.

   The :guilabel:`Plan` button for the manufacturing order is clicked at 1:30 pm, and the Cut
   operation is scheduled to begin immediately. Since the Cut operation has an expected duration of
   60 minutes, the Assemble operation is scheduled to begin at 2:30 pm.

From a work order
=================

To plan a work order directly from a work order form, navigate to :menuselection:`Manufacturing -->
Operations --> Work Orders`, then open a work order from the list.

In the work order form, click the :icon:`more_vert` :guilabel:`(Actions)` icon, then select
:guilabel:`Plan`.

.. _manufacturing/work_order_planning/planning-views:

Planning views
==============

Two work order planning views are available to display a visual representation of how work orders
are planned:

- :menuselection:`Manufacturing --> Planning --> Work Orders --> Planning`
- :menuselection:`Manufacturing --> Planning --> Work Orders --> Kanban`

Both open different views of the :guilabel:`Work Orders Planning` page. Both the
:guilabel:`Planning` and :guilabel:`Kanban` views show all work orders, while the
:guilabel:`Planning` view shows a timeline of all the work orders scheduled for each operation.

By default, the :guilabel:`Planning` and :guilabel:`Kanban` views are grouped by work center. This
grouping is best used to view work orders grouped by the work center at which they take place. This
view can help identify overloaded machines or bottlenecks in production.

To view orders grouped by manufacturing order, click in the search bar and select
:menuselection:`Group By --> Manufacturing Order`. This view is ideal for providing estimated
delivery times or determining if an order will be completed on schedule.

In both views, when one work order is blocked by the pending completion of another, the blocked
order is shown as scheduled to begin once the pending order is complete.

To view potentially troublesome work orders, filter via the search bar:

- :guilabel:`Late`: Shows work orders that are scheduled to start at some point in the past but
  haven't been started yet
- :guilabel:`Conflicts`: Shows work orders that have been planned at the same work center at the
  same time
- :guilabel:`Planning Issues`: Shows work orders that have planning issues, such as being scheduled
  out of sync with their work order dependencies

The Planning view
-----------------

In the :guilabel:`Planning` view, when hovering over a work order with a dependency, an arrow
connects the two work orders, leading from the blocking operation to the blocked operation.

.. image:: work_order_planning/planning-arrow.png
   :alt: The arrow connecting a blocked work order to the work order blocking it.

Plan unplanned orders
~~~~~~~~~~~~~~~~~~~~~

Unplanned orders can be planned in two ways: From the :guilabel:`Plan MO` button or from the
:guilabel:`# to schedule` list.

Click the :guilabel:`Plan MO` button. The :guilabel:`Manufacturing Orders` pop-up window opens.
Select a manufacturing order to plan.

Alternatively, click the :guilabel:`# to schedule` :icon:`dock_to_left` :guilabel:`(Toggle Side
Panel)` icon on the side of the screen to open a list of unplanned work orders.

To plan a work order, drag and drop a work order from the list onto the Gantt chart at the desired
date and time. Alternatively, click it in the :guilabel:`# to schedule` list. The :guilabel:`Open`
window displays, where a :guilabel:`Planned Date` can be specified. When the :guilabel:`Planned
Date` and time are specified, the ending time is automatically populated, based on the
:guilabel:`Expected Duration` of the work order. Click :guilabel:`Save` to plan the work order.

Replan work orders
~~~~~~~~~~~~~~~~~~

By default, linked work orders in the :guilabel:`Planning` view can be rescheduled automatically,
preventing them from being moved out of the order they are set in.

Work orders can be scheduled with a buffer, or the time gap between consecutive work orders. By
default, this view is set to :guilabel:`Auto-Reschedule (Keep Buffer)`. When the buffer is kept, the
work orders are moved, and the gap is maintained. If the buffer is important, use this setting.

.. example::
   A manufacturing order for a table has two work orders:

   #. Apply finish
   #. Assemble

   The first work order has a 24-hour buffer built in to allow for the finish to cure. When a work
   order is rescheduled, the 24-hour buffer is maintained.

Alternatively, you can use the :guilabel:`Auto-Reschedule (Use Buffer)` setting by selecting it from
the :guilabel:`Auto-Reschedule (Keep Buffer)` drop-down menu. Select this option if the gaps were
accidental and meeting a due date is a priority.

For full control over rescheduling work orders, select :guilabel:`Manual Reschedule`.

.. important::
   Unless there is a specific reason to compress the buffer, it is important to maintain the
   :guilabel:`Auto-Reschedule (Keep Buffer)` setting. Other work orders upstream from the work order
   being rescheduled could run late and cause issues with the production schedule.

Resolve inconsistencies
~~~~~~~~~~~~~~~~~~~~~~~

When the :guilabel:`Planning` view is set to manually reschedule work orders, or if work orders are
manually scheduled to conflicting times, it is possible to introduce inconsistencies in the
manufacturing order.

Inconsistencies can be identified in two ways: The color of the arrows and the addition of a flag to
the top corner of the work order.

.. example::
   A workshop is manufacturing a drawer in three work orders:

   #. Testing
   #. Long assembly
   #. Packing

   If the second work order is moved before the first work order, an orange flag is added to the top
   corner of the work order, and its arrow turns red. This indicates that the planned schedule
   violates the defined work order dependency.

   .. image:: work_order_planning/out-of-order.png
      :alt: A red line appears between two work orders.

When hovering over the connecting line, an **X** (cancel) button appears. When clicking this button,
Odoo assumes the dependencies no longer apply due to an exception, and the link between the steps is
broken. To remove the dependency, hover over the connecting line. Click the **X** (cancel) button
that appears, and the arrow between the two work orders disappears.

To resolve the scheduling conflict and keep the dependency, click the work order with the red flag.
Click the :guilabel:`Replan` button. The work order is replanned to ensure the conflict is resolved.

The Kanban view
---------------

By default, the :guilabel:`Kanban` view is filtered to show only :guilabel:`Planned` work orders. To
show work orders that need to be planned, click in the search bar, then select
:menuselection:`Filters --> To Plan`.

Work orders appear in card form with the name of the manufacturing order, the product being
manufactured, the quantity being manufactured, the name of the operation, the expected duration, the
scheduled start date and time, and the selected employee who will complete the work order (if one is
assigned).

If the work order is scheduled to start on the current date, its scheduled date appears in orange.
If it was planned to start in the past, the scheduled start date appears in red. If it is planned to
start in the future, the scheduled start date appears in grey.

To assign a work order to an employee, click the :icon:`person_add` :guilabel:`(Assign)` icon in the
work order card, then select an employee from the list, or click the :icon:`edit`
:guilabel:`(Assign)` icon if another employee is already assigned.

Blocked work orders are tagged with a yellow-orange circle in the bottom corner of the work order
card.

.. image:: work_order_planning/kanban-work-order.png
   :alt: A work order for 1 Drawer, scheduled to start on December 7.

To update the status of a work order, click the circle in the bottom corner and select a status.

Plan unplanned work orders
~~~~~~~~~~~~~~~~~~~~~~~~~~

To add work orders to a work center's planning, click the :icon:`add_2` :guilabel:`(Plan Work
Order)` icon next to the work center name. The :guilabel:`Add Work Orders to planning` window opens.
Select one or more work orders, then click :guilabel:`Select`. The work orders are scheduled for
that work center.

Plan unplanned manufacturing orders
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

To plan confirmed manufacturing orders, click the :guilabel:`Plan MO` button. The
:guilabel:`Manufacturing Orders` pop-up window opens. Select a manufacturing order to plan, then
click :guilabel:`Plan`. The manufacturing order will be planned so as not to disrupt the existing
schedule.

Reschedule work orders
~~~~~~~~~~~~~~~~~~~~~~

To reschedule work orders in the :guilabel:`Kanban` view, drag and drop the cards to their intended
order. To avoid introducing work order dependency conflicts, the work order and any dependencies are
replanned to maintain the correct order.

.. seealso::
   :doc:`../basic_setup/manufacturing_work_orders`
