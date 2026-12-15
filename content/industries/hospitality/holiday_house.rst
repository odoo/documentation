:industry_module: holiday_house
:knowledge_xmlid: holiday_house.welcome_article

.. _industries/holiday_house:

=============
Holiday house
=============

The **Holiday House** industry package helps holiday-house operators manage property reservations,
guest records, seasonal prices, checkout, and housekeeping in Odoo. It connects online and direct
bookings with weekly changeovers, property closures, and preparation before arrival.

Use the package to accept bookings online or by phone, organize weekly changeovers, and block
properties for maintenance or private use. Availability and performance views support planning
across a single house or several properties.

.. _industries/holiday_house/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Holiday House** app: Manage property bookings, arrivals, departures, and housekeeping.
* The **Rental** app and the **Planning** app: Connect stay orders to properties and work schedules.
* The **Website** app and the **eCommerce** app: Present houses and accept online reservations and
  payments.
* The **Contacts** app: Maintain guest and identity information.
* The **Invoicing** app: Bill stays and recorded city-tax quantities.
* The **Surveys** app: Collect guest feedback after checkout.
* The **Dashboards** app: Review occupancy, accommodation revenue, and booking performance.

.. _industries/holiday_house/configure-stay-offers:

Configure stay offers
=====================

.. _industries/holiday_house/seasonal-prices:

Seasonal prices
---------------

Open :menuselection:`Holiday House --> Configuration --> Pricelists` and select the
:guilabel:`Default` pricelist. Review the price rules and the rates available from the same menu.
Set prices for peak season, quieter periods, and other booking dates.

The demonstration includes examples of seasonal increases and discounts.

:doc:`Pricelists <../../applications/sales/sales/products_prices/prices/pricing>`

.. _industries/holiday_house/local-taxes:

Local taxes
-----------

The fiscal localization supplies initial taxes and fiscal positions. When an accommodation offer
needs the same local tax across customer fiscal positions:

1. Open :menuselection:`Invoicing --> Configuration --> Accounting --> Taxes`.
2. Duplicate the offer's tax and name the duplicate to identify its use for stays.
3. Clear the fiscal positions on the duplicate so it is not restricted to selected positions.
4. Apply the duplicate to the stay offer and any other services that need the same tax treatment.

See the :doc:`fiscal-position configuration documentation
<../../applications/finance/accounting/taxes/fiscal_positions>` for how taxes and fiscal positions
interact.

.. _industries/holiday_house/booking-horizon:

Booking horizon
---------------

Use the :guilabel:`Booking Blocker` rule in the :guilabel:`Default` pricelist to close dates beyond
the period available for reservations. Set its zero-price period and enable :guilabel:`Hide Add To
Cart` so those dates cannot be booked through the website.

Add the rule to every applicable pricelist and specify its website. Move the rule's start date
forward when opening the next season.

.. _industries/holiday_house/weekly-changeovers:

Weekly changeovers
------------------

For a weekly rental pattern, such as Saturday-to-Saturday stays, open the **Settings** app and go to
the :guilabel:`Rental` section or search for :guilabel:`Unavailability days`. Select the days on
which pickup and return must be unavailable. For Saturday changeovers, select every day except
Saturday, then save the settings.

.. _industries/holiday_house/property-closures:

Property closures
-----------------

Open :menuselection:`Holiday House --> Configuration --> Leaves` to block houses for maintenance,
private use, or a seasonal closure. Create a leave, select the working schedule used by the stay
resources, and set the closure's start and end dates and times.

Leave the resource unspecified to block all resources using that schedule, or select a particular
house to block only that resource. Alternatively, create a placeholder slot by dragging across the
property's schedule, add the closure reason, and save. Set the times so the property reopens when
intended.

:doc:`Planning <../../applications/services/planning>`

`Booking Engine module reference <https://apps.odoo.com/apps/modules/19.0/booking_engine>`__

.. _industries/holiday_house/manage-reservations:

Manage reservations
===================

.. _industries/holiday_house/online-bookings:

Online bookings
---------------

Guests open the house page on the website, select the stay dates, and proceed to checkout. Configure
the accepted payment methods for the booking flow.

In the demonstration, :guilabel:`Pay with demo` and :guilabel:`Pay` simulate payment. The confirmed
order records the booking. Use :guilabel:`Send message` in the order's chatter for questions before
arrival.

:doc:`Configure booking payments <../../applications/websites/ecommerce/payments>`

.. _industries/holiday_house/phone-and-direct-bookings:

Phone and direct bookings
-------------------------

1. Open the **Holiday House** app schedule and find the house and available dates.
2. Drag across the period on the house's line to create a slot.
3. Click :guilabel:`Create Order` and select or create the customer.
4. Review the stay information and confirm the booking.

To extend a stay, filter the schedule by customer and drag the booking's end to the new departure
date. The list view provides an alternative for bookings outside the current schedule view: open the
record and update its date range. Review availability for the extended period.

:doc:`Rental <../../applications/sales/rental>`

.. _industries/holiday_house/welcome-guests:

Welcome guests
==============

