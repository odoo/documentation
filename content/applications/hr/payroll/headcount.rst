================
Headcount report
================

The *Headcount* report lists the employees under contract on a specific date or during a specific
time period, along with their department, job position, and wage. Saved headcount reports allow for
comparison between different periods of time.

Create a headcount report
=========================

To create a new headcount report, navigate to :menuselection:`Employees app --> Reporting -->
Headcount`. Click :guilabel:`New`, and configure the following fields:

- :guilabel:`Company`: The company of the report. This field only appears in multi-company
  databases.
- :guilabel:`From`: The start date of the report. The current date populates this field by default.
- :guilabel:`To`: The end date of the report. Leave it empty to create a headcount report for the
  :guilabel:`From` date only.

The name of the report is generated automatically, in the format `Headcount for (Company) from
(date) to (date)`, or `Headcount for (Company) on the (date)` when the :guilabel:`To` field is
empty, and can be modified.

Next, click :guilabel:`Populate` to generate the report. The :icon:`group_f` :guilabel:`Employees`
smart button displays the number of employees in the report. Click :guilabel:`Populate` again to
update the report, for example after a change in employee records.

.. image:: headcount/new-headcount.png
   :alt: A headcount report for September 2026.

View all headcount reports
==========================

To view all saved headcount reports, navigate to :menuselection:`Employees app --> Reporting -->
Headcount`. Each line displays the name of the report, the user who created it, the date of the last
update, and the number of employees.

View employees in a headcount
-----------------------------

Click the :icon:`group_f` :guilabel:`Employees` smart button of a headcount report to view its
employees in a list, grouped by :guilabel:`Department`. Click a department to expand it.

- :guilabel:`Employee`: The employee's full name.
- :guilabel:`Department`: The department of the employee.
- :guilabel:`Job Title`: The job position of the employee.
- :guilabel:`Employer Cost`: The cost of the employee for the company. This column only appears if
  the **Salary Configurator** module is installed.
- :guilabel:`Wage On Payroll`: The wage of the employee on payroll.

The :guilabel:`Employee Type` and :guilabel:`Working Rate` columns can be added with the
:icon:`tune` :guilabel:`(Optional columns)` icon.

.. image:: headcount/employee-list.png
   :alt: The employees of a headcount report.
