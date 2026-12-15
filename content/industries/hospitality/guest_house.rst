:industry_module: guest_house
:knowledge_xmlid: guest_house.welcome_article

.. _industries/guest_house:

===========
Guest house
===========

The **Guest House** industry package helps guest houses manage room reservations, guest details,
extra services, check-in, checkout, and housekeeping in Odoo. It connects online and reception
bookings with the schedule used to prepare rooms and look after each stay.

Guests can reserve a room online, while the team follows availability, arrivals, and room changes
from the Guest House app. Seasonal prices and property performance views support the business
alongside the daily work of preparing rooms and looking after each stay.

.. _industries/guest_house/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Guest House** app: Manage bookings, arrivals, departures, room availability, and
  housekeeping.
* The **Rental** app and the **Planning** app: Connect stay orders to room resources and staff
  schedules.
* The **Website** app and the **eCommerce** app: Present rooms and accept online bookings and
  payments.
* The **Contacts** app: Maintain guest details and identity information.
* The **Invoicing** app: Bill accommodation, extras, and recorded city-tax quantities.
* The **Surveys** app: Send satisfaction surveys after checkout.
* The **Dashboards** app: Review occupancy, room revenue, and booking performance.

.. _industries/guest_house/configure-accommodation-offers:

Configure accommodation offers
==============================

.. _industries/guest_house/seasonal-prices:

Seasonal prices
---------------

Open :menuselection:`Guest House --> Configuration --> Pricelists` and select the
:guilabel:`Default` pricelist. Review its rules and the rates available from the same menu, then set
the prices for high season, low season, and other booking periods.

The demonstration includes price increases and discounts for selected periods.

:doc:`Pricelists <../../applications/sales/sales/products_prices/prices/pricing>`

.. _industries/guest_house/local-taxes:

Local taxes
-----------

The fiscal localization provides the database's initial taxes and fiscal positions. For an
accommodation offer that must use the same local tax across customer fiscal positions, configure a
dedicated tax:

1. Open :menuselection:`Invoicing --> Configuration --> Accounting --> Taxes`.
2. Duplicate the tax used for the accommodation offer and name it to identify its use for stays.
3. Clear the fiscal positions on the duplicate so its availability is not restricted to those
   positions.
4. Replace the offer's tax with the duplicate. Apply the same approach to other relevant services,
   such as late check-in, when they need that tax treatment.

See the :doc:`fiscal-position configuration documentation
<../../applications/finance/accounting/taxes/fiscal_positions>` for how taxes and fiscal positions
interact.

.. _industries/guest_house/booking-limits:

Booking limits
--------------

Open the :guilabel:`Default` pricelist and configure the :guilabel:`Booking Blocker` rule. Its zero
price, combined with :guilabel:`Hide Add To Cart`, prevents website bookings during the specified
period.

Set the rule's start date to the first date that should remain closed. Add the rule to all
applicable pricelists, specify the website, and move the start date forward when opening the next
booking season.

.. _industries/guest_house/room-closures:

Room closures
-------------

For maintenance, private use, or a seasonal closure, open :menuselection:`Guest House -->
Configuration --> Leaves` and create a leave. Select the working schedule used by the stay
resources, then set the start and end dates and times. With no individual resource selected, the
leave blocks the resources using that schedule.

To close one room, select its resource on the leave. Alternatively, drag across the room's schedule
to create a placeholder slot, add a closure note, and save it. Check the slot's times so the room
becomes available again at the intended time.

:doc:`Planning <../../applications/services/planning>`

`Booking Engine module reference <https://apps.odoo.com/apps/modules/19.0/booking_engine>`__

.. _industries/guest_house/manage-reservations:

Manage reservations
===================

.. _industries/guest_house/online-bookings:

Online bookings
---------------

Open the **Website** app and go to the room pages. Guests select a room, enter the stay dates, click
the booking button, and complete checkout using a configured payment method.

In the demonstration database, :guilabel:`Pay with demo` followed by :guilabel:`Pay` simulates the
payment. The confirmed order records the booking. Use :guilabel:`Send message` in the order's
chatter for guest questions before arrival.

:doc:`Configure booking checkout and payments <../../applications/websites/ecommerce/payments>`

.. _industries/guest_house/reception-bookings:

Reception bookings
------------------

1. Open the **Guest House** app schedule and find an available period.
2. Drag across the room's line to create a booking slot.
3. Click :guilabel:`Create Order`, select or create the customer, and review the stay details.
4. Confirm the order when the booking is agreed.

For a booking with several rooms, save the first order as a draft. Create the next room's slot and
click :guilabel:`Add to last order`. Repeat for the other rooms, then open the rental-order link
from a slot, review the complete order, and confirm it.

:doc:`Rental <../../applications/sales/rental>`

.. _industries/guest_house/changes-to-an-existing-stay:

Changes to an existing stay
---------------------------

Filter the schedule by customer to find the booking. To extend a stay, drag its end to the new
departure date. To change rooms, move the booking to the new room's line.

The list view provides an alternative when the booking is outside the displayed date range: edit its
date range or resource on the record. Review the destination room's availability before changing the
resource.

.. _industries/guest_house/welcome-guests:

Welcome guests
==============

.. _industries/guest_house/check-in:

Check-in
--------

Open the orders in the **Guest House** app and use the :guilabel:`Today` filter to find arrivals and
departures. Open the arriving guest's order and click :guilabel:`Check in`.

