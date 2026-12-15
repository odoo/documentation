:industry_module: hotel
:knowledge_xmlid: hotel.welcome_article

.. _industries/hotel:

=====
Hotel
=====

The **Hotel** industry package helps hotels manage room reservations, reception services, guest
records, additional charges, housekeeping, and billing in Odoo. It connects online room bookings and
a shared availability schedule with staff planning and daily operations.

Guests can reserve a room through the hotel website, while reception teams manage bookings and room
changes from a shared schedule. During a stay, meals, transport, and other services can be added to
the guest's order and settled at checkout. Housekeeping teams can follow room status and daily
cleaning tasks as guests arrive and leave.

From a single property to several hotels, the package keeps bookings, room readiness, and guest
charges in one system. Occupancy and performance views help managers follow the business alongside
everyday guest services.

.. _industries/hotel/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Hotel** app: Manage room bookings, arrivals, departures, guest details, and housekeeping
  from the hotel's menus. The package combines Rental and Planning with hotel-specific features.

* The **Website** app: Present rooms and amenities on the hotel website and provide access to guest
  reviews.

* The **eCommerce** app: Accept online room bookings and payments through the website checkout.

* The **Rental** app: Manage accommodation offers, booking periods, prices, and rental orders.

* The **Planning** app: Schedule rooms and staff shifts, including housekeeping duties linked to
  stays.

* The **Invoicing** app: Bill room charges, additional services, and city-tax quantities recorded at
  checkout.

* The **Contacts** app: Maintain guest contact details and identity information linked to bookings.

* The **Discuss** app: Share maintenance requests and guest needs among staff members.

* The **Point of Sale** app: Sell services at the reception desk, bar, or restaurant, with immediate
  payment or charges settled at checkout.

* The **Surveys** app: Collect guest feedback with a satisfaction survey after checkout.

* The **Dashboards** app: Review occupancy, room revenue, and other hotel performance indicators.

.. _industries/hotel/create-and-manage-accommodation-offers:

Create and manage accommodation offers
======================================

Accommodation offers define the rooms and services available for booking. Configure their prices,
taxes, and booking periods, then use the room schedule to manage availability.

.. _industries/hotel/seasonal-prices:

Seasonal prices
---------------

Use pricelist rules to adjust room prices for high and low seasons or other booking periods.

1. Open the **Hotel** app and go to :menuselection:`Hotel --> Configuration --> Pricelists`.
2. Open the :guilabel:`Default` pricelist and review its existing price rules.
3. Review the rates available from the same menu to see the periods covered by the rules.
4. Adjust the rules to match the hotel's seasonal prices.

The demonstration data includes examples of price increases and discounts for selected periods.

:doc:`Pricelist documentation <../../applications/sales/sales/products_prices/prices/pricing>`

.. _industries/hotel/local-taxes:

Local taxes
-----------

Odoo provides taxes and fiscal positions according to the database's fiscal localization. Some
accommodation offers require a local tax even when the guest has a foreign fiscal position.

.. warning::
   Check the tax configuration before selling accommodation. Apply the following setup when the
   local tax must remain applicable to the stay, regardless of the guest's fiscal position.

1. Open the **Invoicing** app and go to :menuselection:`Invoicing --> Configuration --> Accounting
   --> Taxes`.
2. Duplicate the sales tax used for the accommodation offer. Give the duplicate a name that
   identifies its local use, such as **15% (stay)**.
3. Clear the fiscal positions on the duplicate tax so its use is not restricted to those positions.
4. Replace the tax on the accommodation offer with the duplicate.

.. note::
   The same setup can apply to other products that must retain the local tax, such as late check-in
   services.

:doc:`Fiscal position documentation <../../applications/finance/accounting/taxes/fiscal_positions>`

.. _industries/hotel/booking-limits:

Booking limits
--------------

The package can prevent website bookings beyond the period currently open for reservations.

1. Open :menuselection:`Hotel --> Configuration --> Pricelists` in the **Hotel** app and select the
   :guilabel:`Default` pricelist.
2. Review the :guilabel:`Booking Blocker` rule, which sets the price to zero for its specified
   period.
3. Set the rule's start date to the first date that must remain closed for bookings.

A zero price combined with :guilabel:`Hide Add To Cart` prevents website bookings for the offer.

.. warning::
   Add the :guilabel:`Booking Blocker` rule to every applicable pricelist and specify the website
   for each
   rule. Move the start date forward when opening the next season for bookings.

.. _industries/hotel/room-closures:

Room closures
-------------

Block rooms during maintenance, private use, or a period when the hotel is closed.

