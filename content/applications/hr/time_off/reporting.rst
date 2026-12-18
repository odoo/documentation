=========
Reporting
=========

The **Time Off** app's reporting feature lets managers view team time off by employee, type, or
remaining balances. This allows managers to see :ref:`who is taking time off, how much they have
used <time_off/by-employee>`, :ref:`which types are more commonly used <time_off/by_type>`, and
:ref:`how much each employee still has available <time_off/balance>`.

.. important::
   The *Reporting* menu of the **Time Off** app is **only** available to users with *Officer: Manage
   all requests* or *Administrator* :doc:`access rights <../../general/users/access_rights>` for the
   **Time Off** app. The :ref:`Balance <time_off/balance>` report is **only** available to users
   with *Administrator* access rights.

.. _time_off/by-employee:

By employee
===========

Viewing time off by employee helps managers track usage patterns, monitor remaining balances, ensure
policy compliance, and plan coverage for upcoming absences. To view a list of employee time off
requests, navigate to :menuselection:`Time Off app --> Reporting --> by Employee`.

The default report presents the current year's data in a pivot table, with the months populating the
columns, and the employees, then their time types, populating the rows. The report displays the
various time off taken by each employee, the amount of time off used for each month (the
:guilabel:`Number Of Days`), and the various totals.

.. note::
   All time off is calculated in days, including time types configured to be taken in hours. Odoo
   automatically converts all time off hours into their day equivalent. For example, two hours of
   time off is presented as `0.25` days.

.. image:: reporting/pivot-by-employee.png
   :alt: Report of time off, shown by each employee in a pivot table view.

.. seealso::
   :doc:`Reporting <../../essentials/reporting>`

.. _time_off/by_type:

By type
=======

Viewing company-wide time off by type can help managers determine if employees are using their time
off, which types are used more than others, and can spot any trends. High totals in certain time
types, like sick time off, can indicate health or morale concerns.

To view a graph of all time off, organized by time type, navigate to :menuselection:`Time Off app
--> Reporting --> by Type`. This shows all time off requests and allocations with a status of
*Approved* or *To Approve* in a default bar chart.

Each time type displays three columns of information:

- :guilabel:`Allocation`: This bar indicates the total amount of time off allocated to employees.
- :guilabel:`Time Off`: This bar indicates the amount of time off requested, including both past and
  scheduled future time off, for both approved and pending requests.
- :guilabel:`Balance`: This bar indicates the total balance of unused time off.

.. note::
   If the time type is configured to not require an allocation, the :guilabel:`Allocation` and
   :guilabel:`Balance` columns do *not* appear.

.. image:: reporting/bar-chart.png
   :alt: The various time types in a bar chart.

Hover over a column to view the total :guilabel:`Duration (Days)` and click a bar to view a detailed
list of all the individual records for that bar.

Each request is listed, with the following information displayed: the :guilabel:`Employee`,
:guilabel:`Number of Days`, :guilabel:`Number of Hours`, :guilabel:`Request Type`, :guilabel:`Start
Date`, :guilabel:`End Date`, :guilabel:`Status`, and the :guilabel:`Description`.

The report can be displayed in other ways, as well. Click the corresponding button in the top corner
of the page to view the data in that way. The various options are a :icon:`bar_chart`
:guilabel:`(Graph)` (the default view), :icon:`reorder` :guilabel:`(List)`, or :icon:`oi_view-pivot`
:guilabel:`(Pivot)` table.

When a selection has been made, additional options appear for that particular selection. For more
detailed information on the reports, and their various options, refer to the :doc:`reporting
<../../essentials/reporting>` documentation.

.. _time_off/balance:

Balance
=======

<<<<<<< 7f3c3eb63a01b12cb1a02566d78c3ac14c821e8b
When some time off types have restrictions, such as rollover rules and balance limits, viewing time
off balances can help managers and time off approvers see a high-level overview of time off. If
certain employees have time off that will expire soon, they can be informed and adjust their
||||||| c8dd57d583905834bd10f823d7bb9ab5c983b473
When some time off types have restrictions, such as rollover rules and balance limits, viewing time
off balances can help managers and time off approvers see a high-level overview of time off. If
certain employees have time off that will expire soon, they can be infomred and adjust their
=======
When some time types have restrictions, such as :ref:`carry over rules
<time_off/accrual_plans/carry-over>` and :ref:`balance caps <time_off/accrual_plans/caps>`, viewing
time off balances can help managers and time off approvers see a high-level overview of time off. If
certain employees have time off that will expire soon, they can be informed and adjust their
>>>>>>> 17041391d4968580ffd8316694a86c0df58ae8c8
schedules accordingly.

<<<<<<< 7f3c3eb63a01b12cb1a02566d78c3ac14c821e8b
To view the current time off balance for each employee, navigate to :menuselection:`Time Off app -->
Reporting --> Balance`. The *Balance* report shows each employee's current time off situation in a
default pivot table. The employees populate the rows, while the time off types populate the columns.
||||||| c8dd57d583905834bd10f823d7bb9ab5c983b473
To view all time off balances for the current year, navigate to :menuselection:`Time Off app -->
Reporting --> Balance`. The *Balance* report shows all time off balances in a default pivot table.
The employees populate the rows, while the various time off types populate the columns.
=======
To view all time off balances for the current year, navigate to :menuselection:`Time Off app -->
Reporting --> Balance`. The *Balance* report shows all time off balances in a default pivot table.
The employees populate the rows, while the various time types populate the columns.
>>>>>>> 17041391d4968580ffd8316694a86c0df58ae8c8

<<<<<<< 7f3c3eb63a01b12cb1a02566d78c3ac14c821e8b
Each time off type displays the :guilabel:`Number of Days` and :guilabel:`Number of Hours` for the
following:
||||||| c8dd57d583905834bd10f823d7bb9ab5c983b473
Each time off type displays the :guilabel:`Number of Days` and :guilabel:`Number of Hours` remaining
for the following:
=======
Each time type displays the :guilabel:`Number of Days` and :guilabel:`Number of Hours` remaining for
the following:
>>>>>>> 17041391d4968580ffd8316694a86c0df58ae8c8

- :guilabel:`Allocated`: The total amount of time off currently allocated to the employee for that
  type.
- :guilabel:`Left`: The remaining balance, after deducting any time off taken against that
  allocation.

.. note::
   The *Balance* report always reflects the employee's current situation, not a fixed year. Only
   allocations that are active today are counted, and time off taken is deducted only from the
   allocations it actually overlaps.

.. image:: reporting/balance.png
   :alt: The various time off balances, in a pivot table.
