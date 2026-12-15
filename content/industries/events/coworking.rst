:industry_module: coworking
:knowledge_xmlid: coworking.welcome_article

.. _industries/coworking:

=========
Coworking
=========

The **Coworking** industry package helps coworking spaces manage day passes, memberships, private
offices, meeting-room bookings, and community activities in Odoo. It connects these offers with
member communication and the staff who keep the space running.

The team can follow inquiries, sell passes and subscriptions, and apply member prices when a
customer books online. Community events and support requests remain connected to the same customer
records, while staff schedules cover reception, cleaning, and event support.

.. _industries/coworking/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow prospective members, tour requests, and private-office inquiries.
* The **Sales** app: Quote workspace services and configure passes, membership products, and price
  lists.
* The **Subscriptions** app: Manage recurring memberships, renewals, and subscription billing.
* The **Appointments** app: Offer tours, trial visits, and workspace bookings.
* The **Website** app: Present the space and provide online booking and member pages.
* The **Events** app: Publish community events and manage attendance and tickets.
* The **Email Marketing** app: Send member updates and targeted event invitations.
* The **Helpdesk** app: Follow issues reported by members.
* The **Planning** app: Schedule reception, cleaning, and event staff.

.. _industries/coworking/set-up-workspace-offers:

Set up workspace offers
=======================

Create products for the services offered by the space. The demonstration catalog includes **Business
Address**, **One Day Pass**, **10 Day Pass**, and **Monthly Unlimited**.

.. _industries/coworking/membership-prices:

Membership prices
-----------------

1. Create a membership price list in the **Sales** app.
2. Configure its benefits. The unlimited-membership example gives a 100% discount on day passes, 20%
   on meeting rooms, and 10% on event spaces.
3. Set the membership product's type to :guilabel:`Service – Membership / Partnership`.
4. Link the product to its :guilabel:`Membership Level` and associate the level with the price list.

Purchasing the configured product assigns the membership level. Its price list then applies to the
member's bookings, including a day pass priced at €0 under the unlimited plan.

.. _industries/coworking/recurring-memberships:

Recurring memberships
---------------------

Use the **Subscriptions** app for recurring membership charges and renewals. Define the billing
plan, start date, and cancellation conditions for each offer. An end date closes the subscription at
the agreed time; portal cancellation is available when configured.

Create a separate annual-prepayment offer when the space provides a discount for a yearly plan.

.. _industries/coworking/day-pass-cards:

Day-pass cards
--------------

In :guilabel:`Discount & Loyalty`, configure the **10 Day Coworking Card** as a loyalty card. The
demonstration program grants 10 points for the purchase, with one point providing a 100% discount on
one day pass. After the points are used, the regular price applies unless another pass or membership
benefit is available.

.. _industries/coworking/follow-inquiries-and-confirm-bookings:

Follow inquiries and confirm bookings
=====================================

Use the website's membership contact form to create opportunities in the **CRM** app. Configured
tour and trial-desk appointments can also create opportunities for follow-up.

Record calls and notes, schedule activities, and use tags such as **Day Pass** or **Private Office**
to distinguish interests. Prepare a quotation from the opportunity for a membership, meeting room,
private office, or custom service.

Confirm the accepted order to start the configured subscription or booking workflow. Review the
recurring invoice settings to determine whether invoices are generated and sent automatically, and
configure the available payment methods, such as credit card or bank transfer.

.. _industries/coworking/communicate-with-members:

Communicate with members
========================

Use the **Email Marketing** app for operational updates, event invitations, and messages to
prospective members. Filter recipients by groups such as members, prospects, or event attendees, and
use available customer information to personalize the message.

Schedule campaigns and review opens and clicks to follow their reach. For service issues such as
Wi-Fi or coffee-machine problems, provide a **Helpdesk** app form on the website and assign the
resulting tickets to the responsible team.

.. _industries/coworking/organize-community-events:

Organize community events
=========================

Create networking sessions, workshops, and skills events in the **Events** app. Set the dates,
ticket types, registration capacity, and any repeated sessions. Publish public events or share the
event link with the intended audience.

For pages intended for members, open :menuselection:`Website --> Pages`, find :guilabel:`Visible
for` under :guilabel:`Visibility`, and select the :guilabel:`Members` group. Review page and
booking-option visibility together; sharing a link alone does not limit access to its recipients.

.. _industries/coworking/schedule-staff-coverage:

Schedule staff coverage
=======================

1. Define the space's opening hours, such as Monday through Friday from 8 a.m. to 8 p.m.
2. Create roles in the **Planning** app, such as **Front Desk**, **Cleaning**, and **Event
   Support**.
3. Assign the relevant roles to employees and set their availability.
4. Use :guilabel:`Auto Plan` where configured, then review coverage and overlaps.
5. Share the schedule through the employee portal or email.

Move shifts when coverage needs change and notify the affected staff.

.. seealso::
   - :doc:`Configure booking types and availability
     <../../applications/productivity/appointments/appointment_types>`
   - :ref:`Create member email campaigns <email_marketing/create-mailing>`
   - :doc:`Configure staff roles and shifts <../../applications/services/planning>`

.. _industries/coworking/go-further:
.. _industries/coworking/additional-apps:

Additional apps
===============

Private-office rentals, equipment upkeep, visitor arrivals, and community outreach can support the
space:

* Use the **Rental** app to manage private offices and other resources offered under rental
  agreements.
* Use the **Accounting** app to reconcile membership payments and follow operating expenses.
* Use the **Social Marketing** app to share community news and promote events.
* Use the **Maintenance** app to organize servicing for printers, coffee machines, and shared
  equipment.
* Use the **Frontdesk** app to welcome visitors and manage check-in at reception.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
