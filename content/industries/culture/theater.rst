:industry_module: theater
:knowledge_xmlid: theater.welcome_article

.. _industries/theater:

=======
Theater
=======

The **Theater** industry package helps theaters manage performances, ticket sales, audience
communication, patron relationships, and concession sales in Odoo. It connects the season’s program
with bookings and the people preparing each evening.

Use the package to keep patrons, passholders, sponsors, and press contacts with their related
conversations. Event and sales records help the theater follow attendance and revenue across its
shows and concession sales.

.. _industries/theater/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Events** app: Configure performances, ticket types, and attendee registrations.
* The **Point of Sale** app: Take bar and concession payments during performances.
* The **Website** app and the **eCommerce** app: Present the season and sell tickets and other
  theater products online.
* The **Email Marketing** app: Send performance news and invitations to selected audiences.
* The **Accounting** app: Follow ticket, bar, donation, and other financial records.
* The **Contacts** app: Maintain patrons, members, press, and other theater contacts.
* The **CRM** app: Follow passholder, sponsor, donor, and school conversations.

.. note::
   The Odoo mobile app provides access to the database from a phone.

Use a separate `Odoo trial database <http://Odoo.com/trial>`__ for the sample theater workflows.

.. _industries/theater/configure-performances-and-tickets:

Configure performances and tickets
==================================

Create an event in the **Events** app for each performance with its date, time, description, and
cast information. Add ticket types, such as :guilabel:`General Admission`, **Matinee**, and
**Student Rate**, with their prices and quantity limits.

Use event templates for recurring formats, such as youth theater or seasonal openings. Prepare the
website page with images or a trailer, configure confirmations and reminders, and publish the ticket
options. Configure eligible promotion codes when discounts are offered.

Follow registrations in Events. At the door, use :guilabel:`Registration Desk` to scan tickets or
select the attendee and record arrival.

:doc:`Create performances from event templates
<../../applications/marketing/events/event_setup/event_templates>`

.. _industries/theater/publish-the-season-and-online-shop:

Publish the season and online shop
==================================

Use the **Website** app to present upcoming shows, the theater's mission, the team, and earlier
productions. Link to the event calendar and ticket pages. Add QR codes on printed posters or flyers
that link to the relevant booking page.

Publish merchandise, gift cards, and season-pass offers with their configured products and prices.
Keep performance-ticket purchases linked to their Events registrations.

:doc:`Build theater website pages <../../applications/websites/website/web_design/building_blocks>`

.. _industries/theater/run-the-intermission-bar:

Run the intermission bar
========================

Configure a bar the **Point of Sale** app with drinks, snacks, payment methods, and the relevant
product categories. Connect compatible scanning or receipt-printing equipment when needed.

Open the session, add the customer's products, and apply the configured member price or loyalty
benefit where eligible. Take payment and issue the receipt. Follow bar sales separately in the
sales-point reports when reviewing demand for the next performance.

:doc:`Point of Sale <../../applications/sales/point_of_sale>`

.. _industries/theater/follow-passholders-and-sponsors:

Follow passholders and sponsors
===============================

Use the **Contacts** app to maintain the people and organizations related to the theater. Apply tags
such as **Actor**, **Volunteer**, **Donor**, and **Press** for the relevant communication audiences.

Create opportunities in the **CRM** app for passholder onboarding, sponsorship, donations, or school
bookings. Set the appropriate stages, such as :guilabel:`Prospect`, :guilabel:`Confirmed
Passholder`, and :guilabel:`VIP Guest`, and assign activities for the next conversation or
invitation.

Keep the messages and commitments with the relevant records and follow renewal discussions through
planned activities.

:doc:`Record patron and sponsor inquiries <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/theater/send-audience-updates:

Send audience updates
=====================

Prepare newsletters and invitations in the **Email Marketing** app for the selected audience. Share
premieres, cast announcements, booking opportunities, and fundraising news. Follow the mailing's
available opens and clicks.

With the **Social Marketing** app, schedule posts on connected accounts for show announcements and
behind-the-scenes material. With the **Marketing Automation** app, configure the theater's chosen
before- and after-performance campaigns or donor follow-up.

:doc:`Create audience mailing lists <../../applications/marketing/email_marketing/mailing_lists>`

.. _industries/theater/go-further:
.. _industries/theater/additional-apps:

Additional apps
===============

Rehearsal staffing, production equipment, and audience campaigns can support the theater between
performances:

* Use the **Planning** app to coordinate rehearsal, performance, bar, and volunteer shifts.
* Use the **Inventory** app to follow costumes, props, and technical equipment.
* Use the **Employees** app to maintain cast or staff records, roles, and contracts.
* Use the **Payroll** app to process staff pay with the relevant payroll configuration.
* Use the **Social Marketing** app to schedule theater news on connected social accounts.
* Use the **Marketing Automation** app to configure audience and supporter follow-up campaigns.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
