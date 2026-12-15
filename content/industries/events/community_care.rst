:industry_module: community_care
:knowledge_xmlid: community_care.welcome_article

.. _industries/community_care:

==============
Community care
==============

The **Community Care** industry package helps community care homes manage resident admissions,
contact records, staff schedules, handovers, and resident contributions in Odoo. It keeps daily
observations and the documents associated with each stay available to the care team.

The **Residents** app connects profiles with documents and notes, while the **Planning** app and
employee records support round-the-clock staffing. The **Dashboards** app summarizes overnight stays
and demographic information for reporting, and the **Invoicing** app handles resident contributions.
These tools give care teams a shared record of the administrative work around each stay, from
admission through departure.

.. _industries/community_care/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Residents** app: Follow resident admissions, stays, and transitions from a dedicated
  workspace.
* The **Contacts** app: Maintain resident, guardian, family, and professional contact details.
* The **Planning** app: Organize staff coverage throughout the day and night.
* The **Documents** app: Store placement documents, school reports, and care plans.
* The **Timesheets** app: Record care activities and administrative work for operational reporting.
* The **Calendar** app: Schedule appointments and family visits with reminders.
* The **Employees** app: Maintain staff roles, certifications, and training records.
* The **Time Off** app: Manage staff leave alongside planned coverage.
* The **Knowledge** app: Prepare daily observations, handover notes, and report templates.
* The **Project** app: Follow longer-term resident goals and facility tasks.
* The **Dashboards** app: Review overnight stays and demographic reporting.
* The **Invoicing** app: Record receipts and invoices for resident contributions.

.. _industries/community_care/manage-resident-admissions:

Manage resident admissions
==========================

Open :guilabel:`Residents` to review current residents and create a profile for a new admission.
Complete details such as :guilabel:`Nicknames`, :guilabel:`Primary Languages`, and :guilabel:`Date
of Birth`.

Link the resident's family, responsible social workers, general practitioner, and other relevant
contacts. File the admission documents in the **Documents** app, prepare notes in the **Knowledge**
app, and schedule the first appointments in the **Calendar** app.

Use the resident's smart buttons to open the associated documents and notes. In the Residents
configuration menu, define shortcut patterns using resident identifiers for frequently used external
portals.

.. _industries/community_care/organize-round-the-clock-staffing:

Organize round-the-clock staffing
=================================

Use the **Planning** app to review day and night coverage in the Gantt view. Create shift templates
for recurring assignments and review staff availability before publishing the schedule.

Staff absences from the **Time Off** app appear alongside the planning information, helping identify
gaps that need a replacement. Keep certifications and training records current in the **Employees**
app when reviewing staff assignments.

Use the **Timesheets** app to record hours against care activities or administrative tasks. The
resulting entries help managers compare direct-care time with other work.

.. _industries/community_care/maintain-handovers-and-resident-notes:

Maintain handovers and resident notes
=====================================

Use the **Knowledge** app articles for daily observations and shift handovers. A shared template
helps staff record information consistently between shifts.

Prepare reusable articles for documents such as **School Reports** and **Life Goal Plans**. Open
meeting notes from the resident profile's smart button to keep the discussion connected to the
individual.

Document longer-term **Life Paths** and goals agreed between residents and mentors. Follow the
associated milestones through the **Project** app.

.. _industries/community_care/report-overnight-stays-and-demographics:

Report overnight stays and demographics
=======================================

Use the **Dashboards** app to review monthly stays and longer-term demographic information. The
overnight report produces a named list for the previous month, prorating stays to the reporting
period and including residents whose departure date is still empty.

.. _industries/community_care/annual-reporting:

Annual reporting
----------------

Review the available charts for:

* Household status at admission.
* Referral sources.
* Admission and departure reasons.
* The ten most frequent countries of origin.
* Age groups: 0–3, 4–11, 12–17, 18–25, 26–59, and 60+.

The age groups are calculated at the beginning of the observed period. This keeps the reported age
consistent with the historical period being reviewed.

.. _industries/community_care/historical-periods:

Historical periods
------------------

Open the spreadsheet behind the dashboard and switch its mode from :guilabel:`Automatic` to
:guilabel:`Manual`. Enter historical dates to recalculate the report for that period, for example
when reviewing funding records from six months earlier.

.. _industries/community_care/invoice-resident-contributions:

Invoice resident contributions
==============================

Use the **Invoicing** app to issue receipts or monthly invoices based on the resident's actual
overnight stays. The **Nightly Resident Contribution** service product holds the configured nightly
rate and supports generating the contribution lines.

Assign contribution revenue to a separate income account when it needs to be reported apart from
institutional grants, public subsidies, or donations.

.. important::
   Review the contribution product's configured 0% or exempt tax against the applicable rules
   before using it for live billing.

.. tip::
   **Tips for success**

   * Group resident records in Kanban by age or status for an overview of current admissions.
   * Use color tags to highlight allergy or medication information in resident records.
   * Use a shared template in the **Knowledge** app for handovers between shifts.
   * Review folder permissions in the **Documents** app so access matches each staff member's
     responsibilities.

.. seealso::
   - :doc:`Configure staff roles and shifts <../../applications/services/planning>`
   - :doc:`Create and manage customer invoices
     <../../applications/finance/accounting/customer_invoices>`

.. _industries/community_care/go-further:
.. _industries/community_care/additional-apps:

Additional apps
===============

Facility supplies, placement approvals, and repairs can be followed alongside resident
administration:

* Use the **Purchase** app to manage suppliers, requests for quotation, and orders for the home.
* Use the **Accounting** app to prepare financial reports and follow funding and contribution
  accounts.
* Use the **Sign** app to collect signatures on placement documents and approvals.
* Use the **Maintenance** app to organize facility and equipment repairs.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
