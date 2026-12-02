============
Work centers
============

*Work centers* are where **Manufacturing** work orders are processed, and they can be used to track
costs, make schedules, plan capacity, organize equipment, and track efficiency. Specifying a work
center is required when a work order is defined in the :guilabel:`Operations` tab of a bill of
materials (BoM) for a product.

.. important::
   Work centers only appear if the :guilabel:`Work Orders` setting is enabled. To do so, navigate to
   :menuselection:`Manufacturing --> Configuration --> Settings`, then select the :guilabel:`Work
   Orders` checkbox. Work orders can be managed in the **Manufacturing** app by selecting
   :menuselection:`Manufacturing --> Operations --> Work Orders`.

.. seealso::
   :doc:`../basic_setup/bill_configuration`

Work center configuration
=========================

.. _manufacturing/using_work_centers/wc-setup:

Create a new work center
------------------------

Open :menuselection:`Manufacturing --> Configuration --> Work Centers` and click the :guilabel:`New`
button to open a new work center form.

.. image:: using_work_centers/work-center-form.png
   :alt: An example of a configured work center form.

- :guilabel:`Work Center Name`: Enter the label for the work center used to select it on a work
  order or on the reporting dashboards.
- :guilabel:`Tag`: Specify reusable labels that can be used to sort work centers in the list view.
- :guilabel:`Alternative Workcenters`: Specify the work centers where a work order should be carried
  out if the specified work center is unavailable.
- :guilabel:`Code`: Specify the reference ID for the work center that is displayed in the list view.
- :guilabel:`Working Hours`: Specify the hours during which the work center can be used each week.
- :guilabel:`Company`: In multi-company databases, select the company the work center belongs to.

.. _manufacturing/using_work_centers/working-hours:

Working hours
~~~~~~~~~~~~~

*Working hours* define when a work center should operate, based on a one- or two-week schedule.
These hours also form the basis for calculating *overall equipment effectiveness* (OEE).

.. note::
   By default, Odoo uses the `Work Center 40 hours/week` working hours, which expects work centers
   to operate between 8:00 AM and 4:00 PM on Monday through Friday.

To change the working hours, hover over the current :guilabel:`Working Hours` value and click the
:icon:`arrow_forward` (:guilabel:`Internal link`) icon to open the working hours form.

.. image:: using_work_centers/working-hours-form.png
   :alt: The working hours form for Standard 40 hours/week.

To create a new set of working hours, click the :guilabel:`New` button and give it a name. From
here, edit any :guilabel:`Work from` or :guilabel:`Work to` value to adjust the time range. Remove a
line by clicking the :icon:`delete` :guilabel:`(Delete row)` icon. To create a new time range, click
:guilabel:`Add a line` at the bottom of the list.

.. seealso::
   - :doc:`../reporting/oee`
   - :doc:`../workflows/work_center_time_off`

General Information tab
-----------------------

The :guilabel:`General Information` tab for a work center form is used to specify :ref:`productivity
standards <manufacturing/using_work_centers/production>`, :ref:`costing information
<manufacturing/using_work_centers/costing>`, as well as :ref:`operational settings
<manufacturing/using_work_centers/operations>`.

.. image:: using_work_centers/work-center-general-information.png
   :alt: The General Information tab of the work center form.

.. _manufacturing/using_work_centers/production:

Set productivity standards
~~~~~~~~~~~~~~~~~~~~~~~~~~

Assign productivity goals to a work center to calculate how much of the total potential time the
work center is actually being used.

- :guilabel:`Time Efficiency`: Set the multiplier for how using this work center affects the normal
  execution speed of a work order. This is specified as a percentage.

  .. example::
     If a work center has older equipment and work orders take twice as long to produce, the `Time
     Efficiency` would be `50.00%`.

- :guilabel:`OEE Target`: Set the target for efficiency at the work center.

  .. example::
     If a work center is available for `8 hours per day` but is only expected to be used for `7
     hours per day`, the OEE would be `87.50%`. :math:`7/8*100=87.5`

- :guilabel:`Setup Time`: Specify the time required before work can commence on a work order.
- :guilabel:`Cleanup Time`: Specify the breakdown or cleanup time required after a work order is
  finished.

.. seealso::
   :doc:`../reporting/oee`

.. _manufacturing/using_work_centers/costing:

Set costing information
~~~~~~~~~~~~~~~~~~~~~~~

