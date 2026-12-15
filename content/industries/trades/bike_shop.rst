:industry_module: bike_shop
:knowledge_xmlid: bike_shop.welcome_article

.. _industries/bike_shop:

=========
Bike shop
=========

The **Bike Shop** industry package helps bike shops manage bike and accessory sales, test rides,
repairs, maintenance, and parts replenishment in Odoo. It connects the shop floor, online store,
workshop, and stockroom with the customer order and repair history.

Customers can browse bikes online or visit the store, while staff follow quotations, workshop tasks,
and payment from the same database. Repair checklists, recorded labor, and customer notifications
help organize the work between drop-off and collection. Whether preparing a new bike or completing a
service, the team can keep the customer's order, parts, and repair history connected.

.. _industries/bike_shop/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Sell bikes and accessories in the store and collect payment for
  workshop orders.
* The **Sales** app: Prepare quotations and create deliveries and workshop tasks from confirmed
  orders.
* The **Website** app and the **eCommerce** app: Present the bike catalog, accept online orders, and
  advertise services.
* The **Appointments** app: Let customers book test rides from bike product pages.
* The **Project** app: Organize workshop tasks, repair checklists, and maintenance stages.
* The **Timesheets** app: Record workshop labor for billing.
* The **Inventory** app: Track bikes, spare parts, serial numbers, and stock movements.
* The **Purchase** app: Order bikes and parts manually or through replenishment rules.
* The **Helpdesk** app: Follow warranty requests and communication with bike brands.

.. _industries/bike_shop/sell-bikes-and-accessories:

Sell bikes and accessories
==========================

.. _industries/bike_shop/in-store-sales:

In-store sales
--------------

1. Open the **Point of Sale** app and start a session from the store's register.
2. Scan products or search for them in the catalog. Select the bike's frame size and color from its
   variants so the chosen configuration is used for pricing and stock.
3. Select the customer and proceed to payment. Use cash, card, or the customer account payment
   method when payment is deferred, for example while ordering a specific model.
4. Validate the sale to update stock.

.. tip::
   Configure optional products such as helmets, locks, and lights to suggest accessories during
   checkout.

.. _industries/bike_shop/online-sales:

Online sales
------------

Use the **Website** app and the **eCommerce** app to present bikes, services, and the shop's
information. Organize the catalog by bike category, such as mountain, cargo, or electric bikes.

Use the **Appointments** app to offer test rides from bike product pages. Configure payment
providers and delivery methods so customers can choose home delivery or collection in the store.

.. _industries/bike_shop/sales-quotations-and-workshop-orders:

Sales quotations and workshop orders
------------------------------------

1. Open the **Sales** app and create a quotation.
2. Add the products and services, or select a quotation template such as **Basic Bike Maintenance
   (Non-Electric)**.
3. Confirm the quotation. Bike and part sales create a delivery and reserve stock. Repair and
   maintenance lines create tasks in the :guilabel:`Workshop` project for the relevant operations.
4. Complete the workshop tasks. When every linked task is marked as done, the order becomes
   :guilabel:`Collectible` and an automation sends the customer an email that the bike is ready.

Parts added from the workshop task are included on the associated sales order for billing when the
bike is collected.

.. note::
   To adapt the collection message, enable developer mode, open :guilabel:`Email Templates`, and
   edit the
   order-ready template. SMS and WhatsApp integrations can provide additional notification
   channels when configured.

.. _industries/bike_shop/manage-repairs-and-maintenance:

Manage repairs and maintenance
==============================

.. _industries/bike_shop/workshop-tasks:

Workshop tasks
--------------

1. Open the **Project** app and review the assigned workshop tasks and priorities.
2. Open the task and add the parts used, such as brake pads or chains. They are added to the
   associated sales order for invoicing.
3. Record labor in the **Timesheets** app when the service is billed by time spent.
4. When worksheets are configured for the job, complete the worksheet based on its
   :guilabel:`Worksheet Template`. Include the performed checks, technician details, and signature
   where required. The customer can sign at collection.
5. Mark the completed task as :guilabel:`Done`. Completing all tasks linked to the order triggers
   the ready-for-collection notification.
6. When the customer returns, open the **Point of Sale** app, load the associated quotation or sales
   order, and collect payment.

Filter tasks by a bike's serial number to review its repair history and recurring maintenance, such
as annual component checks. Adapt the **Workshop** stages to distinguish repairs waiting for parts
from bikes ready for collection.

Use the **Surveys** app to request feedback after the repair is completed and the bike is returned.

.. _industries/bike_shop/warranty-requests:

Warranty requests
-----------------

1. Open the :guilabel:`Warranties / After-Sales / SAV` team in the **Helpdesk** app.
2. Create a ticket to review the warranty request. Sharing the team's email alias lets customer
   emails create tickets automatically.
3. Link the ticket to the sales order line and corresponding **Workshop** task.
4. Move the ticket to :guilabel:`Sent to Brand` and use the email template to ask the brand to
   confirm coverage.
5. Set the task's :guilabel:`Warranty` checkbox according to the brand's response.

.. _industries/bike_shop/purchase-and-replenish-stock:

Purchase and replenish stock
============================

.. _industries/bike_shop/manual-purchase-orders:

Manual purchase orders
----------------------

1. Open the **Purchase** app and create a request for quotation for the required bikes or parts.
2. Select the vendor and review the prices and delivery conditions.
3. Send the request by email and confirm the agreed purchase order.
4. When the goods arrive, open the :guilabel:`Receipt` smart button, check the quantities, and
   validate the receipt to update stock.

.. _industries/bike_shop/automatic-replenishment:

Automatic replenishment
-----------------------

1. Open a product in the **Inventory** app and access its reordering rules from the smart buttons.
2. Set the minimum and maximum quantities, for example a minimum of 10 brake pads and a maximum of
   50.
3. Review the replenishment generated when forecast stock falls below the minimum. The configured
   rules create supplier orders for the required quantities.

.. note::
   Configure vendor lead times on products to account for delivery delays, such as five days for
   imported suspension forks.

.. _industries/bike_shop/example-sell-and-service-a-bike:

Example: sell and service a bike
================================

1. Sell a bike in the **Point of Sale** app, selecting its size and color and any accessories.
2. Create a maintenance or repair order in the **Sales** app.
3. Review the tasks created in the :guilabel:`Workshop` project.
4. Complete the work, record the parts used, and mark the tasks as done.
5. Check that the ready-for-collection email has been sent.
6. Load the linked order in the **Point of Sale** app and collect payment when the customer returns.
7. Review the updated stock and replenishment generated from the configured minimum quantities.

.. seealso::
   - :doc:`Make sales at the register <../../applications/sales/point_of_sale/use>`
   - :doc:`Configure reordering rules
     <../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`
   - :doc:`Configure test-ride appointment types
     <../../applications/productivity/appointments/appointment_types>`

.. _industries/bike_shop/go-further:
.. _industries/bike_shop/additional-apps:

Additional apps
===============

Workshop staffing, financial reporting, and customer campaigns can develop alongside bike sales:

* Use the **Employees** app to maintain staff records for shop and workshop teams.
* Use the **Planning** app to schedule workshop capacity, store shifts, and staff availability.
* Use the **Accounting** app to reconcile payments and review the shop's finances.
* Use the **Email Marketing** app and the **SMS Marketing** app to announce offers and service
  reminders.
* Use the **Marketing Automation** app to organize follow-up campaigns for bike owners.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
