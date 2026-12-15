:industry_module: bar_industry
:knowledge_xmlid: bar_industry.welcome_article

.. _industries/bar_industry:

===
Bar
===

The **Bar** industry package helps bars manage table orders, drink and food preparation, stock
replenishment, and staff schedules in Odoo. It connects customer service with register closing and
the preparation needed for the next shift.

Orders taken at the register are passed to the preparation screen, where the kitchen and bar teams
can follow what needs to be prepared and served. Staff shifts can be planned and shared, while
recurring tasks help organize stock checks and cleaning. For bottled drinks and other tracked
products, reordering rules provide another way to manage replenishment.

From the first order of a shift to the next supplier delivery, service, stock, and team planning
remain connected.

.. _industries/bar_industry/basics:

Basics
======

Open the installed apps from the main dashboard. The following apps support the package's daily
work:

* The **Point of Sale** app: Take table orders, apply pricelists, and manage the register during
  service.

* The **Kitchen Display** app: Follow order preparation and service from the preparation screen.

* The **Project** app: Organize recurring stock checks and cleaning tasks.

* The **Planning** app: Assign staff shifts and publish the schedule.

* The **Employees** app: Maintain staff roles, related users, and register PINs.

* The **Purchase** app: Prepare supplier requests and orders for replenishment.

* The **Inventory** app: Track stock, reordering rules, and incoming products.

.. _industries/bar_industry/plan-staff-shifts:

Plan staff shifts
=================

1. Create the employees in the **Employees** app and assign their roles in the :guilabel:`Settings`
   tab. The demo data already includes some roles. To provide an Odoo account, select a related user
   in that tab.
2. Open the **Planning** app. Select the down arrow beside :guilabel:`Publish`, then click
   :guilabel:`Auto Plan` to assign the available shifts according to employee availability.
3. Review the assignments and reassign shifts where needed.
4. Click :guilabel:`Publish` to send the schedule to staff.

.. _industries/bar_industry/manage-bar-service:

Manage bar service
==================

Take table orders in the **Point of Sale** app and follow their preparation in :guilabel:`Kitchen
Display`. Close the register at the end of the service before reviewing the demo replenishment flow.

.. _industries/bar_industry/orders-and-preparation:

Orders and preparation
----------------------

Open the **Point of Sale** app and select the register from the dashboard.

.. note::
   The sample configuration requires an employee PIN to access the register. The demo administrator
   PIN is ``3333``. Edit employee PINs in the **Employees** app, in the :guilabel:`Settings` tab.

1. Select a table on the floor map and add the requested products.
2. For the Happy Hour example, create a second order, open the three-dot menu in the order summary,
   and select :guilabel:`Happy Hour` instead of the default pricelist. In this example, ordering two
   of the same drink reduces the price by half.
3. Click :guilabel:`Order` after each order change to send it to :guilabel:`Kitchen Display`.
4. Open the top-right menu, select :guilabel:`Backend`, and open :guilabel:`Kitchen Display`.
5. Open the preparation screen. Mark individual lines as done, or click the top of an order to
   complete it.

To change the floor map, select :guilabel:`Edit plan` from the top-right menu on the table-selection
screen. The demo preparation flow has two stages: kitchen/bar and service. Adjust these stages in
the :guilabel:`Kitchen Display` configuration menu.

.. warning::
   Order changes reach the preparation screen only after clicking :guilabel:`Order`. Send each
   change
   before continuing with preparation.

.. _industries/bar_industry/register-closing:

Register closing
----------------

At the end of service, open the **Point of Sale** app, select :guilabel:`Close Register` from the
top-right menu, enter the counted cash amount, and validate the closing.

.. _industries/bar_industry/replenish-stock:

Replenish stock
===============

Choose the replenishment route according to whether the remaining stock can be counted
automatically.

.. _industries/bar_industry/assess-stock-manually:

Assess stock manually
---------------------

For products that require a manual assessment, use the weekly recurring task in the **Project** app.
Adapt its checklist to the items that need checking, then create requests for quotation or purchase
orders in the **Purchase** app.

The demo also includes a separate project with recurring cleaning tasks.

.. _industries/bar_industry/use-automated-reordering:

Use automated reordering
------------------------

For tracked products, such as bottled beer and soda:

1. Sell a **Blond Beer** in the **Point of Sale** app.
2. Close the register before reviewing the stock. In this demo flow, the stock update occurs at
   register closing; after the sale, 23 beers remain.
3. Go to :menuselection:`Inventory --> Products`, select :guilabel:`Blond Beer`, and open the
   reordering rule from the product's smart buttons. The rule defines minimum and maximum
   quantities. When forecast stock falls below the minimum, replenishment is triggered up to the
   maximum.
4. Open the **Purchase** app and review the generated order. Select product packaging if available.
5. Email the request for quotation to the vendor or confirm the order manually.
6. Once the products arrive, open :guilabel:`Receipt` from the order and validate the received
   quantities to add them to stock.

.. tip::
   **Tips for success**

   * Send each order change with the Order button so it reaches the preparation screen.
   * Review and publish staff assignments after using Auto Plan.
   * Use recurring checks for manually assessed stock and reordering rules for tracked products.

.. seealso::
   - :doc:`Manage tables and restaurant orders <../../applications/sales/point_of_sale/restaurant>`
   - :doc:`Configure and use the preparation display
     <../../applications/sales/point_of_sale/extra/preparation>`
   - :doc:`Configure reordering rules
     <../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/bar_industry/go-further:
.. _industries/bar_industry/additional-apps:

Additional apps
===============

Build on bar service with online orders, events, customer campaigns, and financial reporting:

* Use the **Website** app and the **eCommerce** app to publish the bar's information and accept
  online orders.
* Use the **Accounting** app for the bar's finances.
* Use the **Marketing Automation** app, the **Email Marketing** app, the **Social Marketing** app,
  and the **SMS Marketing** app for customer communications.
* Use the **Events** app to organize events and registrations.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
