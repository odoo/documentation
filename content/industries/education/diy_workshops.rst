:industry_module: diy_workshops
:knowledge_xmlid: diy_workshops.welcome_article

.. _industries/diy_workshops:

=============
DIY workshops
=============

The **DIY Workshops** industry package helps creative studios manage class schedules, online
registration, passes, private-group inquiries, and materials purchasing in Odoo. It supports
activities such as sewing, woodworking, pottery, painting, and jewelry making.

The team can publish individual classes or repeated sessions, sell class passes and membership
offers, and follow requests for private groups. Supplier orders support the materials needed for
each workshop, while customer records and invoices keep bookings and payments together.

.. _industries/diy_workshops/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Events** app: Schedule creative workshops and manage tickets, capacity, and attendance.
* The **Website** app: Present workshops and accept registrations and online payments.
* The **Sales** app: Quote private classes and configure passes, membership products, and price
  lists.
* The **CRM** app: Follow inquiries about group sessions and custom workshops.
* The **Purchase** app: Order tools, creative supplies, and workshop materials.
* The **Invoicing** app: Follow customer invoices and payments.

.. _industries/diy_workshops/set-up-classes-and-passes:

Set up classes and passes
=========================

Create products for the workshop offers, such as **Pottery for Beginners**, **Wooden Shelf**, **5
Class Sewing**, **DIY Essentials**, or **Unlimited DIY Studio Access**.

.. _industries/diy_workshops/membership-offers:

Membership offers
-----------------

To provide membership prices, set the product type to :guilabel:`Service – Membership`, link its
:guilabel:`Membership Level`, and associate that level with a price list. The configured membership
benefits apply to the customer's online bookings after purchasing the membership product.

Create the price rules for the offer before publishing it, including the classes covered by an
unlimited-access membership.

.. _industries/diy_workshops/class-passes:

Class passes
------------

Use :menuselection:`Sales --> Products --> Discount & Loyalty` to configure a loyalty card for a
class pass. The **5 Class Creative Pass** example grants five points on purchase. One point gives a
100% discount on an eligible class; regular prices apply after the points are used.

Review the eligible products and rewards so each pass covers the intended workshops.

.. _industries/diy_workshops/publish-and-book-a-workshop:

Publish and book a workshop
===========================

1. Create the workshop in the **Events** app and enter its name, dates, location, and capacity.
2. Add ticket types and link the appropriate products and prices.
3. Complete the website page with photographs, the workshop description, and practical information.
4. Publish the event and configure the available online payment methods.
5. Follow registrations and attendance from the event.

For repeated classes, enable :guilabel:`Multiple Slots` and define the sessions in
:guilabel:`Slots`, such as Wednesday at 6 p.m. and Saturday at 11 a.m. Review the capacity and
pricing for each slot.

Customers select a workshop and session on the website, register, and pay using the available
payment methods or the configured pass benefit.

.. _industries/diy_workshops/handle-private-group-requests:

Handle private-group requests
=============================

Use the website's :guilabel:`Contact Us` form to create opportunities in the **CRM** app for private
workshops, team-building sessions, group celebrations, or birthday events.

Record the desired activity, group size, date, and requirements. Prepare a quotation in the
**Sales** app, using a quotation template for recurring types of private workshop. Confirm the
agreed offer and organize the session with the instructors.

.. _industries/diy_workshops/purchase-workshop-materials:

Purchase workshop materials
===========================

1. Create a request for quotation in the **Purchase** app for the supplies needed by upcoming
   workshops.
2. Review the vendor's prices, lead times, and payment terms.
3. Send the request and confirm the agreed purchase order.
4. On arrival, review the quantities in :guilabel:`Receipt` and validate the receipt.

Add the **Inventory** app when the studio needs detailed stock tracking or replenishment for
commonly used materials. Supplier lead times help account for the time needed to restock before a
class.

.. _industries/diy_workshops/example-organize-a-creative-session:

Example: organize a creative session
====================================

1. Create the workshop and its tickets in the **Events** app.
2. Publish its description and booking options through the **Website** app.
3. Follow private-group inquiries in the **CRM** app.
4. Confirm custom offers and passes in the **Sales** app.
5. Purchase and receive the required materials in the **Purchase** app.
6. Review customer billing and payments in the **Invoicing** app.

.. seealso::
   :doc:`Configure class-pass rewards
   <../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/diy_workshops/go-further:
.. _industries/diy_workshops/additional-apps:

Additional apps
===============

Instructor schedules, reusable equipment, participant feedback, and creative-product sales can
support workshops:

* Use the **Inventory** app to track supplies and replenish materials used across classes.
* Use the **Employees** app and the **Planning** app to follow instructor skills and assign workshop
  roles and shifts.
* Use the **Maintenance** app to schedule servicing for sewing machines, looms, kilns, and other
  studio equipment.
* Use the **eCommerce** app to sell kits, patterns, and craft supplies alongside workshop bookings.
* Use the **Surveys** app to collect participant feedback after a class.
* Use the **Social Marketing** app and the **WhatsApp** app to promote classes and communicate
  through the configured channels.
* Use the **Accounting** app to reconcile workshop payments and review studio expenses.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
