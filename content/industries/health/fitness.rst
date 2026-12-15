:industry_module: fitness
:knowledge_xmlid: fitness.welcome_article

.. _industries/fitness:

==============
Fitness center
==============

The **Fitness Center** industry package helps fitness centers manage memberships, classes, personal
training, front-desk sales, coach schedules, and equipment maintenance in Odoo. It connects member
subscriptions and bookings with the center’s daily services.

Use the package to offer membership plans with different benefits, prepare personal training
programs, and schedule coaches and rooms. Equipment maintenance and invoicing stay alongside the
member-facing work, making the center's daily routine easier to follow.

.. _industries/fitness/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Sales** app and the **Subscriptions** app: Sell membership plans and follow recurring
  services.
* The **Appointments** app: Book classes, courses, and personal training sessions.
* The **Point of Sale** app: Sell supplements and workout gear with member pricing.
* The **Website** app and the **eCommerce** app: Present the center, offer bookings, and sell
  products online.
* The **Project** app: Organize personalized training programs and follow their progress.
* The **Planning** app: Schedule coaches, rooms, and equipment.
* The **Maintenance** app: Record fitness equipment and follow servicing requests.
* The **Invoicing** app: Create invoices for memberships and other services.

.. _industries/fitness/manage-memberships:

Manage memberships
==================

Create membership products and plans in the **Sales** app and the **Subscriptions** app. Define the
duration, price, discounts, and included services, such as group classes or personal training
sessions. Send the quotation, then confirm it when the member accepts.

An active subscription assigns the corresponding partner level to the member. The level provides a
barcode linked to the contact, used for front-desk kiosk access and member pricing in Point of Sale.

Assign a pricelist to the recurring membership product. Configure its pricing rules under
:menuselection:`Sales --> Products --> Pricelists` to determine the prices members receive on other
products.

Keep membership discussions on the quotation or subscription. Replies to emails sent from the record
appear in its chatter, so staff can consult the conversation before following up.

:doc:`Configure membership pricelists <../../applications/sales/sales/products_prices/prices/pricing>`

:doc:`Pricelists <../../applications/sales/point_of_sale/extra/pricing>`

.. _industries/fitness/schedule-classes-and-training:

Schedule classes and training
=============================

In the **Appointments** app, define the booking options for classes, courses, and personal training.
Assign the relevant coaches and resources, then set their availability and capacity.

Link the booking options to the courses offered by the center. Configure whether a session is
included in the member's subscription or requires payment. Publish the booking options on the
website so members can view the schedule and reserve a place.

Use the **Planning** app to organize instructors' work and the use of rooms and equipment. Keep the
resource schedule aligned with the appointment availability and follow session attendance.

:doc:`Configure training bookings <../../applications/productivity/appointments/appointment_types>`

:doc:`Planning <../../applications/services/planning>`

.. _industries/fitness/follow-personalized-programs:

Follow personalized programs
============================

Use the **Project** app to create a training-program template with the usual stages, tasks, and
follow-up activities. Link a service product to the template when the program is sold as a service.

Adapt the resulting project to the member's program. Record progress and feedback on the tasks, and
configure activities or automations for the follow-up steps the coaching team uses.

:doc:`Create training-program project templates
<../../applications/services/project/project_management/project_templates>`

.. _industries/fitness/sell-products:

Sell products
=============

.. _industries/fitness/front-desk-sales:

Front-desk sales
----------------

Configure the register, payment methods, and available products in the **Point of Sale** app. Add
products such as supplements and workout gear, then open a session to process purchases.

Scan the member's barcode or select the member to apply the configured pricing. Complete the payment
and review sales reports by day, week, or month. Track product quantities when inventory tracking is
configured.

:doc:`Configure products for counter sales <../../applications/sales/point_of_sale/products>`

.. _industries/fitness/online-sales:

Online sales
------------

In the **Website** app, choose the layout and add product pages for the online store. Configure the
accepted payment methods and delivery options in the **eCommerce** app. Set the stock-availability
behavior to match how the center handles online orders.

:doc:`Configure online products <../../applications/websites/ecommerce/configuration/products>`

.. _industries/fitness/invoice-memberships-and-services:

Invoice memberships and services
================================

For recurring memberships, configure the subscription's billing period and review the invoices
generated according to that schedule.

For separately quoted services, create invoices from the sales order according to the product's
invoicing policy. If the service requires an advance payment, create a down-payment invoice.
Schedule :guilabel:`Invoicing Schedule` activities when intermediate invoices need staff follow-up.

:doc:`Create and manage customer invoices
<../../applications/finance/accounting/customer_invoices>`

.. _industries/fitness/maintain-equipment:

Maintain equipment
==================

Create an equipment record in the **Maintenance** app for each machine. Include its specifications,
location, maintenance requirements, and servicing history.

Create a maintenance request when equipment needs inspection, repair, or routine servicing. Set its
priority, assign the responsible employee or team, and follow the request through its stages.
Coordinate the servicing time with staff schedules and equipment availability.

:doc:`Create equipment maintenance requests
<../../applications/inventory_and_mrp/maintenance/maintenance_requests>`

.. _industries/fitness/go-further:
.. _industries/fitness/additional-apps:

Additional apps
===============

Member communication, community events, and feedback can support the center between training
sessions:

* Use the **Accounting** app to manage membership payments, supplier bills, and financial reporting.
* Use the **Email Marketing** app and the **SMS Marketing** app to share class updates and
  membership offers.
* Use the **Social Marketing** app to schedule posts about classes and the center’s activities.
* Use the **Marketing Automation** app to organize member onboarding and follow-up campaigns.
* Use the **Events** app to manage workshops, fitness challenges, and community gatherings.
* Use the **Surveys** app to collect feedback on classes, facilities, and training programs.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
