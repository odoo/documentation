:industry_module: team_sports_club
:knowledge_xmlid: team_sports_club.welcome_article

.. _industries/team_sports_club:

================
Team sports club
================

The **Team Sports Club** industry package helps team sports clubs manage player rosters, season
contributions, sponsors, matches, facility use, and merchandise in Odoo. It connects teams and
supporters with the committee work and activities funding the club.

Use the package to request player contributions, arrange trials, sell tickets and merchandise, and
coordinate field use. The website provides a place for team information, registration, and the
club's upcoming events.

.. _industries/team_sports_club/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Teams** app: Maintain squads, player assignments, positions, and contribution requests.
* The **CRM** app: Follow sponsor discussions and their next activities.
* The **Events** app: Organize match tickets, tournaments, and recurring training registrations.
* The **Point of Sale** app: Take bar and merchandise payments at club events.
* The **Planning** app: Coordinate internal field, court, and staff assignments.
* The **Sales** app: Prepare sponsorship offers and player-contribution orders.
* The **Invoicing** app: Invoice the agreed fees and follow payments.
* The **Appointments** app: Arrange player trials, meetings, and configured facility bookings.
* The **Project** app: Organize recruitment and event-preparation work.
* The **Website** app and the **eCommerce** app: Present teams and sell merchandise and event
  tickets online.

Use a separate `Odoo trial database <http://Odoo.com/trial>`__ for the sample club workflows.

.. _industries/team_sports_club/maintain-teams-and-request-contributions:

Maintain teams and request contributions
========================================

Create teams in :guilabel:`Teams` for the club's age groups or playing levels. Assign players,
record their positions, and update the roster when the squad changes.

Configure the team pricelist for its annual contribution prices. Select the players who should
receive a request and click :guilabel:`Request Contribution`. Choose the contribution product and
the tag for the relevant period, then generate the sales orders.

Follow those orders and their payments with the season's contribution records.

.. _industries/team_sports_club/follow-sponsors-and-prepare-offers:

Follow sponsors and prepare offers
==================================

Create a sponsor opportunity in the **CRM** app, record the proposed arrangement, and assign the
responsible committee member. Move it through outreach, negotiation, and the agreed deal stages. Use
activities for calls, meetings, and renewal follow-up.

Prepare a quotation in the **Sales** app with the chosen sponsorship package, such as **Platinum**,
**Gold**, or **Silver**. Reuse templates for recurring offers, send the proposal, and confirm it
after agreement. Keep signed sponsorship documents with the related records.

:doc:`Record sponsor inquiries <../../applications/sales/crm/acquire_leads/email_manual>`

:doc:`Prepare sponsorship quotation templates
<../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/team_sports_club/organize-matches-and-training-registrations:

Organize matches and training registrations
===========================================

Create an event in the **Events** app for a match, tournament, or fundraiser. Set the ticket types,
prices, capacity, and communications, then publish the event page.

Sell tickets online or through the configured counter ticket workflow. Follow registrations and use
the event's registration desk to record arrival.

For recurring training or matches, select :guilabel:`Multiple Slots` and use its slot-calendar smart
button to prepare the session dates. Share registration options so players can enroll in the
relevant sessions.

:doc:`Configure recurring event slots
<../../applications/marketing/events/attendee_experience/multi_slots>`

.. _industries/team_sports_club/coordinate-fields-courts-and-staff:

Coordinate fields, courts, and staff
====================================

Use the **Planning** app to allocate facility resources and staff to the club's internal schedule.
Review field or court assignments for overlapping use before publishing the relevant schedule.

For a public or member self-service booking link, configure the facility as a resource in The
**Appointments** app with its availability and capacity. Share that appointment's booking page.
Planning's staff schedule remains the place for internal assignments.

:doc:`Planning <../../applications/services/planning>`

.. _industries/team_sports_club/run-the-bar-and-merchandise-counter:

Run the bar and merchandise counter
===================================

Configure the **Point of Sale** app for the bar or shop and add drinks, snacks, jerseys, and other
products. Enable the payment methods used by the club, such as cash or a connected card terminal.

Open the session, add the customer's products, and take payment. Issue the receipt and follow sales
separately for the relevant sales point. Configure inventory tracking and replenishment when bar or
merchandise stock needs quantity-based management.

:doc:`Point of Sale <../../applications/sales/point_of_sale>`

.. _industries/team_sports_club/recruit-players-and-arrange-trials:

Recruit players and arrange trials
==================================

Create appointment types for trials, interviews, or introductory training in the **Appointments**
app. Set their available times and responsible staff, then share the booking links with applicants.

Use the **Project** app for the recruitment stages, documents, communication, and evaluation tasks.
Reuse an evaluation structure for comparable recruitment rounds and configure the access needed by
the staff following each applicant.

:doc:`Configure trials and facility appointments
<../../applications/productivity/appointments/appointment_types>`

:doc:`Prepare evaluation project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/team_sports_club/follow-invoices-and-payments:

Follow invoices and payments
============================

Create invoices for eligible sponsorship and contribution orders according to their product
policies. Review the customer and lines, confirm and send the invoice, then follow payment status.

Use the Point of Sale or online ticket workflow for its existing payments and requested invoices.
Review those records before issuing another invoice for the same sale.

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/team_sports_club/present-the-club-online:

Present the club online
=======================

Use the **Website** app to present the club's history, mission, teams, coaches, and upcoming
calendar. Link event registration and the forms used for next-season enrollment or camps.

Publish merchandise in the **eCommerce** app. Prepare bundled offers, such as a season pass with a
team kit, using the appropriate products and ticket configuration. Add newsletter signup and match
updates for supporters.

:doc:`Build club website pages <../../applications/websites/website/web_design/building_blocks>`

.. _industries/team_sports_club/go-further:
.. _industries/team_sports_club/additional-apps:

Additional apps
===============

Recurring fees, fan communication, and signed agreements can support the club between matches and
seasons:

* Use the **Subscriptions** app to manage recurring membership or other service fees.
* Use the **Marketing Automation** app to configure follow-up campaigns for fans and sponsors.
* Use the **SMS Marketing** app to send selected match updates and ticket announcements.
* Use the **Sign** app to request signatures on sponsor and supplier agreements.
* Use the **Inventory** app to follow bar and merchandise stock and configure replenishment.
* Use the **Dashboards** app to review contribution and sponsorship revenue, ticket sales,
  recruitment, and bookings.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
