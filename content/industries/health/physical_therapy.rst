:industry_module: physical_therapy
:knowledge_xmlid: physical_therapy.welcome_article

.. _industries/physical_therapy:

================
Physical therapy
================

The **Physical Therapy** industry package helps physical therapy practices manage patient inquiries,
practitioner schedules, appointments, recurring sessions, and billing in Odoo. It connects first
consultations and series of visits with the administrative records and fees for the agreed services.

Use the package to share booking links and organize recurring sessions. Internal notes and optional
reference articles can support the practice's record keeping, with visibility set by the access
permissions on those records.

.. _industries/physical_therapy/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow patient inquiries and arrange the first appointment.
* The **Appointments** app: Offer consultation types and available online booking times.
* The **Calendar** app: Manage practitioner appointments and recurring sessions.
* The **Invoicing** app: Create and follow invoices for agreed services.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/physical_therapy/record-a-patient-inquiry:

Record a patient inquiry
========================

Create an opportunity in the **CRM** app for a new patient and enter the contact and appointment
information needed by the practice. The demonstration uses **Emily**, who calls to request a first
consultation. Move the opportunity to :guilabel:`Qualified` when ready to arrange it.

For inquiries received by email, configure an alias under :menuselection:`CRM --> Configuration -->
Sales Teams`. Messages sent to the alias create opportunities for follow-up.

.. _industries/physical_therapy/arrange-appointments:

Arrange appointments
====================

.. _industries/physical_therapy/send-a-booking-link:

Send a booking link
-------------------

From the opportunity's chatter, click :guilabel:`Send a message`, select :guilabel:`Book your next
appointment`, and send the template to the patient. Its booking link opens the configured
appointment type, where the patient selects an available time.

Set the appointment type's practitioner, duration, availability, and booking information. Configure
confirmation and reminder messages; SMS reminders require the corresponding service configuration.
Messages sent through the record and their replies remain in the chatter.

To send the invitation on qualification, use the CRM stage's gear menu and :guilabel:`Automation` to
configure the booking email. Appointment-type communications can provide follow-up after a session
when that is part of the practice's process.

.. _industries/physical_therapy/schedule-recurring-sessions:

Schedule recurring sessions
---------------------------

For an agreed series, such as 10 sessions, create a recurring event in the **Calendar** app with the
practitioner and patient. Set the recurrence and dates to match their schedule. Calendar events used
for practitioner availability block those times from online appointment choices.

.. _industries/physical_therapy/manage-the-schedule:

Manage the schedule
===================

Open the **Calendar** app to follow booked sessions. Reschedule or cancel an event when necessary
and review the attendee notification before sending the change. Record unavailable periods so the
practitioner's booking schedule reflects their working time.

Configure Google or Outlook synchronization when a practitioner also uses an external calendar.

.. _industries/physical_therapy/record-notes-and-follow-sessions:

Record notes and follow sessions
================================

Use :guilabel:`Log Note` on the patient's contact for internal notes. Their visibility follows the
access permissions on the contact and related records. :guilabel:`Send message` sends communication
to recipients; review those recipients before sending.

With the **Knowledge** app installed, a dedicated article can organize session notes and plans.
Configure its access for the intended readers before sharing it. See the :doc:`Knowledge
documentation <../../applications/productivity/knowledge>` for article access and sharing.

Use the contact's :guilabel:`Appointments` smart button to follow recorded sessions and review which
appointments have been completed.

.. _industries/physical_therapy/manage-session-billing:

Manage session billing
======================

Choose the billing route that matches the practice's services:

* Create session invoices manually in the **Invoicing** app.
* Configure scheduled posting for invoices that repeat according to the billing arrangement.
* Link an appointment type to a service product and online payment for payment during booking.
* Use the **Subscriptions** app for recurring service plans with their own billing schedule.

For an agreed advance, create a fixed or percentage down-payment invoice from the sales order.
Deduct that advance when preparing the final invoice. A down payment records part of the order's
charge; any billing to a separate insurer or other payer needs its own agreed billing records.

.. seealso::
   :doc:`Configure consultation types and availability
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/physical_therapy/go-further:
.. _industries/physical_therapy/additional-apps:

Additional apps
===============

Recurring plans, the practice's public information, and staff administration can be managed
alongside the appointment schedule:

* Use the **Subscriptions** app to invoice recurring service arrangements.
* Use the **Website** app to present the practice and link to session booking.
* Use the **Knowledge** app to organize notes and reference articles with configured access.
* Use the **Employees** app to maintain practitioner and other staff records.
* Use the **Accounting** app to follow payments and financial reporting.
* Use the **Marketing Automation** app, the **Email Marketing** app, the **Social Marketing** app,
  and the **SMS Marketing** app to organize the practice’s chosen communication campaigns.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Build the practice website <../../applications/websites/website/web_design/building_blocks>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