On the order's :guilabel:`Guests` tab, add the people staying and assign their room resources. These
records support guest tracking and the stay quantities used at checkout.

.. _industries/guest_house/identity-details:

Identity details
----------------

Enable the identity-check setting to show whether the configured identity fields are complete. If a
guest's :guilabel:`Identity Check` is incomplete, open the contact, fill in the :guilabel:`Identity`
section, and save it.

Use the **Studio** app to add fields or document images if the guest-record workflow requires them.
The check reflects the fields configured in the database.

:doc:`Contacts <../../applications/essentials/contacts>`

.. _industries/guest_house/extra-services:

Extra services
--------------

During the stay, open the rental order and add the requested services. For example, add a *Dinner
Plate* line and update its quantity to match the meals ordered. Save the order so the extras are
included in the checkout billing.

.. _industries/guest_house/complete-the-stay:

Complete the stay
=================

.. _industries/guest_house/check-out-and-city-tax-quantities:

Check-out and city-tax quantities
---------------------------------

Open the guest's order and click :guilabel:`Check out` when the room and keys are returned. Review
the guest count for each room, then confirm the city-tax quantity to update the delivered quantity
on the order. Set the chargeable quantity according to the tax configured for the stay.

The package's guest-night calculation counts the nights each guest stayed. For example, two guests
for three nights followed by one guest for one night give seven guest-nights: ``2 × 3 + 1 × 1 = 7``.

Click :guilabel:`City Tax` on the order to reopen the quantity widget when an adjustment is needed.

:doc:`Taxes <../../applications/finance/accounting/taxes>`

.. _industries/guest_house/final-invoice:

Final invoice
-------------

Click :guilabel:`Invoice` on the order and create the full invoice. Review the accommodation,
extras, and tax quantities, then confirm the invoice and register the guest's payment. Account for
payments already recorded against the booking.

:doc:`Create and manage guest invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/guest_house/guest-feedback:

Guest feedback
--------------

Open the **Surveys** app and adapt the satisfaction survey. Enable :guilabel:`Automated Survey`,
select the survey, and set the email delay after checkout. Review the responses when planning
improvements.

For website reviews, allow portal account registration if that suits the guest house. A guest with a
portal account can sign in, open a room page, and add a star rating and comment in
:guilabel:`Customer Reviews`.

:doc:`Surveys <../../applications/marketing/surveys>`

.. _industries/guest_house/organize-housekeeping:

Organize housekeeping
=====================

Enable housekeeping in the accommodation settings. Open :menuselection:`Guest House --> House
Keeping --> Board` in the **Guest House** app to view room cleanliness, and :menuselection:`Guest
House --> House Keeping --> Tasks` to follow the daily cleaning work.

Under :menuselection:`Guest House --> House Keeping --> Planning`, create housekeeping shifts and
assign employees. The package creates daily tasks from the current stays and assigns them to
employees with housekeeping shifts. The assignments balance the cleaning points configured on stay
offers among employees with the associated role.

Employees open tasks through their portal access and update the stage as work progresses. If the
housekeeping-approver setting is enabled, designated approvers inspect rooms and set them to ready
to close the tasks.

.. _industries/guest_house/review-occupancy-and-performance:

Review occupancy and performance
================================

Enable the steering views in the accommodation settings. Open :menuselection:`Guest House -->
Steering --> Occupancy` to review booked capacity or :menuselection:`Guest House --> Steering -->
Availability` to review capacity still available. The color-coded Gantt views cover a 500-day
planning horizon; click a slot for its details.

Open the **Dashboards** app and select :guilabel:`Performance` to review past and future bookings.
The dashboard includes overall occupancy, average daily rate, revenue per available room, and
booking pickup.

.. _industries/guest_house/manage-several-properties:

Manage several properties
=========================

.. _industries/guest_house/companies-and-branches:

Companies and branches
----------------------

Open :menuselection:`Settings --> Users & Companies --> Companies` to create companies. On a
company, use :guilabel:`Branches` to add branches. Switch the active companies or branches with the
company selector. Company-dependent records follow the selected organizations, and each company can
have its own website.

:doc:`Companies <../../applications/general/companies>`

:doc:`Websites <../../applications/websites/website/configuration/multi_website>`

.. _industries/guest_house/staff-access:

Staff access
------------

Open :menuselection:`Settings --> Users & Companies --> Users` and select the employee's user. In
the roles and company-access settings, choose the allowed companies and branches and the default
company.

.. _industries/guest_house/property-specific-offers:

Property-specific offers
------------------------

Stay offers without an assigned company or branch are shared across properties and their websites.
Their offer-level pricing is also shared.

Assign an offer to a company or branch when it needs property-specific services or prices. The offer
is then available for that organization and its website. Room resources remain company- and
branch-dependent even when the stay offer is shared.

.. _industries/guest_house/go-further:
.. _industries/guest_house/additional-apps:

Additional apps
===============

Reception sales, supplier services, and property-specific forms can support the work around each
guest’s stay:

* Use the **Point of Sale** app to sell local products or services at reception.
* Use the **Purchase** app to order supplies and manage outsourced property services.
* Use the **Accounting** app to manage guest payments, supplier bills, and financial reporting.
* Use the **Studio** app to adapt guest forms and operational workflows to the property.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
