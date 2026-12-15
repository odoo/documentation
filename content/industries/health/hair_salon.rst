:industry_module: hair_salon
:knowledge_xmlid: hair_salon.welcome_article

.. _industries/hair_salon:

==========
Hair salon
==========

The **Hair Salon** industry package helps hair salons manage service bookings, stylist schedules,
front-desk checkout, retail products, and supplies in Odoo. It follows the client’s appointment
through the service performed and products taken home.

Use the package to offer online bookings, present stylists and their specialties, and handle
checkout at the front desk. Appointment breaks and product replenishment support the practical
details of a busy salon day.

.. _industries/hair_salon/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Appointments** app: Book services around stylist availability and service duration.
* The **Point of Sale** app: Charge for salon services and retail products, with gift cards and
  loyalty offers.
* The **Sales** app: Maintain service and product records and their prices.
* The **Inventory** app and the **Purchase** app: Follow retail stock and order professional
  supplies.
* The **Employees** app: Maintain stylist records and work schedules.
* The **Website** app: Present the salon, services, stylists, and online booking options.

.. _industries/hair_salon/prepare-services-and-products:

Prepare services and products
=============================

Open :menuselection:`Sales --> Products` and create the salon's services, such as *Women's Haircut*
and *Hair Coloring*. Define prices and the products used for booking and checkout.

Add retail hair-care products and professional supplies, including shampoos, gels, color tubes, and
developers. Configure inventory tracking for products whose quantities need to be followed, and add
their vendors and purchasing information.

.. _industries/hair_salon/schedule-appointments:

Schedule appointments
=====================

In the **Appointments** app, create appointment types that match the salon services. Set the
duration, available stylists, working hours, and booking questions, then publish the booking page.

Staff can also manage bookings directly in Appointments. Configure confirmation and reminder
messages for upcoming visits.

For services that require payment at booking, link the appointment type to its service product and
configure an online payment method. The booking flow then collects the configured payment.

Use appointment breaks for services with a waiting period. For example, a break during coloring can
release part of the stylist's schedule for another client before the finishing work begins. Set the
active work and break durations to match the service.

.. _industries/hair_salon/present-the-salon-online:

Present the salon online
========================

Use the **Website** app to show the salon's services, portfolio, stylists, and specialties. Link
each booking option to its appointment type so clients can choose a service and available time.

:doc:`Build the salon website pages <../../applications/websites/website/web_design/building_blocks>`

.. _industries/hair_salon/handle-checkout:

Handle checkout
===============

Configure the register and payment methods in the **Point of Sale** app. Open a session, add the
services and retail products, and select the client when applying a loyalty reward or customer
offer. Collect payment using the configured method and complete the order.

Set up loyalty programs, promotions, and gift cards in the product and promotion menus. Include tips
in checkout when the register is configured to accept them. Review the day's sales and reconcile the
register when closing the session.

:doc:`Point of Sale <../../applications/sales/point_of_sale>`

.. _industries/hair_salon/replenish-salon-supplies:

Replenish salon supplies
========================

Review retail and professional stock in the **Inventory** app. Create supplier requests in the
**Purchase** app for products that need replenishment, confirm the agreed orders, and record the
receipts when the supplies arrive.

Use reordering rules for tracked products that need regular replenishment. Keep the rules and vendor
lead times aligned with the salon's usage and expected demand.

.. seealso::
   :doc:`Configure appointment types and availability
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/hair_salon/go-further:
.. _industries/hair_salon/additional-apps:

Additional apps
===============

Stylist shifts, workshops, and client feedback can be managed alongside the appointment book:

* Use the **Planning** app to schedule the stylist team and other salon shifts.
* Use the **Events** app to organize styling workshops and product demonstrations.
* Use the **Surveys** app to collect client feedback and preferences after visits.
* Use the **Email Marketing** app and the **Social Marketing** app to share salon news and service
  offers.
* Use the **eCommerce** app to sell hair-care products online with suitable loyalty promotions.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