.. _industries/hotel/close-several-rooms:

Close several rooms
~~~~~~~~~~~~~~~~~~~

1. Open :menuselection:`Hotel --> Configuration --> Leaves` in the **Hotel** app and create a leave.
2. Select the working schedule used by the accommodation resources.
3. Enter the start and end dates and times, then save.

The leave blocks all resources linked to that working schedule during the selected period.

.. _industries/hotel/close-one-room:

Close one room
~~~~~~~~~~~~~~

Create a leave in :menuselection:`Hotel --> Configuration --> Leaves`, enter the closure period, and
select the specific resource to block.

Alternatively, create a placeholder directly from the schedule:

1. Drag across the closure period on the room's line to create a slot.
2. Add a note explaining the closure and save the slot.

.. warning::
   The placeholder blocks overlapping booking slots for that resource. Check its start and end
   times so the room becomes available again at the intended time.

:doc:`Rental documentation <../../applications/sales/rental>`

:doc:`Planning documentation <../../applications/services/planning>`

`Booking engine <https://apps.odoo.com/apps/modules/19.0/booking_engine>`__

.. _industries/hotel/manage-bookings:

Manage bookings
===============

Accept reservations through the hotel website or create them from the **Hotel** app. The schedule
provides an overview of planned stays and supports changes to rooms and booking periods.

.. _industries/hotel/online-bookings:

Online bookings
---------------

To test a booking from the guest's perspective:

1. Open the website from the **Website** app and go to :guilabel:`Rooms`.
2. Select a room and enter the rental dates.
3. Click the booking button and proceed to checkout.
4. In the demonstration database, click :guilabel:`Pay with demo`, then :guilabel:`Pay` to simulate
   payment.

After payment is confirmed, the room is booked for the selected period.

.. tip::
   Use :guilabel:`Send message` in the booking's chatter to exchange messages with the guest before
   or
   during the stay.

:doc:`Configure booking payments <../../applications/websites/ecommerce/payments>`

.. _industries/hotel/reception-bookings:

Reception bookings
------------------

Create a booking from the schedule when a guest reserves by phone or at the reception desk.

1. Open the **Hotel** app and review the :guilabel:`Schedule` for room availability.
2. Drag across an available period on the room's line to create a slot.
3. Click :guilabel:`Create Order` to open the rental order.
4. Select an existing customer or create a contact, then confirm the booking.

.. _industries/hotel/multiple-rooms:

Multiple rooms
--------------

Add several rooms to the same rental order for a group booking.

1. Create the first booking from the schedule and save the rental order as a draft.

2. Drag across an available period on another room's line to create a second slot.

3. Click :guilabel:`Add to last order` to attach the room to the draft booking.

4. Repeat for any additional rooms.

5. Open one of the added slots and follow its rental-order link.

6. Check the rooms, dates, and customer details, then confirm the booking.

.. _industries/hotel/extend-a-stay:

Extend a stay
-------------

1. Search for the customer's name in the :guilabel:`Schedule`, using the :guilabel:`Customer`
   filter.
2. Drag the end of the booking to the requested departure date.

.. tip::
   Use the list view to change the booking dates when the stay falls outside the period displayed
   in the schedule.

.. _industries/hotel/change-a-room:

Change a room
-------------

Drag a booking to the new room's line in the :guilabel:`Schedule`, for example when upgrading the
room.

.. warning::
   A room can also be changed by updating the resource in the list view. Check the new room's
   availability before saving to prevent overlapping bookings.

.. _industries/hotel/manage-guest-stays:

Manage guest stays
==================

Use the **Hotel** app to record arrivals and maintain the guest information associated with each
stay.

.. _industries/hotel/check-guests-in:

Check guests in
---------------

1. Open the orders menu in the **Hotel** app.
2. Select :guilabel:`Today` in the search bar to find arrivals and departures for the day.
3. Open the arriving guest's order.
4. Click :guilabel:`Check in` to record the arrival.

The search bar also supports other filters when looking for a specific booking.

.. _industries/hotel/guest-records:

Guest records
-------------

Keep the guest list and identity details up to date for each booking.

.. _industries/hotel/guest-attendance:

Guest attendance
~~~~~~~~~~~~~~~~

1. Open the :guilabel:`Guests` tab on the rental order.
2. Add every guest staying under the booking.
3. Assign each guest to a room resource.

The guest list supports attendance records where these are required and identifies the occupants of
each room.

.. _industries/hotel/identity-information:

Identity information
~~~~~~~~~~~~~~~~~~~~

