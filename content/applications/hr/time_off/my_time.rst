=======
My time
=======

The *My Time* menu of the **Time Off** app gathers all your time off information: the :ref:`My Time
Off <time_off/dashboard>` dashboard, with an overview of your time off balances, your :ref:`time off
requests <time_off/my-time-off>`, and your :ref:`allocations <time_off/my-allocations>`.

.. _time_off/dashboard:

My Time Off dashboard
=====================

The *My Time Off* dashboard is the first page that appears when you open the **Time Off** app. It is
available to all users. To open it at any time, navigate to :menuselection:`Time Off app --> My Time
--> Days Off`.

The dashboard shows a summary of your time off balances, and a calendar of the current year, with
the current day highlighted. The week numbers are displayed in light gray, in the first column of
each month.

To change the period displayed, click the :guilabel:`Year` :icon:`arrow_drop_down` button, then
select :guilabel:`Day`, :guilabel:`Week`, or :guilabel:`Month`. To move to the previous or next
period, click the :icon:`arrow_back` :guilabel:`(Previous)` or :icon:`arrow_forward`
:guilabel:`(Next)` buttons. To return to the current date, click :guilabel:`Today`.

.. image:: my_time/dashboard.png
   :alt: The My Time Off dashboard, with time off balances and the calendar of the current year.

.. tip::
   The calendar displays weekends by default. To hide them, click the :guilabel:`Year`
   :icon:`arrow_drop_down` button, then click :icon:`check` :guilabel:`Show weekends`.

Time off balances
-----------------

Above the calendar, each time type allocated to you appears in its own summary card, in the color of
the time type. Each card shows the time type, the current available balance (in hours or days), and,
if applicable, the validity date of the allocation.

To view the full details of a time off balance, click the card. The details appear in a pop-over
window:

- :guilabel:`Allocated`: The total amount of time off allocated to you. Click :guilabel:`Allocated`
  to view the list of allocations granted.
- :guilabel:`Accrual (Future)`: The amount of time off expected to be accrued by the selected date.
  This line only appears for allocations using an :doc:`accrual plan <accrual_plans>`.
- :guilabel:`Approved`: The total amount of time off that has been approved. Click
  :guilabel:`Approved` to view the corresponding time off.
- :guilabel:`Pending`: The total amount of time off waiting for approval. Click :guilabel:`Pending`
  to view the corresponding time off requests.
- :guilabel:`Available`: The total amount of time off available to you after the approved and
  pending time off are factored in.

.. important::
   If part of the balance expires before it can be used, the validity date on the card is
   highlighted in yellow, with a :icon:`warning` :guilabel:`(warning)` icon, and a warning in the
   pop-over indicates how much time can be used before the allocation expires.

.. image:: my_time/main-dash.png
   :alt: A time off balance card, with the details of the balance in a pop-over window.

If you have allocation requests waiting for approval, a :guilabel:`Pending Allocations` card
displays their number. To view these requests, click the card.

To see an estimate of the time you should have accrued by a future date, click the date in the
:guilabel:`Balance on the` field, next to the summary cards, and select the date. The cards then
display the balances you should have on that date, taking into account all the time off currently
planned and approved.

.. note::
   The :guilabel:`Balance on the` field **only** appears if you accrue time off through an
   :doc:`accrual plan <accrual_plans>`, or have an allocation starting in the future.

Calendar
--------

Next to the calendar, the legend lists your time types, each in its own color, and explains how the
statuses of time off requests are displayed:

- Approved time off appears in a solid color.
- Time off requests still in the :guilabel:`To Approve` stage appear with white stripes.
- :guilabel:`Refused` time off requests have a line through the dates.

The :doc:`mandatory days <mandatory_days>` and :doc:`public holidays <public_holidays>` of the
current year are also listed next to the calendar.

To request time off from the dashboard, click :guilabel:`New`, then :guilabel:`New Time Off`. A
:doc:`New Time Off <request_time_off>` pop-up window appears.

To request an allocation from the dashboard, click the :guilabel:`New Request` card, or click
:guilabel:`New`, then :guilabel:`New Allocation Request`. A :ref:`New Allocation
<time_off/request-allocation>` pop-up window appears.

.. _time_off/my-time-off:

My time off
-----------

To view all your time off requests, past and present, as a list, click the :icon:`reorder`
:guilabel:`(List)` icon in the top corner of the *My Time Off* dashboard. The list shows the
:guilabel:`Time Type`, :guilabel:`Start Date`, :guilabel:`End Date`, :guilabel:`Duration`, and
:guilabel:`Status` of each request.

To :doc:`request time off <request_time_off>` from this view, click :guilabel:`New`.

If you have the necessary access rights, a :icon:`close` :guilabel:`Refuse` or :icon:`check`
:guilabel:`Validate` button appears at the end of each line.

.. image:: my_time/my-time.png
   :alt: My Time Off list view with all requests.

.. _time_off/my-allocations:

My allocations
==============

To view a list of your allocations, navigate to :menuselection:`Time Off app --> My Time -->
Requests`. All your allocations and allocation requests that are currently valid appear in the *My
Allocations* list view.

The list shows the :guilabel:`Time Type`, :guilabel:`Amount`, :guilabel:`Accrual Plan`, and
:guilabel:`Status` of each allocation. If you have the necessary access rights, a :icon:`close`
:guilabel:`Refuse` or :icon:`check` :guilabel:`Validate` button appears at the end of each line.

To :ref:`request an allocation <time_off/request-allocation>` from this view, click :guilabel:`New`.

.. image:: my_time/my-allocations.png
   :alt: My Allocations list view with all requests.
