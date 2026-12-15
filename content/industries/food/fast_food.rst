:industry_module: fast_food
:knowledge_xmlid: fast_food.welcome_article

.. _industries/fast_food:

====================
Fast Food Restaurant
====================

The **Fast Food** industry package helps fast food restaurants manage counter and self-service
orders, kitchen preparation, pickup, stock replenishment, and staff schedules in Odoo. It connects
customers’ meal choices with the team preparing and serving each order.

The package also brings stock replenishment and staff scheduling into the day's routine. Use it to
prepare combo menus, follow bottled drinks and other tracked products, and organize the team for
each service.

.. _industries/fast_food/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Take counter or table orders, sell combos, and apply loyalty rewards.
* The **Kitchen Display** app: Follow preparation stages and display order status to customers.
* The **Planning** app and the **Employees** app: Assign restaurant shifts according to staff roles
  and availability.
* The **Purchase** app and the **Inventory** app: Order supplies, receive deliveries, and replenish
  tracked products.

.. note::
   The Odoo mobile app provides access to the database from a phone.

The demonstration data includes products, a point of sale, a kiosk, and sample shifts.

.. _industries/fast_food/take-orders:

Take orders
===========

.. _industries/fast_food/counter-and-table-orders:

Counter and table orders
------------------------

Open the register from the **Point of Sale** app. For table service, select the table on the floor
plan and add the requested products. Use :guilabel:`Edit plan` in the table-selection menu to adapt
the layout.

To explore combo choices, add the demonstration *Burger Menu Combo*. Select the burger and drink
options offered by the combo configuration. Use this feature to build menus with a choice of
products for each part of the meal.

Click :guilabel:`Order` after entering or changing an order to send the update to the preparation
display. Collect payment when the customer is ready and complete the order to release the table.

.. example::
   Select *Max Frite* as the customer to see the demonstration loyalty program. Spending earns
   points, and 200 points qualify for a free combo menu. Configure the actual reward conditions
   in the promotion menus under :menuselection:`Point of Sale --> Products`.

At the end of service, select :guilabel:`Close Register`, enter the counted cash amount, review any
difference, and confirm the closing.

.. _industries/fast_food/kiosks-and-qr-code-orders:

Kiosks and QR-code orders
-------------------------

The demonstration data includes a self-ordering kiosk. Open it from the **Point of Sale** app to
review the menu and order flow. Arrange the kiosk layout for the screen used at the restaurant; the
default layout supports a vertical display.

Configure the kiosk's payment method and preparation display before making it available to
customers. Payment options depend on the self-ordering mode and the configured payment providers or
terminals.

For ordering from a phone, configure self-ordering in the point of sale settings and print the table
QR codes. Customers scan the code to view the menu and place their order.

See the :doc:`self-ordering documentation <../../applications/sales/point_of_sale/extra/self_order>`
for the available modes and payment configuration.

.. _industries/fast_food/prepare-and-serve-orders:

Prepare and serve orders
========================

1. After sending an order, use :guilabel:`Backend` in the register menu to return to the app
   dashboard.
2. Open :guilabel:`Kitchen Display` and select the preparation screen.
3. Mark individual items or the whole order as completed to move them through the preparation
   stages.

The demonstration display has a kitchen or bar stage followed by a service stage. Adapt the stages
in the kitchen display configuration to match the restaurant's preparation and pickup process.

Click :guilabel:`Order status screen` on the preparation display to open the customer-facing screen.
Order status follows the changes made on the preparation display.

.. _industries/fast_food/replenish-ingredients-and-drinks:

Replenish ingredients and drinks
================================

.. _industries/fast_food/manual-purchases:

Manual purchases
----------------

For supplies whose remaining quantity needs a physical count or staff assessment, create a request
for quotation in the **Purchase** app. Add the required products and quantities, send the request to
the vendor, and confirm the purchase order when the supply is agreed.

.. _industries/fast_food/automatic-replenishment:

Automatic replenishment
-----------------------

For products counted by unit, such as bottled drinks, configure inventory tracking, a vendor, and a
reordering rule. Open :menuselection:`Inventory --> Products`, select *Blond Beer*, and use its
reordering-rule smart button to review the demonstration minimum and maximum quantities.

Sell a *Blond Beer* in Point of Sale, then review the product's stock and replenishment. Close the
register when finishing the demonstration session. The quantity shown depends on the starting stock
and any other recorded sales or movements.

When forecast stock falls below an automatic rule's minimum, replenishment creates a request for
quotation to bring stock toward the maximum. In the **Purchase** app, review the request, choose a
product packaging if applicable, and send it to the vendor or confirm the order.

When the delivery arrives, open the :guilabel:`Receipt` smart button and validate the quantities
received.

See the :doc:`Point of Sale product documentation <../../applications/sales/point_of_sale/products>`
for product stock-tracking settings.

.. _industries/fast_food/schedule-staff:

Schedule staff
==============

1. Create employee records in the **Employees** app.
2. On each employee's :guilabel:`Settings` tab, assign the roles used for restaurant shifts. Select
   a related user if the employee needs an Odoo account.
3. Open the **Planning** app and create the required shifts. In the demonstration, some shifts are
   ready for assignment.
4. Open the menu beside :guilabel:`Publish` and select :guilabel:`Auto Plan` to assign shifts based
   on employee roles and availability.
5. Adjust the assignments as needed, then click :guilabel:`Publish` to send the schedule to staff.

.. _industries/fast_food/go-further:
.. _industries/fast_food/additional-apps:

Additional apps
===============

Online sales, recurring cleaning tasks, and customer campaigns can be organized around the
restaurant's daily service:

* Use the **Website** app and the **eCommerce** app to present the menu and manage online product
  orders.
* Use the **Project** app to schedule recurring cleaning, stock checks, and other restaurant tasks.
* Use the **Accounting** app to manage takings, supplier bills, and financial reporting.
* Use the **Email Marketing** app, the **SMS Marketing** app, and the **Social Marketing** app to
  share menu updates and offers.
* Use the **Marketing Automation** app to organize customer campaigns around visits and promotions.
* Use the **Events** app to publish restaurant events and follow registrations.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
