:industry_module: spa_resort
:knowledge_xmlid: spa_resort.welcome_article

.. _industries/spa_resort:

==========
Spa resort
==========

The **Spa Resort** industry package helps spas and wellness resorts manage entrance passes,
treatment bookings, rooms, therapist schedules, reception payments, and supplies in Odoo. It
supports day visits, gift cards, and group arrangements through online and counter sales.

Use the package to offer day passes, treatments, gift cards, and group arrangements. Staff planning
and supply records support the reception and treatment work alongside online and counter sales.

.. _industries/spa_resort/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Appointments** app: Offer spa entry and treatments with configured duration and capacity.
* The **Point of Sale** app: Take reception payments for services and retail products.
* The **Sales** app: Prepare group and private-event quotations.
* The **Website** app and the **eCommerce** app: Present spa services, booking options, and
  gift-card offers.
* The **Planning** app: Schedule reception, therapist, and support shifts.
* The **Inventory** app: Follow retail products and supplies used by the spa.
* The **Purchase** app: Order products and outsourced services from vendors.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/spa_resort/configure-spa-services-and-booking:

Configure spa services and booking
==================================

Create appointment types for each bookable offer. The examples include **Day Pass - Serenity
Escape**, **Golden Age Retreat (65+)**, **Student Wellness Break**, and treatments such as
**Relaxing Massage**, **Deep Tissue**, and **Radiance Facial**.

Set the duration, available times, and capacity. Assign the appropriate therapists, rooms, or
spa-area resources, and configure confirmation messages and reminders.

Link the appointment type to its service product for the configured booking-payment workflow. Set
guest-category prices and promotional rules on the relevant products and pricelists. Use the
matching customer or website pricing configuration for the offer sold.

.. _industries/spa_resort/prepare-passes-gift-cards-and-promotions:

Prepare passes, gift cards, and promotions
==========================================

Configure the rules, eligible services, and sales channels for each program:

* **10-Day Wellness Pass**: define the prepaid entry allowance and the reward used for a spa
  booking. Each redeemed entry uses the configured allowance; subsequent visits use the applicable
  price after the allowance is exhausted.
* **EUR 50 Gift Card**: configure the gift-card product and eligible redemption channels. The
  configured purchase workflow sends its unique code to the recipient.
* **Bongo** or **Vivabox** vouchers: create or import the codes used by the spa and set the discount
  and eligible entry or treatment products.
* **WELLNESS10**: set a promotion code for a 10% discount with the relevant conditions and eligible
  services.

Review the applicable program and remaining balance when accepting a code at checkout.

.. _industries/spa_resort/sell-spa-services:

Sell spa services
=================

.. _industries/spa_resort/online-bookings:

Online bookings
---------------

Present the spa's entrance options, treatments, and gift cards on the website. Link to the
configured appointment types and enable the payment provider used for booking or product sales.

Guests select an available time and complete the configured booking and payment process. Follow the
appointment and its associated sale records together.

.. _industries/spa_resort/reception-payments:

Reception payments
------------------

Open the reception the **Point of Sale** app session. Add the entrance or service products, any
bathrobe or slipper hire charges, and retail items such as cosmetics.

Select the customer when a linked booking, gift card, or loyalty allowance is used. Review any
existing order or payment before taking an additional charge. Apply eligible codes, take payment
using an enabled method, and print or email the receipt.

.. _industries/spa_resort/group-and-private-offers:

Group and private offers
------------------------

Create a quotation in the **Sales** app for a corporate wellness day, retreat, or private event. Add
the entrances, treatments, and extras with the agreed price and terms. Send the quotation and
confirm it after acceptance.

Reserve the required appointment resources and arrange the staff schedule separately where the
quotation's products do not create those bookings.

.. _industries/spa_resort/cafe-or-bar-service:

Café or bar service
-------------------

If the resort serves refreshments, configure an additional restaurant sales point in The **Point of
Sale** app with its menu, floor plan, and preparation options. Follow those orders and payments
separately from reception services.

.. _industries/spa_resort/schedule-reception-and-support-staff:

Schedule reception and support staff
====================================

Set the operating hours, such as 8 a.m. to 8 p.m., and define roles for **Front Desk**,
:guilabel:`Therapist`, and **Event Support**. Assign the roles and availability to the relevant
staff.

Create shifts in the **Planning** app and use :guilabel:`Auto Plan` to assign eligible staff. Review
coverage for busy periods and publish the schedule. Staff receive their assignments through the
planning portal or email. Update and republish assignments when the schedule changes.

.. _industries/spa_resort/purchase-supplies-and-follow-stock:

Purchase supplies and follow stock
==================================

Configure stock tracking for retail products and the spa supplies that need counts, such as oils,
creams, bathrobes, and slippers. Record receipts, sales, and internal usage through the configured
inventory process. Service bookings alone do not record every supply consumed in a treatment.

Set reordering rules for routinely stocked supplies. In the **Purchase** app, create requests for
products or services, review prices and arrival dates, and confirm the agreed order. Validate
receipts for goods and follow vendor bills. Outsourced services, such as cleaning, use their service
purchasing and billing records.

.. seealso::
   - :doc:`Configure treatment booking types and resources
     <../../applications/productivity/appointments/appointment_types>`
   - :doc:`Configure discount and loyalty programs
     <../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/spa_resort/go-further:
.. _industries/spa_resort/additional-apps:

Additional apps
===============

Equipment upkeep, special events, and financial records can support the work between spa bookings:

* Use the **Maintenance** app to schedule upkeep for saunas, treatment tables, pools, and other
  equipment.
* Use the **Events** app to manage workshop, wellness-weekend, and retreat registrations.
* Use the **Accounting** app to follow spa payments, vendor bills, and reconciliation.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
