.. _payroll/l10n_be/dimona:

======
Dimona
======

.. |ONSS| replace:: :abbr:`ONSS (National Social Security Office)`
.. |NISS| replace:: :abbr:`NISS (social security identification number)`

The *Dimona* (*Déclaration immédiate / Onmiddellijke aangifte*) is the immediate declaration of
employment. All employers, in the public and private sectors, must electronically notify the |ONSS|
of the start and end of each employment relationship (Royal Decree of November 5, 2002). Failing to
declare an employee can lead to criminal penalties (article 181 of the Social Penal Code) and to a
solidarity contribution.

Key concepts
============

- *Employer-worker relationship*: The link between the employer and a worker, identified by the
  worker's national number (|NISS|). It starts with the first employment of the worker and ends with
  the last one.
- *Dimona period*: Each entry declaration opens a period, identified by a period number. The
  following declarations (exit, update, cancellation) refer to this period. Several periods can
  follow one another within the same relationship.
- *Declaration types*:

  - *Dimona In*: The start of an employment, at the latest when the worker starts working.
  - *Dimona Out*: The end of an employment, at the latest on the first working day after its end.
  - *Dimona Update*: A change of the declared data (start date, end date, planned hours of a
    student).
  - *Dimona Cancel*: The cancellation of a declaration, for example when the worker never started.

- *Dimona category*: The type of worker declared (for example, *Other*, *Student*, *Flexi-job*,
  *Apprentice*). Some categories have specific rules: a student declaration requires the number of
  planned hours, and the declaration of a one-day flexi-job contract includes its working hours.
- *Notification*: The answer of the |ONSS|, which accepts the declaration (with or without warnings)
  or refuses it. The employer has five working days to contest the data of an accepted declaration.

For the complete rules, refer to the `Dimona instructions of the social security
<https://www.socialsecurity.be/site_fr/employer/applics/dimona/index.htm>`_.

Configuration
=============

The Dimona uses the following data:

- The :guilabel:`ONSS Registration Number` in the :ref:`company data
  <payroll/l10n_be/configuration/company>`.
- On the employee form: the name, :guilabel:`Sex`, date of birth, private address (with a house
  number), and the :guilabel:`NISS` (national number). For a foreign employee without a :abbr:`NISS
  (national number)`, the birth place, birth country, and nationality are also required.
- The :guilabel:`Contract` start and end dates, and the :guilabel:`Joint Committee`.
- The :guilabel:`DIMONA Category`, defined on the :ref:`employee type
  <payroll/l10n_be/configuration/employee-types>` of the employee.
- For a student with an hourly wage, the :guilabel:`Student Planned Hours`, displayed next to the
  wage.
- For a one-day flexi-job contract, the :guilabel:`Contract Times` (start and end time of the work).

To send the declarations from Odoo, also configure the :ref:`ONSS certificate
<payroll/l10n_be/onss-configuration>`. Without it, you file the declarations on the social security
portal, and Odoo keeps track of the ones to do.

Declare an employee
===================

Odoo determines which declaration each employee needs:

- *Dimona In*: When a contract start date is set or changed, and no entry was declared for it.
- *Dimona Update*: When the declared start or end date, or the planned hours of a student, change.
- *Dimona Out*: When the departure of an employee is registered.
- *Dimona Cancel*: When a declared contract is archived.

The status of the employee is displayed as a badge at the top of the employee form:
:guilabel:`Dimona To Do`, :guilabel:`In Progress` (waiting for the answer of the |ONSS|),
:guilabel:`Dimona` (accepted), or :guilabel:`Dimona Issue` (refused or missing data). When a
declaration is needed, the :guilabel:`Send Dimona` button appears at the top of the employee form.

.. image:: dimona/employee-dimona-to-do.png
   :alt: The Send Dimona button and the Dimona To Do badge on an employee form.

Automatic declaration
---------------------

When the |ONSS| certificate is configured, the declaration is sent automatically through the |ONSS|
API when the employee is saved. If some data is missing, the badge becomes :guilabel:`Dimona Issue`
and the list of problems is posted in the chatter of the employee. After fixing the data, click
:guilabel:`Send Dimona`.

The answers of the ONSS are posted in the chatter of the employee (accepted, accepted with warnings,
refused, or waiting for the identification of the worker). The *Belgian Payroll: Check DIMONA*
scheduled action retrieves them every day, together with the relationships and periods known by the
ONSS.

Manual declaration
------------------

To declare an employee without an |ONSS| certificate:

#. Click :guilabel:`Send Dimona`. A pop-up window explains the declaration to make, with a link to
   the social security portal.
#. File the declaration on the portal.
#. To mark the declaration as done in Odoo, click :guilabel:`Dimona Submitted`.

.. image:: dimona/manual-dimona.png
   :alt: The dialog of a manual Dimona entry declaration.

.. tip::
   The :guilabel:`Dimona to open`, :guilabel:`Dimona to update`, and :guilabel:`Dimona to cancel`
   filters of the employee list show the employees whose declaration must be made. The **Payroll**
   app dashboard also displays warnings for the missing Dimona declarations, for the payslips of
   employees without a Dimona period, and for the Dimona periods that do not match the employee
   records.

Other declarations
------------------

To declare an entry, exit, an update, or a cancellation for any employee, go to
:menuselection:`Payroll app --> Reporting --> Belgium --> DIMONA`. In the *Manage DIMONA* pop-up
window:

#. Select the :guilabel:`Employee` and their :guilabel:`Employee Record`.
#. Select the :guilabel:`Declaration Type`: :guilabel:`Register employee entrance`,
   :guilabel:`Register employee departure`, :guilabel:`Update employee information`, or
   :guilabel:`Cancel employee declaration`.
#. (optional) To declare a foreign worker who does not have a Belgian national number yet, select
   the :guilabel:`Employee Without NISS` checkbox.
#. Click :guilabel:`Submit Declaration`.

Without an |ONSS| certificate, this menu only explains how to declare manually. Use the
:guilabel:`Send Dimona` button on the employee form instead.

Follow up on the declarations
=============================

The following menus list the data exchanged with the ONSS:

- :menuselection:`Payroll app --> Reporting --> Belgium --> Dimona Declarations`: Each declaration
  sent, with its :guilabel:`Declaration ID`, the employee, the :guilabel:`Version` (employee
  record), the dates, the :guilabel:`Declaration Type`, the :guilabel:`Period`, and the
  :guilabel:`State` (:guilabel:`Accepted`, :guilabel:`Accepted with Warnings`, :guilabel:`Refused`,
  or :guilabel:`Waiting Sigedis`).
- :menuselection:`Payroll app --> Reporting --> Belgium --> Dimona Periods`: The Dimona periods,
  with their dates and their declarations.
- :menuselection:`Payroll app --> Reporting --> Belgium --> Dimona Relations`: The employer-worker
  relationships, identified by the |NISS| of the worker, with their periods. The
  :icon:`contact_page_f` :guilabel:`Dimona Relation` smart button on the employee form opens the
  relationship of the employee.

.. image:: dimona/dimona-declarations.png
   :alt: The list of the Dimona declarations.

.. note::
   When the :guilabel:`Dimona Environment` setting is :guilabel:`Sandbox`, nothing is sent to the
   |ONSS|. The :guilabel:`Check Dimona` button of the employee form opens the answer of the |ONSS| as
   JSON data. Edit it to simulate an accepted or a refused declaration, then click :guilabel:`Apply
   Response`.
