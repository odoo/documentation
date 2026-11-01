===========
Worked time
===========

To compute a payslip, the **Payroll** app needs to know how each employee spent their time during
the pay period, including how many days and hours were worked or spent on paid or unpaid time off.
Each kind of time is identified by a *time type*, such as :guilabel:`Work`, :guilabel:`Public
holiday`, or :guilabel:`Leave without pay`.

Odoo computes this worked time automatically, for every day of the pay period, from the following
sources:

- The employee's :doc:`working schedule <working_schedules>`, as defined on the version of their
  :doc:`employee record <contracts>` valid on that day. Each line of the working schedule has a
  :guilabel:`Work` time type, by default.
- If the employee's work entries are based on their check-ins and check-outs in the **Attendances**
  app (:guilabel:`Attendance Based` is enabled on their employee record), those entries replace the
  working schedule.
- The employee's approved time off from the **Time Off** app. The time type of the time off request
  replaces the scheduled working time it covers.
- The company's public holidays, configured in :menuselection:`Payroll app --> Configuration -->
  Time Management --> Company Holidays`.

Nothing has to be generated or validated; the worked time is recomputed every time a draft payslip
is computed. The result appears at the top of the payslip, as one card per time type, with the
number of days and hours and the corresponding amount (see :ref:`payslips
<payroll/payslips/worked-days>`).

.. note::
   When a time off is approved, refused, or cancelled, or when a version of an employee record is
   modified, the draft payslips covering that period are automatically updated.

.. tip::
   *Time rules* can reclassify part of the worked time, for example to turn the hours worked beyond
   the working schedule into overtime. Time rules are configured in the **Time Off** and
   **Attendances** apps.

.. _payroll/conflicts:
.. _payroll/regenerate-work-entries:
.. _payroll/new-work-entry:

Review and correct worked time
==============================

Before computing payslips, ensure all time off requests for the period are approved or refused. When
:ref:`creating a pay run <payroll/new-pay-run>`, Odoo warns if time off still needs to be reviewed,
or if no time off is recorded for the period.

To check or correct the worked time of a specific employee, open their draft payslip, then click the
:icon:`calendar_today_f` :guilabel:`Calendar` smart button. A calendar loads, showing the employee's
time off and other time entries recorded for them, for the pay period.

To record missing time, such as sick time or extra hours, click the :guilabel:`New` button, then
:guilabel:`New Time Off`. Select the :guilabel:`Time Type`, the dates, and the duration for the
missing entry, then click :guilabel:`Submit Request`.

Payroll and time off managers can select any time type, including working time types such as
:guilabel:`Extra Hours`.

Once the time entry is approved, the payslip is updated with the new worked time.


.. important::
   It is best practice to correct any issues in the relevant app. For example, if the source of the
   error is incorrect attendance records, correct them in the **Attendances** app. If the wrong
   working schedule is set on the employee record, correct the employee record in the **Employees**
   app. Once corrections are made, the worked time is computed again from the corrected data.

   Time off approved *after* the payslip of the period was validated does **not** change that
   payslip. Instead, the time off and the payslip are flagged so that the payslip can be corrected.
   See :doc:`time_off_to_report`.

.. _payroll/work-entry-types:

Time types
==========

*Time types* define how each kind of time is counted and paid. To view a list of all currently
configured time types, navigate to :menuselection:`Payroll app --> Configuration --> Time Management
--> Time Types`, and the *Time Types* dashboard loads.

Odoo provides generic time types, as well as country-specific ones that are installed along with the
:doc:`payroll localization <payroll_localizations>`.

.. tip::
   Group the time types by :guilabel:`Considered as` to group the various time types into those that
   count as :guilabel:`Working Time` and those that count as an :guilabel:`Absence`.

.. image:: work_entries/time-types.png
   :alt: The list of time types, with their display code, code, and description.

.. _payroll/new-work-entry-type:

Create or modify a time type
----------------------------

.. warning::
   The time types created by the payroll localization are used by its corresponding salary rules.
   Modifying them can change the payslip calculations.

   When a preconfigured time type is modified, Odoo stops updating it automatically, and a
   :guilabel:`Reset` button appears on its form to restore the standard configuration. Once restored
   to the original version, Odoo continues to update it.

On the *Time Types* dashboard, click :guilabel:`New` to create a new time type, or open an existing
one to modify it. Configure the following fields in the top part of the form:

- :guilabel:`Name`: The name of the time type, such as `Paid Time Off` or `Work From Home`.
- :guilabel:`Code`: The code used to reference the time type in the salary rules and in exports. Be
  advised, changing the code of an existing time type can break the salary rules that use it.
- :guilabel:`Considered as`: Select :guilabel:`Working Time` or :guilabel:`Absence`.
- :guilabel:`Unit`: Select if the time type is allocated or accrued in :guilabel:`Hours` or
  :guilabel:`Days`. This field only appears if the **Time Off** app is installed.
- :guilabel:`Duration Type`: If the time type is related to time off, select how the employee
  requests the time, either a :guilabel:`Full Day`, :guilabel:`Half-Day`, or :guilabel:`Custom
  Hours`. This field only appears if the **Time Off** app is installed.
- :guilabel:`Availability`: Select :guilabel:`Time Off` if employees can select this time type in
  time off requests, or :guilabel:`Working Schedule` if it can be used in the lines of a
  :doc:`working schedule <working_schedules>`. The :guilabel:`Time Off` option only appears if the
  **Time Off** app is installed.
- :guilabel:`Country`: Select a country to restrict the time type to companies in that country.
  Leave the field empty for all countries.
- :guilabel:`Display Code` and :guilabel:`Color`: The short code (three letters maximum) and the
  color used for the time type on payslips, calendars, etc.
- :guilabel:`Show On Payslip`: Select this checkbox to display the time type on payslips. This field
  only appears for companies located in the United States.

If the :guilabel:`Availability` field is set to :guilabel:`Time Off`, a *Time Off* tab appears.
:doc:`Configure the tab <../time_off/time_off_types>` for the time off type.

Then, configure how the time type is paid in the *Payroll* tab:

- :guilabel:`Pay Rate`: The percentage of the wage paid for this time. For example, `100` for
  standard work or paid time off, `0` for unpaid time off, or `150` for overtime paid at time and a
  half.
- :guilabel:`Display Hours`: Select this checkbox to show the hours, not only the days, of this time
  type on the payslip. This field is hidden for Belgian time types.
- :guilabel:`Rounding Method`: For time types requested in days or half-days, select how partial
  days are rounded on the payslip: to the :guilabel:`Closest` value, :guilabel:`Up`, or
  :guilabel:`Down`.
- :guilabel:`Salary Rule Categories`: The salary rule categories that this time type contributes to.
  The salary rules of the pay structure use these categories to compute the amounts, for example to
  add extra hours to the basic salary.
- :guilabel:`Optional Categories`: Additional categories that HR can add, as options, on time off of
  this type.
- :guilabel:`External`: The code of the time type in a third-party payroll software, used in the
  :ref:`time entries export <payroll/work-entries/export>`.
- :guilabel:`Description`: An explanation of when this time type should be used.

.. image:: work_entries/time-type-form.png
   :alt: The form of a time type, with the Payroll tab.

.. _payroll/work-entries/export:

Export time entries
===================

When payslips are computed by an external payroll provider, the worked time can be exported to a CSV
file. Navigate to :menuselection:`Payroll app --> Employees --> Employees`, and switch to the list
view. Select the employees to export, click :icon:`settings_f` :guilabel:`Actions`, then
:guilabel:`Export Time Entries`, and an *Export Time Entries* pop-up window loads.

In the pop-up window, select the :guilabel:`Month` and :guilabel:`Year` to export, then click
:guilabel:`Export`. The file contains one line per employee, day, and time type, with the
:guilabel:`Code` and :guilabel:`External Code` of the time type, the employee's external code, and
the duration in hours.

.. tip::
   The employee's :guilabel:`External Code` is set in the *Export* section of the *Settings* tab of
   their employee record. The company's :guilabel:`External Code` is set in the *General
   Information* tab of the company form.


.. seealso::
   - :doc:`payslips`
   - :doc:`pay_runs`
   - :doc:`time_off_to_report`
