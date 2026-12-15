:industry_module: public_institution
:knowledge_xmlid: public_institution.welcome_article

.. _industries/public_institution:

==================
Public institution
==================

The **Public Institution** industry package helps city halls and municipal institutions manage
resident requests, service appointments, public-facility bookings, community events, and council
follow-up in Odoo. It connects municipal services with the staff, records, and decisions needed to
carry them out.

Use the package to publish municipal information, organize community events, and manage hall
bookings. Shared records and configured portal access help residents and staff follow the requests
and documents relevant to them.

.. _industries/public_institution/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Helpdesk** app: Follow resident service requests and their assigned work.
* The **Appointments** app: Offer meetings and service appointments with municipal staff.
* The **Website** app: Publish services, booking information, and municipal news through its blog
  feature.
* The **Sign** app: Request signatures on forms and internal approval documents.
* The **Rental** app: Follow community hall, field, and equipment reservations.
* The **Events** app: Organize local fairs, public meetings, and workshops.
* The **Surveys** app: Collect feedback on municipal projects and services.
* The **Project** app: Organize council agenda items and administrative follow-up.
* The **Documents** app: Organize signed forms and other municipal files.
* The **Invoicing** app: Invoice paid bookings and follow payments.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/public_institution/follow-resident-service-requests:

Follow resident service requests
================================

Configure a reporting form on the municipal website to create tickets in the **Helpdesk** app. Ask
for the request details and allow an attachment where a photograph helps describe the issue, such as
a broken streetlight or missed collection.

Open the ticket, categorize it for the relevant department, and assign the responsible team. Use
internal notes and scheduled activities to record the next action and deadline.

Move the ticket through the institution's stages, such as :guilabel:`In Progress` and
:guilabel:`Resolved`. Configure stage email templates when residents should receive updates. Keep
the correspondence in the ticket's chatter so another staff member can continue the conversation.

.. _industries/public_institution/offer-service-appointments:

Offer service appointments
==========================

Create appointment types in the **Appointments** app for the services offered. Examples include **ID
Renewal (15 mins)** and **Urban Planning Consultation (45 mins)**. Set their duration, responsible
staff, availability, and booking questions.

Share the appointment page through the website. Residents choose an available time and receive the
configured confirmation and calendar invitation. Set reminders, such as an email 24 hours before the
meeting, and configure SMS when that channel is used.

Use staff calendars for availability and preparation. For longer meetings, share an appointment link
with the intended resident and the appropriate available periods.

.. _industries/public_institution/provide-resident-portal-access:

Provide resident portal access
==============================

Grant portal access to the relevant contacts and configure which records they can see. Residents can
follow their shared Helpdesk tickets and payment records through the available portal pages.

Share selected project records when residents should follow a municipal initiative. Give access to
the intended files or signed documents through their configured sharing or portal options. Review
the record permissions and sharing recipients when preparing access; creating a document alone does
not make every file available in a resident's portal.

Use the related record's chatter for official messages so staff can follow the communication when an
assigned colleague is away.

.. _industries/public_institution/collect-signatures-on-forms:

Collect signatures on forms
===========================

Prepare reusable the **Sign** app templates for the forms the institution uses, such as permit
requests, parking applications, or petitions. Add the required fields and assign the signer roles.

Send a request to the resident by email. Signers complete it from the signing link, and the signed
document and signature record remain available in Sign. Use the same process for the institution's
internal document approvals.

Store the completed files in the **Documents** app and share them with the intended recipients.
Configure automated filing where the institution needs signed files placed in a particular folder.

.. _industries/public_institution/manage-public-facility-bookings:

Manage public facility bookings
===============================

Present halls, sports fields, and equipment on the website with images, capacities, prices, and
terms of use. Configure their rental products and available quantities in the **Rental** app.

Prepare a rental order with the requested dates and review availability before confirmation. Use the
**Sign** app for the rental agreement when acceptance of a separate document is required. Keep that
request linked to the booking records and follow it before finalizing the reservation.

For a paid booking, create its invoice according to the product's invoicing policy. Review and send
it to the resident. A configured online payment provider allows payment through the invoice or
portal link. Follow the reservation and any maintenance work associated with the facility.

.. _industries/public_institution/organize-events-and-consultations:

Organize events and consultations
=================================

Create community events in the **Events** app, such as the summer fair or a public meeting. Set
ticket types, capacity, and free or paid registration, then publish the event's website page.

Use the **Surveys** app for feedback on a new park, planning proposal, or local service. Share the
survey link with the intended audience. Review and aggregate the results before publishing a summary
that excludes individual respondent details.

Prepare municipal newsletters in the **Email Marketing** app for the selected subscriber audience.
Use event and survey contact information according to the mailing subscriptions and audience
settings configured by the institution.

.. _industries/public_institution/follow-council-decisions:

Follow council decisions
========================

Create a project for the council's meeting period. Add each agenda item as a task with the
supporting information and documents.

Record the discussion and decision in the task description or the institution's notes. If a decision
requires work, assign the task to a staff member and set a deadline. Use the Kanban or Gantt view to
follow the administrative work that remains.

Reuse templates for recurring agenda formats and publish the approved minutes through the municipal
website when they are ready to share.

.. _industries/public_institution/publish-municipal-news:

Publish municipal news
======================

Use the blog feature in the **Website** app to publish announcements, road closures, community
updates, and approved meeting minutes or financial reports. Add clear titles and categories so
residents can find earlier posts.

Link published announcements from the institution's social channels. Keep the publication date and
relevant deadlines visible when a notice concerns a temporary closure or upcoming action.

.. seealso::
   - :doc:`Configure service appointment types
     <../../applications/productivity/appointments/appointment_types>`
   - :doc:`Request signatures on forms <../../applications/productivity/sign/request_signatures>`

.. _industries/public_institution/go-further:
.. _industries/public_institution/additional-apps:

Additional apps
===============

Budget records, staff administration, and public communication can support the work behind municipal
services:

* Use the **Accounting** app to follow municipal income, supplier payments, budgets, and financial
  reporting.
* Use the **Employees** app to maintain staff records, departmental assignments, skills, and
  training.
* Use the **Payroll** app to process staff pay with the relevant contracts and payroll
  configuration.
* Use the **Email Marketing** app to send municipal newsletters to the selected subscriber audience.
* Use the **Social Marketing** app to schedule official announcements on connected social accounts.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
