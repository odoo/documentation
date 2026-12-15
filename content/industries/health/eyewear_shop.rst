:industry_module: eyewear_shop
:knowledge_xmlid: eyewear_shop.welcome_article

.. _industries/eyewear_shop:

==============
Eyewear stores
==============

The **Eyewear Store** industry package helps eyewear stores manage eye-test appointments,
customer consultations, and eyewear sales in Odoo. Appointment details, recorded results,
customer requests, and product stock stay together as a visit moves from the eye test and
consultation to frame selection and a purchase.

Use the package to organize optician and equipment availability, sell glasses in the store or
online, and replenish frames and other products as stock runs low.

.. _industries/eyewear_shop/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Appointments** app: Book eye tests around optician and equipment availability.
* The **Contacts** app: Record customer consultations and print eye-test results.
* The **CRM** app: Follow inquiries and prepare the next customer interaction.
* The **Point of Sale** app: Process store purchases, returns, and loyalty offers.
* The **Website** and **eCommerce** apps: Present the store and sell eyewear online.
* The **Inventory** and **Purchase** apps: Follow product stock, deliveries, and replenishment.

.. note::
   The Odoo mobile app provides access to the database from a phone.

Use a separate `Odoo trial database <https://www.odoo.com/trial>`__ to explore example records.

.. _industries/eyewear_shop/schedule-eye-tests:

Schedule eye tests
==================

In the **Appointments** app, create an eye-test appointment type and configure the available
opticians or examination devices. Customers can book online, and staff can record appointments for
visitors in the store.

Set the resources and capacities to match the number of simultaneous consultations. Add booking
questions to collect information before the visit, and adapt confirmation and reminder emails to
the appointment. Link appointments to opportunities when a quotation or further follow-up is
needed.

.. seealso::
   :doc:`Configure appointment types
   <../../applications/productivity/appointments/appointment_types>`

.. _industries/eyewear_shop/record-consultation-results:

Record consultation results
===========================

Open the **Contacts** app and create or select the customer. Add a visit in the
:guilabel:`Consultations` table, then enter the eye-test results for that visit.

.. image:: eyewear_shop/consultation-list-8f75af9ebb.png
   :alt: Customer consultation list with an Add a line action.

Click :guilabel:`Print Results` to generate a PDF of the recorded results.

.. image:: eyewear_shop/consultation-results-198b12610c.png
   :alt: Eye-test consultation form with a Print results button.

.. _industries/eyewear_shop/follow-customer-inquiries:

Follow customer inquiries
=========================

Use the **CRM** app to record requests received in the store or by phone. Configure a CRM email
address and a website contact form to collect emailed and online requests in the same pipeline.

Assign activities to follow each opportunity. Create the customer's contact record when preparing
an offer, then keep the quotation and conversation linked to the opportunity.

.. seealso::
   :doc:`Record inquiries by email or manually
   <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/eyewear_shop/sell-eyewear:

Sell eyewear
============

.. _industries/eyewear_shop/in-store-purchases:

In-store purchases
------------------

Open a session in the **Point of Sale** app to sell products and handle returns. Select the customer
when applying a loyalty program or a customer-specific offer. Review sales and available quantities
from the store's product and reporting views.

Configure coupons and loyalty programs from the product and promotion menus to support returning
customers. The **Point of Sale** app runs in a supported browser on the store's sales devices.

.. seealso::
   - :doc:`Make sales and process refunds <../../applications/sales/point_of_sale/use>`
   - :doc:`Configure discount and loyalty programs
     <../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/eyewear_shop/online-orders:

Online orders
-------------

Use the **Website** app to present the store and the **eCommerce** app to publish the product
catalog. Add product photos and descriptions, then organize the catalog with categories and tags.

Review available stock before publishing products. Confirmed online orders for deliverable goods
create delivery orders in the **Inventory** app, where staff prepare and validate the shipments.

.. seealso::
   - :doc:`Create website pages <../../applications/websites/website/structure/pages>`
   - :doc:`Publish and configure online products
     <../../applications/websites/ecommerce/configuration/products>`
   - `Website tutorials <https://www.odoo.com/slides/website-25>`__
   - `eCommerce tutorials <https://www.odoo.com/slides/ecommerce-26>`__

.. _industries/eyewear_shop/replenish-products:

Replenish products
==================

Open the **Inventory** app to review stock quantities, or check the available quantity on an
individual product form. Add vendors to the product's purchase information and configure reordering
rules for frames, accessories, and other tracked goods.

For products using the :guilabel:`Buy` route and an automatic reordering rule, Odoo creates a
request for quotation in the **Purchase** app when the rule is triggered. Review and confirm the
request, then validate the receipt when the goods arrive.

.. seealso::
   - :doc:`Configure reordering rules
     <../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`
   - :doc:`Review and confirm supplier requests
     <../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/eyewear_shop/go-further:
.. _industries/eyewear_shop/additional-apps:

Additional apps
===============

Following sales trends and staying in touch with customers can help the store plan its frame
range and communication campaigns:

* Use the **Accounting** app to manage store revenue, supplier bills, and financial reporting.
* Use the **Email Marketing** and **SMS Marketing** apps to send offers and service messages to
  customer groups.
* Use the **Social Marketing** app to plan posts featuring frame collections and store news.
* Use the **Marketing Automation** app to organize follow-up campaigns for selected customer groups.
* Use the **Dashboards** app to review sales, purchases, and stock indicators together.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
