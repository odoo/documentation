:industry_module: mental_therapy
:knowledge_xmlid: mental_therapy.welcome_article

.. _industries/mental_therapy:

==============
Mental therapy
==============

The **Mental Therapy** industry package helps therapy practices manage inquiries, appointments,
practitioner schedules, session communication, and billing in Odoo. It connects first-visit
arrangements with recurring sessions and the administrative records used by the practice.

Use the package to send booking links, manage recurring sessions, and organize invoices. Internal
notes and optional Knowledge articles provide separate places for the information the practice
records, with access determined by their configured permissions.

.. _industries/mental_therapy/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow new patient or client inquiries and booking activities.
* The **Appointments** app: Offer session types and available booking times.
* The **Calendar** app: Manage practitioner schedules and recurring sessions.
* The **Invoicing** app: Create and follow invoices for sessions and other agreed services.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/mental_therapy/record-an-inquiry:

Record an inquiry
=================

Create an opportunity in the **CRM** app for the person requesting a first session. The
demonstration uses *Emily*, who calls to arrange support. Record the contact and booking information
needed for the practice's intake process, then move the opportunity to :guilabel:`Qualified` when
ready to book.

To collect inquiries by email, configure the alias under :menuselection:`CRM --> Configuration -->
Sales Teams`. Messages sent to that address create opportunities for follow-up.

.. _industries/mental_therapy/arrange-sessions:

Arrange sessions
================

.. _industries/mental_therapy/booking-links-and-reminders:

Booking links and reminders
---------------------------

From the opportunity's chatter, click :guilabel:`Send a message` and select :guilabel:`Book your
next appointment`. The template includes a link to the configured appointment type, where the
recipient chooses an available time.

Configure the appointment's practitioner availability, duration, and booking information. Set
confirmation and reminder emails, and add SMS reminders when the service is configured. Messages
sent through the record and their replies remain in the chatter.

Use the CRM stage's gear menu and :guilabel:`Automation` to configure a booking email when an
opportunity becomes :guilabel:`Qualified`. Appointment-type emails can provide follow-up after a
session when that communication is part of the practice's process.

.. _industries/mental_therapy/recurring-sessions:

Recurring sessions
------------------

For a series of sessions, create a recurring event in the **Calendar** app with the practitioner and
attendee. Set the recurrence and dates to match the agreed schedule. Calendar events used for
availability block those times from the practitioner's online booking options.

.. _industries/mental_therapy/manage-the-schedule:

Manage the schedule
===================

Open the **Calendar** app to follow the booked sessions. Reschedule or cancel an event when needed
and review the attendee notification before sending the update. Add unavailable periods to reflect
the practitioner's working schedule.

Configure Outlook or Google Calendar synchronization in the Calendar settings when an external
calendar is also used.

.. _industries/mental_therapy/record-notes-and-follow-sessions:

Record notes and follow sessions
================================

Use :guilabel:`Log Note` on the contact for internal record notes. Their visibility follows the
access permissions on the contact and related records. :guilabel:`Send message` is a separate action
used to send communication to recipients; review them before sending.

When the **Knowledge** app is used for session notes or plans, create a private article and
configure sharing for the intended readers. Follow the article's access settings when adding or
sharing information. See the :doc:`Knowledge documentation <../../applications/productivity/knowledge>`
for article access and sharing.

Use the contact's :guilabel:`Appointments` smart button to follow its recorded sessions and review
which appointments have been completed.

.. _industries/mental_therapy/manage-session-invoices:

Manage session invoices
=======================

Open the **Invoicing** app to create and follow session invoices. Choose the billing route used by
the practice:

* Create invoices manually for completed or agreed services.
* Configure scheduled posting for invoices that recur according to the billing arrangement.
* Link an appointment type to a service product and online payment for payment during booking.
* Use the **Subscriptions** app for recurring plans with their own invoicing schedule.

.. seealso::
   :doc:`Configure session booking types and availability
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/mental_therapy/go-further:
.. _industries/mental_therapy/additional-apps:

Additional apps
===============

Recurring service plans, the practice's public information, and staff administration can be managed
alongside the appointment schedule:

* Use the **Subscriptions** app to invoice recurring service arrangements.
* Use the **Website** app to present the practice and link to online booking.
* Use the **Knowledge** app to organize reference articles and notes with configured access.
* Use the **Employees** app to maintain practitioner and other staff records.
* Use the **Accounting** app to follow payments and financial records.
* Use the **Email Marketing** app, the **SMS Marketing** app, and the **Social Marketing** app to
  share practice news with selected audiences.
* Use the **Marketing Automation** app to configure the practice’s chosen communication campaigns.
* Use the **Events** app to publish workshops and manage registrations.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Build the practice website <../../applications/websites/website/web_design/building_blocks>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
