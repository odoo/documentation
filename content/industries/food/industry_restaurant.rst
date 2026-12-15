:industry_module: industry_restaurant
:knowledge_xmlid: industry_restaurant.welcome_article

.. _industries/industry_restaurant:

======================
Fine dining restaurant
======================

The **Fine Dining Restaurant** industry package helps fine dining restaurants manage table bookings,
seating, kitchen orders, payments, staff schedules, and supplies in Odoo. It connects front-of-house
and kitchen teams throughout service, with menu publishing and recurring cleaning work alongside
daily orders.

Use the package to present the menu online, schedule staff, and organize regular purchasing and
cleaning work. The restaurant can also connect delivery orders to the point of sale when food
delivery is part of its offer.

.. _industries/industry_restaurant/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Manage tables, orders, payments, bill splitting, and kitchen
  preparation displays.
* The **Appointments** app: Accept table bookings according to table resources and availability.
* The **Website** app: Publish the menu, restaurant information, and booking options.
* The **Planning** app and the **Employees** app: Schedule chefs, servers, and other restaurant
  staff.
* The **Purchase** app: Order food, drinks, and restaurant supplies.
* The **Project** app: Follow recurring stock checks and cleaning tasks.
* The **Attendances** app: Record staff clock-in and clock-out times.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/industry_restaurant/configure-restaurant-access:

Configure restaurant access
===========================

Open the register in the **Point of Sale** app. The demonstration employee PIN is ``3333``. Set
employee PINs on the employee's :guilabel:`Settings` tab and assign the relevant register rights
under :menuselection:`Point of Sale --> Configuration --> Settings`, in the :guilabel:`POS
Interface` section.

Enable :guilabel:`Log in with Employees` when the register should identify staff using employee
access. Disable that setting when employee login is not part of the restaurant's register workflow.

.. _industries/industry_restaurant/manage-table-bookings:

Manage table bookings
=====================

Open the **Appointments** app and select :guilabel:`Book a table`. Set booking duration, service
hours, available table resources, and the confirmation messages sent to customers.

The demonstration offers lunch from noon to 3:00 p.m. and dinner from 6:00 p.m. to 11:00 p.m., with
booking slots every 15 minutes. Adapt these times to the restaurant's service schedule.

Use :guilabel:`Preview` to open the booking page and :guilabel:`Share` to obtain its direct link.
When adding a table to the Point of Sale floor plan, also add it to the appointment's resources if
it can be booked online.

For tables that can be combined, open :menuselection:`Appointments --> Configuration --> Resources`,
select the table, and set the linked resources used for larger groups.

:doc:`Configure table-booking resources and availability
<../../applications/productivity/appointments/appointment_types>`

.. _industries/industry_restaurant/take-and-prepare-orders:

Take and prepare orders
=======================

.. _industries/industry_restaurant/table-service:

Table service
-------------

Select the table in the register and add the requested products. Use :guilabel:`Edit plan` in the
table-selection menu to adapt the floor plan.

The demonstration includes **Burger Menu Combo**, which illustrates product choices within a combo.
Configure the menu options for the restaurant's own courses and drinks.

Click :guilabel:`Order` after entering or changing the order to send the update to the kitchen
display or configured preparation printers. Collect payment when ready and close the customer order.

:doc:`Point of Sales <../../applications/sales/point_of_sale>`

.. _industries/industry_restaurant/preparation-display:

Preparation display
-------------------

Use :guilabel:`Backend` to return to the app dashboard and open :guilabel:`Kitchen Display`. Select
the preparation screen, then mark items or the whole order as completed as work progresses.

The demonstration has kitchen or bar preparation followed by service. Adapt the display stages and
station printers to the restaurant's preparation process.

At the end of service, click :guilabel:`Close Register`, enter the counted cash, review differences,
and confirm the session closing.

.. _industries/industry_restaurant/publish-the-menu:

Publish the menu
================

Open the **Website** app and click :guilabel:`Edit` to arrange the restaurant pages. Present the
menu, team, opening hours, and booking information. Keep the menu and prices aligned with the
restaurant's current offer.

:doc:`Build restaurant website pages <../../applications/websites/website/web_design/building_blocks>`

.. _industries/industry_restaurant/organize-supplies-and-cleaning:

Organize supplies and cleaning
==============================

Use recurring tasks in the **Project** app for weekly stock checks that need a physical assessment.
Add a checklist for the supplies to review. The demonstration also includes recurring cleaning tasks
that can be adapted to the restaurant.

Create requests for quotation in the **Purchase** app for the supplies needed, confirm the agreed
orders, and follow deliveries from the vendors.

For more detailed stock control, add the **Inventory** app and configure product quantities,
locations, lots, and expiration dates. Use reordering rules for tracked products and the **Barcode**
app for warehouse scanning. Online pickup orders also require the corresponding eCommerce and
delivery configuration.

:doc:`Configure expiration dates
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/expiration_dates>`

.. _industries/industry_restaurant/schedule-restaurant-staff:

Schedule restaurant staff
=========================

Create the employee records in the **Employees** app. Assign their planning roles under
:guilabel:`Work Information` and set the hourly cost on the :guilabel:`Settings` tab for cost
reporting. Link a user account on the **Settings** app when the employee needs individual access to
Odoo.

In the **Planning** app, create the shifts, open the menu beside :guilabel:`Publish`, and click
:guilabel:`Auto Plan`. Review the assignments based on staff roles and availability, adjust them if
needed, and publish the schedule.

:doc:`Planning <../../applications/services/planning>`

.. _industries/industry_restaurant/record-attendances:

Record attendances
==================

Open :menuselection:`Attendances --> Configuration --> Settings` and copy the kiosk URL from
:guilabel:`Kiosk Settings`. Open the kiosk on a device available to staff. Employees select their
tile to clock in or out.

Enable :guilabel:`Employee PIN identification` when kiosk entries should require a PIN. Set each
employee's PIN on their employee record. Follow the recorded entries in the **Attendances** app.

:doc:`Configure attendance kiosks <../../applications/hr/attendances/kiosks>`

.. _industries/industry_restaurant/receive-online-food-delivery-orders:

Receive online food-delivery orders
===================================

Configure the UrbanPiper integration with the **Point of Sale** app when the restaurant accepts
orders through supported food-delivery channels. Follow the integration documentation for the
account, provider, and menu configuration.

:doc:`Online food delivery <../../applications/sales/point_of_sale/restaurant/food_delivery/urban_piper>`

.. _industries/industry_restaurant/go-further:
.. _industries/industry_restaurant/additional-apps:

Additional apps
===============

Online product orders, special dining events, and customer campaigns can be managed alongside table
service:

* Use the **eCommerce** app to offer online orders and pickup options.
* Use the **Inventory** app and the **Barcode** app to add stock locations, lot tracking,
  replenishment, and warehouse scanning.
* Use the **Accounting** app to manage restaurant takings, supplier bills, and financial reporting.
* Use the **Email Marketing** app, the **SMS Marketing** app, and the **Social Marketing** app to
  share menus, offers, and restaurant news.
* Use the **Marketing Automation** app to organize customer campaigns around visits and bookings.
* Use the **Events** app to manage tasting evenings and other restaurant events.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
