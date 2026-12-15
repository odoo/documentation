:industry_module: beauty_parlor
:knowledge_xmlid: beauty_parlor.welcome_article

.. _industries/beauty_parlor:

=============
Beauty parlor
=============

The **Beauty Parlor** industry package helps beauty salons manage treatment bookings, client
relationships, and front-desk sales in Odoo. It follows a client visit from a phone inquiry or
online appointment through treatment, payment, and follow-up.

Clients can browse services and book online, while the team manages appointments and availability
from the calendar. The front desk handles treatment payments and retail purchases, with gift cards,
loyalty programs, and customer pricing available for different offers. Client information and
appointment follow-up remain linked through the customer relationship tools.

Bookings, schedules, and billing stay connected, giving the team a shared view of each visit and the
relationship that continues afterward.

.. _industries/beauty_parlor/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Appointments** app: Offer online bookings for treatments and configure reminders and upfront
  payment.

* The **CRM** app: Record client inquiries, preferences, and follow-up activities.

* The **Calendar** app: Review appointments, manage available slots, and communicate schedule
  changes.

* The **Sales** app: Manage treatment packages, gift cards, customer pricing, and retail products.

* The **Point of Sale** app: Accept treatment payments and retail purchases at the front desk.

* The **Invoicing** app: Create and manage invoices for treatments and other services.

* The **Contacts** app: Maintain client, supplier, and partner information.

* The **Website** app: Present treatments and give clients access to online booking.

.. _industries/beauty_parlor/manage-appointments:

Manage appointments
===================

Clients can start with a direct inquiry or book a treatment online. The booking settings, CRM
opportunity, and calendar keep the visit and client information connected.

.. _industries/beauty_parlor/booking-and-payment-settings:

Booking and payment settings
----------------------------

In the appointment type settings, configure upfront payment if customers must pay when booking. The
appointment flow also includes email and SMS reminders.

To share a booking link, open the **Appointments** app and click :guilabel:`Share` on the relevant
appointment type. Configure Outlook or Google Calendar synchronization in the **Calendar** app
settings when needed.

.. _industries/beauty_parlor/client-inquiries:

Client inquiries
----------------

For example, Emily calls to ask about a treatment:

1. Open the **CRM** app and create a lead for Emily.
2. Record the contact information and reason for the inquiry.
3. Qualify the requirements and move the lead to :guilabel:`Qualified` in the pipeline.

To create opportunities from incoming email, configure a team email alias in :menuselection:`CRM -->
Configuration --> Sales Teams`.

.. _industries/beauty_parlor/online-bookings-and-calendar:

Online bookings and calendar
----------------------------

A customer, such as Julie, can browse services on the website, including facials, massages, nail
care, and waxing, then select a treatment and book an appointment. In this package, the booking
creates a CRM opportunity with the customer's contact details and selected service.

.. _industries/beauty_parlor/check-and-adjust-the-schedule:

Check and adjust the schedule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Open the **Calendar** app to review the appointment. Move it if needed, notifying the customer, or
cancel it. The **Appointments** app reflects changes to the calendar. Configure booking hours and
availability on the appointment type in the **Appointments** app, and use the **Calendar** app to
review appointments and communicate schedule changes.

.. _industries/beauty_parlor/sell-treatments-and-products:

Sell treatments and products
============================

Use the **Point of Sale** app for front-desk payments and retail purchases, and manage the relevant
invoices in the **Invoicing** app. Loyalty programs, gift cards, and pricelists support customer
offers.

.. _industries/beauty_parlor/point-of-sale:

Point of Sale
-------------

After the treatment, open the **Point of Sale** app, select the service or retail products, and
validate the customer's payment. The **Point of Sale** app supports continued selling during an
internet outage.

.. _industries/beauty_parlor/invoicing:

Invoicing
---------

Open the **Invoicing** app to review and manage invoices. Choose the billing route that fits the
service:

* Schedule automatic invoice posting when the relevant recurrence is configured.
* Require upfront payment on the appointment type.
* Create invoices manually.
* Use the **Subscriptions** app for automatic recurring billing according to the subscription plan.

.. _industries/beauty_parlor/discounts-and-loyalty:

Discounts and loyalty
---------------------

* In :guilabel:`Discount & Loyalty`, create a loyalty card and define its rule. For example, after
  five purchased treatments, the sixth treatment is free.
* In :menuselection:`Sales --> Pricelists`, create prices for a customer group, such as a 10%
  treatment discount for students.
* Create a gift-card product, such as a EUR 50 gift card, and make it available on the website or at
  the front desk. Customers can redeem it for treatments at checkout.

.. _industries/beauty_parlor/client-follow-up:

Client follow-up
================

In the demo workflow, moving Emily's opportunity to :guilabel:`Treatments Completed` sends an email
suggesting another appointment. To adapt this behavior, open the gear menu on a CRM column and
select :guilabel:`Automation`, or configure an automated email on the appointment type.

.. tip::
   **Tips for success**

   * Keep the appointment calendar and available slots up to date.
   * Configure the intended reminders and payment options on each appointment type.
   * Adapt treatment-completion emails to the parlor's follow-up process.

.. seealso::
   - :doc:`Configure appointment types and booking options
     <../../applications/productivity/appointments/appointment_types>`
   - :doc:`Configure discount and loyalty programs
     <../../applications/sales/sales/products_prices/loyalty_discount>`
   - :doc:`Configure gift cards <../../applications/sales/sales/products_prices/ewallets_giftcards>`

.. _industries/beauty_parlor/go-further:
.. _industries/beauty_parlor/additional-apps:

Additional apps
===============

Support salon visits with memberships, staff scheduling, customer campaigns, and stock tracking:

* Use the **Planning** app for staff schedules alongside the online appointment workflow.
* Use the **Subscriptions** app for recurring packages, memberships, and invoices.
* Use the **Accounting** app for financial records and reporting.
* Use the **Email Marketing** app, the **Social Marketing** app, the **SMS Marketing** app, and the
  **Marketing Automation** app for customer communications and automated follow-up.
* Use the **Employees** app for staff records.
* Use the **Inventory** app to track retail products and treatment supplies.
* Use the **Events** app for workshops, beauty events, and promotions.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
