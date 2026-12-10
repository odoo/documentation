:industry_module: usage_based_maintenance
:knowledge_xmlid: usage_based_maintenance.welcome_article

=======================
Usage Based Maintenance
=======================

This module replaces static calendar-based scheduling with dynamic, usage-driven maintenance
triggers. By monitoring the "Run-Time" values of each asset, the system automatically generates
maintenance requests once maintenance rule thresholds are reached. It is designed to optimize the
service lifecycle of high-intensity machinery.

.. contents:: On this page
   :local:
   :depth: 2

.. _industries/usage_based_maintenance/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

- **Inventory** app: Manages the physical stock of machines and tools with serial number tracking,
  transfers, run-time meter recordings, and recurring maintenance rules.

- **Quality** app: Enforces post-return inspection checkpoints to verify equipment condition before
  restocking and automatically flags damaged items for corrective maintenance.

- **Planning** app: Centralizes and schedules all technician interventions, preventive and
  corrective maintenance slots, deliveries, installations, and repairs, from one unified calendar.

Define recurring maintenance rules
==================================

| Before triggering automatic servicing, set up the usage intervals (in operating hours) specific to each type of machine.
||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

- Open the **Inventory** app and navigate to Configuration / **Recurring Maintenance Rules**.

- Click New to create a rule, select the relevant Product and enter the desired interval in the
  **Run-Time Increment** (h) field.

.. tip::
   Configure multiple rules for the same product (for instance, routine servicing every 500 h and a
   full overhaul every 2,500 h). Each rule is tracked individually for every serial number
   (Lot/Serial) linked to that product.



.. _industries/usage_based_maintenance/daily-operations:

Record run-time meters during transfers
=======================================

Accurately tracking equipment wear relies on systematically recording run-time meters (Run-Time
Meter) during stock movements (deliveries, returns, or storage transfers).

- From an open transfer (such as a delivery order or rental return in the Operations tab), locate
  the line for the machine.

- Click the **Run-Time** button directly on the operation line to open the Record Run-Time Meter
  popup.

- Review the fields pre-filled automatically (Product, Serial, Date) and enter the current reading
  displayed on the machine's meter in the Run-Time (h) field, and add any relevant notes if needed.

- Click Save to record the reading.

.. admonition:: Automatic increment calculation
   :class: tip alert-tip

   As soon as a previous reading exists, Odoo automatically calculates the hours used since the last
   measurement and displays them in the Run-Time Increment (h) field (this field remains hidden if
   the increment is zero).

.. tip:: Make it a habit to record the meter reading both at pickup/delivery and upon return. This ensures airtight traceability of customer usage and keeps your maintenance thresholds up to date.


View run-time meter history
===========================

- In the **Inventory** app, navigate to Reporting / **Run-Time Meter**.

- Review the complete history of readings by date, product, and serial number, showing both each
  Run-Time Increment (h) and the cumulative Run-Time (h).

- Use the list view or switch to the graph view (in the top-right corner) to analyze how
  intensively the fleet is being used.

.. _industries/usage_based_maintenance/planning:

Automatic maintenance scheduling in Planning
============================================

The **Planning** app centralizes all technical interventions (preventive and corrective
maintenance) as slots ready to be assigned to technicians.

Preventive (recurrent) maintenance based on run-time
----------------------------------------------------

Whenever meter readings are updated, Odoo automatically checks whether any machine has reached its
maintenance threshold:

- For each active maintenance rule and every serial number of the product, Odoo compares the
  machine's current meter reading against the reading recorded when the last maintenance was marked
  Completed.

- If the difference meets or exceeds the rule's threshold (Run-Time Increment (h)), a new slot is
  automatically generated in the **Planning** app with the purple **Recurrent Maintenance** badge.

- The slot automatically links the Serial number and the triggering **Recurring Maintenance Rule**.

.. admonition:: Duplicate prevention
   :class: note alert-primary

   If a maintenance slot is already open (neither completed nor canceled) for a given serial number
   and rule, Odoo does not generate a second slot until the ongoing intervention is closed.

Corrective maintenance triggered by a failed quality check
----------------------------------------------------------

When a machine goes throught a transfer, typically during returns from a rental (following the
two-step return process with inspection before restocking), a quality check is required:

- From the return transfer, click the **Quality Checks** button to inspect the equipment.

- If the machine has a defect or damage and the quality check fails (Fail), Odoo automatically
  triggers a maintenance slot in the **Planning** app marked with the red **Corrective
  Maintenance** badge, linked to the corresponding serial number.

- This ensures the workshop services the machine before it goes back into circulation.

Schedule and complete the intervention
--------------------------------------

- Open the **Planning** app to view all automatically generated slots. By default, they appear in
  Draft status as an Open Shift with the **Technician** role.

- Open a maintenance slot to review its details:

  - The top badge immediately identifies whether it is a **Recurrent Maintenance** or
    **Corrective Maintenance**.

  - The dedicated section displays the Serial number, the **Recurring Maintenance Rule** (when
    applicable), as well as any linked Sales Order, customer details, and the Under Warranty
    checkbox.

- Assign the slot to a technician in the Resources field, set the Date and Allocated Time, then
  click **Plan** to move the slot to Scheduled.

- As the work progresses, update the status to In Progress, and finally to Completed once the
  machine is serviced or repaired.

.. admonition:: Maintenance cycle reset
   :class: tip alert-tip

   Once a recurrent maintenance slot moves to Completed, the machine's current run-time meter
   reading becomes the new baseline for calculating the next maintenance threshold.
