=================
Working schedules
=================

In Odoo, *working schedules* define the hours employees are expected to work. The working schedule
selected on the :doc:`employee record <contracts>` is the basis of the :doc:`worked time
<work_entries>` computed on the payslips. Each hour of the schedule counts as worked time, unless it
is covered by time off or a public holiday.

To view the working schedules, navigate to :menuselection:`Payroll app --> Configuration --> Time
Management --> Working Schedules`, and the *Working Schedules* list loads. Each line displays the
name of the schedule, a preview of the hours per day of the week, and its :guilabel:`Work Time Rate`
compared to a full-time schedule.

.. image:: working_schedules/working-schedules.png
   :alt: The list of working schedules.

.. _payroll/new-working-schedule:

Create a working schedule
=========================

To create a new working schedule, click :guilabel:`New` on the *Working Schedules* list, and a blank
working schedule form loads. Configure the following fields on the form:

- :guilabel:`Name`: Enter a clear name, such as `Part-time 20 hours/week`.
- :guilabel:`Company`: The company that uses this schedule.
- :guilabel:`Reference Calendar`: The full-time schedule used to compute the work time rate of this
  schedule. If empty, the default working schedule of the company is used.
- :guilabel:`Calendar Type`: Select one of the following options:

  - :guilabel:`Fixed`: The same weekly pattern repeats every week. The working time is defined by
    the lines of the schedule.
  - :guilabel:`Variable`: The working time is set for specific dates, for example, a schedule with a
    rotation over several weeks.
  - :guilabel:`Undefined`: There are no predefined working hours. The employee can work whenever
    they want, optionally up to the :guilabel:`Hours per Week` and :guilabel:`Days per Week` entered
    on the schedule. Use this type for employees without a fixed schedule.

- :guilabel:`Hours per Week` and :guilabel:`Days per Week`: Computed automatically from the lines
  for a :guilabel:`Fixed` schedule, or entered manually for :guilabel:`Variable` and
  :guilabel:`Undefined` schedules. The average number of hours per day is displayed next to the
  hours per week.

For a fixed schedule, add one line per working day, specifying the :guilabel:`Day of Week` and the
number of :guilabel:`Hours` for each line. The total for the week is displayed below the lines.

The following additional columns can be displayed with the :icon:`tune` :guilabel:`(optional
columns)` icon, if needed:

- :guilabel:`Work from` and :guilabel:`Work to`: The start and end times of the working period, when
  the schedule must define precise hours (for example, morning and afternoon on separate lines).
- :guilabel:`Time Type`: The :ref:`time type <payroll/work-entry-types>` of the hours of this line.
  If empty, the time type of the employee's structure type is used (usually :guilabel:`Work`). Only
  time types available for working schedules can be selected.
- :guilabel:`Payroll Options`: If the time type allows options, such as :ref:`premium pay
  <payroll/salary_rules/rule-categories>`, the options applied to the hours of this line.


The :icon:`light_mode` :guilabel:`Public Holidays` and :icon:`person` :guilabel:`Employees` smart
buttons of the form show the public holidays that apply to the schedule, and the employees who use
it.

.. tip::
   Public holidays are managed in :menuselection:`Payroll app --> Configuration --> Time Management
   --> Company Holidays`. Refer to the :doc:`../time_off/public_holidays` documentation.

.. image:: working_schedules/new-working-hours.png
   :alt: A fixed working schedule of 40 hours per week, with the optional columns displayed.
.. seealso::
   - :doc:`work_entries`
   - :doc:`contracts`
