:industry_module: sports_club
:knowledge_xmlid: sports_club.welcome_article

.. _industries/sports_club:

=================
Sports facilities
=================

The **Sports Facilities** industry package helps tennis and padel clubs manage court bookings,
memberships and associated prices, equipment sales, bar purchases, and staff schedules in Odoo. It
connects private court sessions and shared social play with the club’s facilities, online presence,
and sales points.

The demonstration database is configured for a tennis and padel club named **The Club**. Despite
operating as a small business, it centralizes court rentals, gear inventory, and cafeteria or bar
operations in a single database. Use its records to configure the facilities, membership benefits,
and counter workflows that match your club's own offer.

.. _industries/sports_club/basics:

Basics
======

The main dashboard provides access to every installed app in the database:

- The **Subscriptions** app: Manage membership plans and their recurring fees.
- The **Contacts** app: Maintain member details, barcodes, and assigned partner levels.
- The **Appointments** app: Configure court resources, availability, and participant capacity.
- The **Website** app and the **eCommerce** app: Present the club, collect inquiries, and sell
  gear or bookable offers online.
- The **Point of Sale** app: Take shop and bar payments using dedicated sessions and membership
  prices.
- The **Planning** app: Schedule bartender, floor, and facility staff shifts.
- The **CRM** app and the **Sales** app: Follow inquiries and prepare group or corporate offers.
- The **Email Marketing** app: Send targeted newsletters and club announcements.

.. note::
   Odoo is fully customizable: you can adjust configuration settings, add free apps to tailor the
   database to your needs, and access your database from a phone using the Odoo mobile app.

.. _industries/sports_club/configure-membership-benefits:

Configure membership benefits
=============================

Create membership packages as recurring products in the **Subscriptions** app. When a customer
purchases a plan, Odoo automatically assigns a specific partner level to their profile in the
**Contacts** app.

Link each membership level to a custom pricelist so the system automatically applies preferential
rates for court bookings, shop products, and bar purchases, or grants year-round free court access
and included sessions. Create multiple membership tiers, such as **Gold**, **Silver**, and
**Junior**, when their pricing rules and perks differ.

Add a unique barcode to each member's contact record so counter and bar staff can scan physical or
digital membership cards for instant identification. Follow subscriptions and their active periods
in the **Subscriptions** app when reviewing active membership benefits.

.. _industries/sports_club/configure-and-book-courts:

Configure and book courts
=========================

.. _industries/sports_club/prepare-appointment-types:

Prepare appointment types
-------------------------

Configure each court resource, its available times, shareability, and participant capacity in the
**Appointments** app according to how players should book it.

The demonstration includes two distinct appointment types to accommodate private and social play:

- **Court Booking** offers 60-minute playing sessions with start times every 30 minutes to maximize
  court turnover and availability. Offered slots depend on existing resource bookings.
- **Friday Night Free Play** offers Friday-evening social sessions where individual players register
  to join open, existing games.

Because courts are configured as shareable resources, multiple players can register for the same
court and time slot until its configured capacity is reached. Configure private sessions to consume
the full court capacity required for exclusive use.

.. _industries/sports_club/take-counter-bookings:

Take counter bookings
---------------------

For a phone request or walk-in, open :menuselection:`Appointments --> Resource Schedule`. Select the
court resource and time slot, add the customer and required booking information, and confirm the
reservation.

Keep the booking record linked to the agreed payment or membership benefit.

.. _industries/sports_club/sell-sports-gear:

Sell sports gear
================

.. _industries/sports_club/online-shop:

Online shop
-----------

Publish sports products in the **eCommerce** app with their images, prices, and categories so
members can browse and buy from home. Configure paid home delivery and free in-club pickup when
both fulfillment routes are offered.

Add optional or accessory products, such as towels and balls, to offer alongside main items like a
racket so the checkout flow suggests relevant add-ons and maximizes order value.

.. _industries/sports_club/club-counter:

Club counter
------------

For immediate, on-the-spot gear purchases before or after a match, open the dedicated shop session
in the **Point of Sale** app. Select the customer to apply their applicable member pricelist, add
their gear, take payment, and issue the receipt.

.. _industries/sports_club/run-the-club-bar:

Run the club bar
================

Launch a second, dedicated **Point of Sale** session specifically for the bar to keep food and
beverage service running efficiently. Organize drinks and food into clear product categories for a
fast-paced checkout screen, oversee bar-specific inventory, and enable all payment methods accepted
at the club.

Select the member or scan their physical or digital membership barcode to immediately apply linked
customer pricing. Use the configured customer-account payment method when purchases should be
charged to a member's tab, and track its open balance and settlement separately from daily cash and
card receipts.

For a kitchen or seated dining area, map out a visual floor plan with tables and configure a
digital Kitchen Display System (KDS) when food orders require preparation tracking between the
floor and the kitchen. Use the **Planning** app to schedule bartender and floor-staff shifts, then
publish the schedule.

.. _industries/sports_club/present-the-facilities-and-follow-inquiries:

Present the facilities, follow inquiries, and engage members
============================================================

Use the **Website** app to present the club, integrate internal policies, showcase equipment, and
display direct booking links without coding. Configure :guilabel:`Contact Us` and custom website
forms so every submission automatically creates a brand-new opportunity in the **CRM** app.

Follow client conversations and next activities in real time in the **CRM** app. From there,
create a tailored quotation in the **Sales** app for a B2B lead, group, or custom request, or launch
a new recurring plan in the **Subscriptions** app for a new member.

Use the **Email Marketing** app to generate newsletters and targeted communications for specific
member audiences, share upcoming club events, and monitor campaign performance.

:doc:`Collect club inquiries through website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

.. seealso::
   :doc:`Configure court-booking resources and availability
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/sports_club/go-further:
.. _industries/sports_club/additional-apps:

Additional apps
===============

Once core operations are running smoothly, expand the toolset to support staff administration,
tournaments, and automated member communication:

- Use the **Accounting** app to automatically log membership, court, shop, and bar payments, close
  POS sessions, and generate tax and financial reports.
- Use the **Payroll** app to process employee salaries with the relevant contracts and payroll
  configuration.
- Use the **Time Off** app to manage employee holiday and leave requests alongside the published
  schedule.
- Use the **Events** app to organize tournaments, leagues, and club gatherings.
- Use the **Email Marketing** app, the **SMS Marketing** app, the **Social Marketing** app, and the
  **Marketing Automation** app to announce club activities and configure automated member follow-up
  campaigns.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