The :guilabel:`Identity Check` indicator shows whether the configured guest information is complete.
If information is missing, open the guest's contact, complete the :guilabel:`Identity` section, and
save.

.. note::
   The **Studio** app can add fields to the identity section, including an identity-document image
   field. Keep the form focused on the information required for the hotel's guest records.

:doc:`Contacts documentation <../../applications/essentials/contacts>`

.. _industries/hotel/sell-additional-services:

Sell additional services
========================

Record meals, airport transfers, and other services on the guest's rental order or through The
**Point of Sale** app. The package also supports additional facilities, such as a gym or spa,
alongside accommodation.

.. _industries/hotel/rental-orders:

Rental orders
-------------

1. Open the guest's rental order from the **Hotel** app during the stay.
2. Add a service line, such as **Dinner Tray** or **Airport Shuttle**.
3. Set the quantity requested by the guest and save the order.

These services are included in the guest's charges at the end of the stay.

.. _industries/hotel/reception-sales:

Reception sales
---------------

As an alternative, open the :guilabel:`Front Desk` register in the **Point of Sale** app, select the
guest, and add the requested services. Use the customer account payment option to defer payment
until checkout.

.. _industries/hotel/bar-and-restaurant-sales:

Bar and restaurant sales
------------------------

1. Open the **Point of Sale** app and select a register, such as **Bar**.
2. Add products to the order and send it to the preparation display.
3. Serve the products, then open the order from its table or the order list when the guest requests
   the bill.
4. Select the guest as the customer and take immediate payment, or associate the stay resource to
   defer payment until checkout.
5. For payment at checkout, select the :guilabel:`Checkout` payment method and validate the order.

The deferred charge is recorded against the guest's stay and can be collected at checkout.

.. warning::
   Configure the resources available for payment at checkout in the point-of-sale payment methods.
   Close the point-of-sale session before changing this configuration.

:doc:`Point of Sale documentation <../../applications/sales/point_of_sale>`

:doc:`Preparation display documentation <../../applications/sales/point_of_sale/extra/preparation>`

.. _industries/hotel/manage-housekeeping:

Manage housekeeping
===================

Use the hotel's housekeeping menus to follow room cleanliness, organize cleaning tasks, and assign
staff shifts.

1. Open :menuselection:`Hotel --> House Keeping --> Board` from the **Hotel** app to review the
   cleanliness status of the room resources.
2. Open :menuselection:`Hotel --> House Keeping --> Tasks` to review the day's cleaning tasks.
3. Open :menuselection:`Hotel --> House Keeping --> Planning` to create housekeeping shifts and
   assign employees.
4. Housekeeping staff open their tasks through the portal and update the task stage as work
   progresses.

.. note::
   Housekeeping tasks are created daily according to current stays and assigned to employees with
   housekeeping shifts. Assignment balances the cleaning points defined on accommodation offers
   among employees assigned to the corresponding housekeeping role.

.. note::
   When the housekeeping approver setting is enabled, designated approvers inspect the rooms and
   mark them as ready to close the cleaning tasks.

.. _industries/hotel/manage-checkout-and-billing:

Manage checkout and billing
===========================

At departure, record checkout, review the stay and additional charges, then invoice the guest.

.. _industries/hotel/checkout-and-city-tax:

Checkout and city tax
---------------------

1. Open the guest's order in the **Hotel** app.
2. Click :guilabel:`Check out` when the guest returns the keys.
3. Review the number of guests who stayed in each room and adjust it if needed.
4. Confirm the city-tax quantity to update the delivered quantity on the order.

.. note::
   The package calculates the city-tax quantity from the nights actually spent by each guest.
   For example, two guests staying for three nights and one guest staying for an additional night
   produce a quantity of seven: ``2 × 3 + 1 × 1 = 7``.

Click :guilabel:`City Tax` on the order to reopen the calculation and adjust the delivered quantity.

:doc:`Tax documentation <../../applications/finance/accounting/taxes>`

.. _industries/hotel/invoicing-and-payment:

Invoicing and payment
---------------------

1. Review the order after checkout and create an invoice from it.
2. If the guest has point-of-sale charges on the customer account, review the outstanding amount
   displayed on the order.
3. Click :guilabel:`Settle PoS Orders` to add the associated order lines.
4. Check the invoice and confirm it.
5. Collect payment using the payment terminal and record the invoice as paid.
6. Send the invoice to the guest.