Assign costs and related information:

- :guilabel:`Cost per hour`: Set the operating expense of that work center. The :guilabel:`per
  employee` value is used to estimate the average cost per employee.
- :guilabel:`Expense Account`: Specify the account to be used when the manufacturing order is marked
  as done. If this value is not set, the expense account of the final product is used.
- :guilabel:`Analytic Distribution`: If the **Accounting** app is installed, specify the
  :guilabel:`Project Plan`, :guilabel:`Departments`, and :guilabel:`Percentage` that manufacturing
  costs and revenue entries should be assigned to.

.. example::
   If equipment at a work center requires a certification to operate, the :guilabel:`Allowed
   Employees` field could list only those employees who have the certification.

.. seealso::
   :doc:`../basic_setup/mo_costs`

.. _manufacturing/using_work_centers/operations:

Barcode and allowed employees
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Define operational settings for the work center in the :guilabel:`Operations` section:

- :guilabel:`Barcode`: Specify the barcode value operators can scan to select the work center in
  *Shop Floor*.
- :guilabel:`Allowed Employees`: Specify the employees who can perform work at the work center. If
  this field is left blank, all employees are allowed.

Set production capacities
-------------------------

The :guilabel:`Product Capacities` tab creates a default value for how many units of a product can
be produced at one time in a work center, along with the product's :guilabel:`Setup Time` (in
minutes) and :guilabel:`Cleanup Time` (in minutes).

.. image:: using_work_centers/work-center-product-capacities.png
   :alt: A work center form with different capacities specified for different products.

.. tip::
   To specify production capacities in different measurements from a count of units, enable the
   :doc:`Units of Measure <../../inventory/product_management/configure/uom>` feature in the
   **Inventory** app.

.. _manufacturing/using_work_centers/workcenter-iot:

Integrate IoT devices
---------------------

The :guilabel:`IoT Triggers` tab enables the integration of :abbr:`IoT (Internet of Things)` devices
with specific work centers:

- :guilabel:`Device`: Specify the IoT device to be triggered.
- :guilabel:`Key`: Specify the security key for the device.
- :guilabel:`Action`: Select the IoT device action that is triggered.

.. image:: using_work_centers/work-center-iot.png
   :alt: The IoT Triggers tab of the work center form.

Assign equipment to work centers
================================

The **Maintenance** app makes it possible to add specific equipment to a work center and
individually track its costs and productivity. It also adds the :guilabel:`Equipment` and
:guilabel:`Maintenance` tabs to the work center form, used to list equipment and schedule
maintenance activities.

.. seealso::
   :doc:`../../maintenance/add_new_equipment`

Configure equipment
-------------------

Use the :guilabel:`Equipment` tab to assign equipment to a work center. Click :guilabel:`Add a line`
to add the equipment in the :guilabel:`Add: Maintenance Equipment` window. The following information
is displayed for each piece of equipment:

- :guilabel:`Equipment Name`: The name of the piece of equipment.
- :guilabel:`Technician`: The technician responsible for servicing the equipment.
- :guilabel:`Equipment Category`: The category the equipment belongs to.
- :guilabel:`MTBF`: Mean time between failures; the average time that the piece of equipment will
  operate before failing.
- :guilabel:`MTTR`: Mean time to repair; the average time it takes for the equipment to become fully
  operational again.
- :guilabel:`Est. Next Failure`: An estimate of when the next equipment failure will occur.

.. image:: using_work_centers/work-center-equipment.png
   :alt: The Equipment tab of the work center form.

.. note::
   The :guilabel:`MTBF`, :guilabel:`MTTR`, and :guilabel:`Est. Next Failure` values are all
   calculated automatically based on past failure data, if any exists.

Work center planning
====================

The currently scheduled work orders can be viewed by accessing the planning views from the
:menuselection:`Manufacturing --> Planning` pages.

.. image:: using_work_centers/work-center-planning.png
   :alt: The Gantt view of planning showing two assembly work centers.

Different pages show how many individual work orders are scheduled, how many hours the work center
is in production, and the dates and times that are currently scheduled for work orders. Times and
planned work centers can be changed by clicking to access the individual work order.

.. seealso::
   :ref:`manufacturing/work_order_planning/planning-views`

Work center performance
=======================

Performance for an individual work center can be viewed by selecting :menuselection:`Manufacturing
--> Configuration --> Work Centers` and opening a work center. Metrics are displayed in smart
buttons at the top of the form.