.. _industries/holiday_house/check-in-and-guest-records:

Check-in and guest records
--------------------------

Open the orders in the **Holiday House** app and use :guilabel:`Today` to find arrivals and
departures. Open the arriving guest's order and click :guilabel:`Check in`.

On the :guilabel:`Guests` tab, add the people staying and assign their property resource. These
records support guest tracking and the quantities reviewed at checkout.

.. _industries/holiday_house/identity-details:

Identity details
----------------

Enable the identity-check setting to show whether the configured guest identity fields are complete.
If :guilabel:`Identity Check` is incomplete, open the contact, fill in :guilabel:`Identity`, and
save. Use the **Studio** app to add fields or document images when needed for the guest-record
workflow.

:doc:`Contacts <../../applications/essentials/contacts>`

.. _industries/holiday_house/complete-the-stay:

Complete the stay
=================

.. _industries/holiday_house/check-out-and-city-tax-quantities:

Check-out and city-tax quantities
---------------------------------

Open the order and click :guilabel:`Check out` when guests return the keys. Review the people who
stayed and confirm the city-tax quantity. Set the chargeable quantity for the tax configured on the
stay; the action updates its delivered quantity on the order.

The guest-night calculation uses the nights actually recorded for each guest. For example, two
guests for three nights and one guest for a final night give seven guest-nights: ``2 × 3 + 1 × 1 =
7``. Reopen the quantity widget with :guilabel:`City Tax` if an adjustment is needed.

:doc:`Taxes <../../applications/finance/accounting/taxes>`

.. _industries/holiday_house/final-invoice:

Final invoice
-------------

Click :guilabel:`Invoice` on the guest order and create the full invoice. Review the stay,
quantities, and taxes, then confirm the invoice and register payment. Account for payments already
recorded against the booking.

:doc:`Create and manage guest invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/holiday_house/guest-feedback:

Guest feedback
--------------

In the **Surveys** app, adapt the satisfaction survey. Enable :guilabel:`Automated Survey`, choose
the survey, and set the delay for its email after checkout. Review responses when planning
improvements.

For public reviews, configure portal registration if it suits the business. Guests with a portal
account can sign in, open the house page, and add a star rating and comment in :guilabel:`Customer
Reviews`.

:doc:`Surveys <../../applications/marketing/surveys>`

.. _industries/holiday_house/organize-housekeeping:

Organize housekeeping
=====================

Enable housekeeping in the accommodation settings. Open :menuselection:`Holiday House --> House
Keeping --> Board` to view each property's cleanliness and :menuselection:`Holiday House --> House
Keeping --> Tasks` for the daily work list.

In :menuselection:`Holiday House --> House Keeping --> Planning`, create cleaning shifts and assign
employees. Tasks are created from current stays and assigned to employees with housekeeping shifts.
The assignment balances the offers' cleaning points among staff with the associated housekeeping
role.

Employees use portal access to update task stages. If the housekeeping-approver setting is enabled,
the designated approver checks the property and marks it ready to close the task.

.. _industries/holiday_house/review-occupancy-and-performance:

Review occupancy and performance
================================

Enable the steering feature in the settings. Open :menuselection:`Holiday House --> Steering -->
Occupancy` for booked capacity or :menuselection:`Holiday House --> Steering --> Availability` for
capacity still available. The color-coded Gantt views provide a 500-day planning horizon; click a
slot to see more detail.

Open the :guilabel:`Performance` dashboard in the **Dashboards** app to follow past and future
bookings. Review occupancy, average daily rate, revenue per available accommodation, and booking
pickup.

.. _industries/holiday_house/manage-several-properties:

Manage several properties
=========================

.. _industries/holiday_house/companies-and-staff-access:

Companies and staff access
--------------------------

Open :menuselection:`Settings --> Users & Companies --> Companies` to create companies, or add
branches on a company's :guilabel:`Branches` tab. Use the company selector to work with the relevant
organizations. Company-dependent records follow those selections, and companies can have separate
websites.

Under :menuselection:`Settings --> Users & Companies --> Users`, open an employee's user and set the
allowed companies and branches and the default company in the company-access settings.

:doc:`Companies <../../applications/general/companies>`

:doc:`Websites <../../applications/websites/website/configuration/multi_website>`

.. _industries/holiday_house/shared-and-property-specific-offers:

Shared and property-specific offers
-----------------------------------

An offer without a company or branch is shared across the properties and their websites, with the
same offer-level pricing. Assign a company or branch to an offer when a property needs its own
service or price configuration.

Property-specific offers are available for the assigned organization and its website. The property
resources remain company- and branch-dependent even when the offer is shared.

.. _industries/holiday_house/go-further:
.. _industries/holiday_house/additional-apps:

Additional apps
===============

Local-product sales, outsourced property services, and forms tailored to the houses can support the
work between stays:

* Use the **Point of Sale** app to sell local products and other extras to guests.
* Use the **Purchase** app to manage property supplies and outsourced services.
* Use the **Accounting** app to manage guest payments, supplier bills, and financial reporting.
* Use the **Studio** app to adapt guest records and property workflows.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