:doc:`Create and manage guest invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/hotel/guest-follow-up:

Guest follow-up
===============

Collect reviews and survey responses after a stay to identify improvements to the guest experience.

.. _industries/hotel/online-reviews:

Online reviews
--------------

To test the website review flow:

1. Open the hotel's website in a private browser tab and create a portal account.
2. Sign in with the portal account.
3. Open a room page and scroll to :guilabel:`Customer Reviews`.
4. Select a star rating, enter a comment, and submit the review.

.. _industries/hotel/satisfaction-surveys:

Satisfaction surveys
--------------------

1. Open the **Surveys** app and select the customer satisfaction survey.
2. Create an alternative survey if a different set of questions is needed.
3. Select the survey in the :guilabel:`Automated Survey` settings.
4. Set the email delay to determine when the survey is sent after checkout.

Review the survey results regularly to identify recurring feedback about the hotel's services.

:doc:`Survey documentation <../../applications/marketing/surveys>`

.. _industries/hotel/monitor-hotel-performance:

Monitor hotel performance
=========================

The :guilabel:`Steering` menu provides occupancy and availability views with a 500-day horizon.
Enable the corresponding setting to use these views when planning room sales and reviewing
availability.

.. _industries/hotel/occupancy:

Occupancy
---------

1. Open :menuselection:`Hotel --> Steering --> Occupancy` in the **Hotel** app.
2. Review the color-coded Gantt chart to compare room occupancy across the displayed periods.
3. Click a slot to inspect its details.

.. _industries/hotel/availability:

Availability
------------

1. Open :menuselection:`Hotel --> Steering --> Availability` in the **Hotel** app.
2. Review the color-coded Gantt chart to identify remaining room availability.
3. Click a slot to inspect its details.

Use the available capacity when reviewing seasonal prices and upcoming reservations.

.. _industries/hotel/performance-dashboard:

Performance dashboard
---------------------

Open the **Dashboards** app and select the :guilabel:`Performance` dashboard. It brings together
past and future booking performance, including overall occupancy, average daily rate, revenue per
available room, and booking pickup.

.. _industries/hotel/manage-multiple-properties:

Manage multiple properties
==========================

Use companies or branches to manage several hotels in the same database.

.. _industries/hotel/companies-and-branches:

Companies and branches
----------------------

1. Open the **Settings** app and go to :menuselection:`Settings --> Users & Companies -->
   Companies`.
2. Create a company for an additional business, or open an existing company and add properties under
   :guilabel:`Branches`.
3. Switch between companies and branches using the company selector at the top-right of the screen.

The selected companies and branches determine the records available in the current view. Accounting
and other company-dependent information remain associated with the appropriate company.

.. note::
   Each company can have its own website.

.. _industries/hotel/staff-access:

Staff access
------------

Limit access to the properties where each staff member works.

1. Open the **Settings** app and go to :menuselection:`Settings --> Users & Companies --> Users`.
2. Select the staff member's user record.
3. In :guilabel:`Roles`, select the companies and branches the user can access and set the default
   company.

.. _industries/hotel/accommodation-offers-across-properties:

Accommodation offers across properties
--------------------------------------

Room resources belong to their respective companies and branches. Accommodation offers can either be
shared across properties or assigned to a specific company or branch.

.. _industries/hotel/shared-offers:

Shared offers
~~~~~~~~~~~~~

Leave the company and branch unset on an accommodation offer to share it across properties. This is
the default setup, which makes the offer available to all companies, branches, and their websites.

.. note::
   Shared offers use the same pricing defined on the accommodation offer.

.. _industries/hotel/property-specific-offers:

Property-specific offers
~~~~~~~~~~~~~~~~~~~~~~~~

Assign a company or branch to an accommodation offer when the services or prices differ by property.
The offer is then available only to that company or branch and its website.

This setup lets property managers adjust their own accommodation offers without changing those used
at other properties.

:doc:`Company documentation <../../applications/general/companies>`

:doc:`Multiple website documentation <../../applications/websites/website/configuration/multi_website>`

.. tip::
   **Tips for success**

   * Review room availability before changing a booking's resource.
   * Keep guest attendance and identity records complete before checkout.
   * Match city-tax quantities to the nights actually spent by each guest.
   * Update booking-blocker dates when opening a new season for reservations.
   * Review room readiness and survey feedback as part of daily hotel operations.

.. _industries/hotel/go-further:
.. _industries/hotel/additional-apps:

Additional apps
===============

Coordinate hotel staff, supplier orders, and financial reporting alongside room bookings:

* Use the **Planning** app to organize other employee schedules alongside housekeeping shifts.
* Use the **Accounting** app to manage financial records and reporting.
* Use the **Studio** app to adapt forms and workflows to the hotel's requirements.
* Use the **Purchase** app to manage suppliers and outsourced services.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