.. image:: using_work_centers/work-center-smart-buttons.png
   :alt: A work center form with smart buttons showing performance metrics.

- :guilabel:`OEE`: Overall equipment effectiveness, or the percentage of time that the work center
  has been productive out of its available work hours.
- :guilabel:`Lost`: The amount of time lost due to work stoppages.
- :guilabel:`Load`: The amount of time it will take to complete the current workload.
- :guilabel:`Performance`: The real duration of work time, shown as a percentage of the expected
  duration.

.. seealso::
   :doc:`../reporting/oee`

Use case: measuring performance by shift using work centers
===========================================================

Work centers support defined working hours, enabling the tracking of production efficiency by shift.
To configure shift-based tracking, create working hours for each of the shifts, then duplicate
versions of each work center for each of the shifts. With this setup, comparing shift productivity
can be done with any of the available :doc:`reporting <../../../essentials/reporting>` tools.

Working hours for multiple shifts
---------------------------------

To create working hours for multiple shifts, open a work center form and in the :guilabel:`Working
Hours` field click the :icon:`arrow_forward` (:guilabel:`Internal link`) icon, and then click the
:guilabel:`New` button to create a new set of hours for the second shift.

.. example::
   A manufacturer has two shifts: a day shift from 5 AM to 1 PM and a night shift from 1 PM to 9 PM.
   Starting from any existing work center, edit the existing working hours to match the day shift.

   .. image:: using_work_centers/example-shift-day.png
      :alt: The working hours for a day shift.

   Once the day shift is saved, click the :icon:`more_vert` :guilabel:`(Actions)` icon and select
   :icon:`content_copy` :guilabel:`Duplicate`. Rename this new schedule `Night Shift` and change
   each :guilabel:`Work from` to `13:00` and :guilabel:`Work to` to `21:00`.

   .. image:: using_work_centers/example-shift-night.png
      :alt: The working hours for a night shift.

Work centers for multiple shifts
--------------------------------

To create the duplicate work centers, return to the work center view by navigating to
:menuselection:`Manufacturing --> Configuration --> Work Centers` and duplicating each of the work
centers that are used by both shifts, either on the individual work center forms, or directly from
the list view.

.. tip::
   To duplicate work centers directly from the list view, click the checkbox that appears above the
   list items. Then, click the :icon:`settings` :guilabel:`Actions` button at the top of the list
   and select :icon:`content_copy` :guilabel:`Duplicate`.

.. example::
   A manufacturer has two work centers, `Assembly Line 1` and `Assembly Line 2`, and two working
   hours, `Day` and `Night`.

   .. image:: using_work_centers/work-centers-with-shifts.png
      :alt: Work centers copied for day and night shifts.

   To create versions of `Assembly Line 1` and `Assembly Line 2` for each shift, duplicate each of
   the work centers. Select the first work center and add the shift name in that work center's name
   and assign it the appropriate working hours. Optionally, configure each work center to use its
   opposite shift counterpart as an alternate work center to ensure that manufacturing orders get
   assigned to both. Tags can also help make a visual distinction between each shift.

.. tip::
   Use the :icon:`arrow_back_ios_new` :guilabel:`(Previous)` and :icon:`arrow_forward_ios`
   :guilabel:`(Next)` buttons in the top corner to move on to the next form in the list without
   returning to the list view.

Reports comparing different shifts
----------------------------------

With multiple work centers created to represent shifts, reports that sort by work center will now
compare shifts. This can be used to compare the number of work orders that are being assigned each
shift, the OEE, or actual time that each shift is taking to produce a product.

.. example::
   A report has been created to compare the time efficiency of two shifts producing the same product
   in the same work center.

   .. image:: using_work_centers/work-order-duration-deviation.png
      :alt: A bar graph of two work centers with duration deviations of -6.50 and 15.00.

   To create this report, go to :menuselection:`Manufacturing --> Reporting --> Work Orders` and
   click to remove the :icon:`filter_alt` :guilabel:`To Do or Blocked or In Progress` filter by
   clicking the :icon:`close_small` :guilabel:`(Remove)` icon on its right side. Next, click the
   :guilabel:`Measures` button and select :guilabel:`Duration Deviation (%)`.

   In this case, the day shift has on average taken more than the expected time to produce products
   (-6.50%) while the night shift took less than the expected time (15.00%).
