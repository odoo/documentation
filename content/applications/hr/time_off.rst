:show-content:

========
Time off
========

Odoo's **Time Off** application serves as a centralized hub for all time-off-related information.
This application manages requests, balances, allocations, approvals, and reports. The following
documents explain each aspect of the **Time Off** application:

.. cards::

   .. card:: Time types
      :target: time_off/time_off_types

      Before time off can be requested, the various time types must be configured.

   .. card:: Public holidays
      :target: time_off/public_holidays

      Configure all public holidays so employees receive the correct days off according to local and
      national laws.

   .. card:: Allocations
      :target: time_off/allocations

      Some time types require management to grant time off to employees before they can request
      it.

   .. card:: Accrual plans
      :target: time_off/accrual_plans

      If time off is earned as employees work, an accrual plan must be configured.

   .. card:: Request time off
      :target: time_off/request_time_off

      Before employees take time off, they must submit a time off request.

   .. card:: My time
      :target: time_off/my_time

      Manage personal time off balances, allocations, and time off requests.

   .. card:: Management
      :target: time_off/management

      Review time off and allocation requests from their respective dashboards.

   .. card:: Reporting
      :target: time_off/reporting

      View a summary of all time off, by employee, time type, or balance.

.. _time_off/overview:

Overview
========

To view a color-coded schedule of time off, navigate to :menuselection:`Time Off app --> Overview`.
The *All Time Off* dashboard opens in a Gantt view of the current month, with one line per employee,
listed alphabetically by first name. Time off is shown as horizontal bars, which makes it easy to
spot overlaps and check team coverage. Refused and cancelled time off is not shown, and non-working
days, such as weekends, are grayed out.

What the dashboard shows depends on your access rights for the **Time Off** app:

- With *Officer: Manage all requests* or *Administrator* access rights: Each bar is displayed in the
  color of its :doc:`time type <time_off/time_off_types>`, and shows the display code of the time
  type, followed by the duration. Requests that still need to be approved are striped. You can also
  :ref:`add missing time off <time_off/management/overview>` or move existing time off directly from
  this view.
- Without these access rights: Each bar is displayed in the color of the employee, and shows the
  duration. To display the time off in a calendar instead, click the :icon:`calendar_today`
  :guilabel:`(Calendar)` icon in the top corner.

To only display your own time off and the time off of the employees you manage, select the
:guilabel:`My Team` filter in the search bar.

To change the time period displayed, click the :guilabel:`Month` :icon:`arrow_drop_down` button,
then select another period, such as :guilabel:`Week` or :guilabel:`Quarter`. To define a custom
period, enter a start and end date, then click :guilabel:`Apply`. To move forward or backward by the
selected period, click the :icon:`west` :guilabel:`(left arrow)` or :icon:`east` :guilabel:`(right
arrow)` buttons. To return to the current day, click :guilabel:`Today`.

.. note::
   If a time off bar is too short to display any text, it appears as a solid color with no text.
   Longer bars display the text, but it may be cut off depending on the length of the request.

At the bottom of the Gantt view, the :guilabel:`Total` line shows how many employees are projected
to be out on any given day.

To see a summary of a time off, click its bar. A pop-up window opens, showing the time type, the
duration, and, if relevant, a description.

.. image:: time_off/overview.png
   :alt: Overview of the time off of the employees, in a Gantt view, as a time off officer.

.. toctree::
   :titlesonly:

   time_off/time_off_types
   time_off/accrual_plans
   time_off/public_holidays
   time_off/mandatory_days
   time_off/allocations
   time_off/request_time_off
   time_off/my_time
   time_off/management
   time_off/reporting
