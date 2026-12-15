:industry_module: bike_leasing
:knowledge_xmlid: bike_leasing.welcome_article

.. _industries/bike_leasing:

============
Bike leasing
============

The **Bike Leasing** industry package helps bike leasing businesses manage online quotations, bike
deliveries, recurring charges, and customer support in Odoo. It connects product choices, delivery
dates, and ongoing billing throughout a long-term lease.

Customers can choose a bike's color, motor, size, and accessories, with optional services such as
assistance or an extended warranty. Staff can review the quotation, record the bike's serial number
at delivery, and follow the contract through its return date. Supplier orders and helpdesk tickets
remain connected to the work of keeping the leased fleet available and customers riding.

.. _industries/bike_leasing/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app and the **eCommerce** app: Present bike options and let customers request
  leasing quotations online.
* The **Sales** app: Prepare lease quotations, select recurring prices, and obtain online
  signatures.
* The **Inventory** app: Deliver leased bikes and record their serial numbers.
* The **Invoicing** app: Post recurring invoices and send them to customers.
* The **Purchase** app: Order bikes from suppliers as demand grows.
* The **Contacts** app: Keep customer and supplier details, including purchasing conditions.
* The **Helpdesk** app: Receive and assign questions about leased bikes.

.. _industries/bike_leasing/prepare-leasing-quotations:

Prepare leasing quotations
==========================

Offer bike variants for color, motor, size, and accessories. Add optional products for services such
as assistance and an extended warranty.

.. _industries/bike_leasing/online-quotations:

Online quotations
-----------------

Configure the available monthly, quarterly, and yearly price lists, with a price for each billing
period. Customers select their preferred options on the website and submit a quotation request.

Open the resulting quotation in the **Sales** app. Use the quotation's chatter to discuss the
delivery date, lease duration, and other contract terms with the customer.

:doc:`Sell subscription products online <../../applications/sales/subscriptions/ecommerce>`

.. _industries/bike_leasing/staff-created-quotations:

Staff-created quotations
------------------------

Create a quotation in the **Sales** app and complete :guilabel:`Customer`, :guilabel:`Pricelist /
Recurring`, :guilabel:`Until`, and the product lines. Send it by email so the customer can review
and sign it online.

:doc:`Create and send quotations <../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/bike_leasing/deliver-and-return-bikes:

Deliver and return bikes
========================

Confirming the quotation creates a delivery in the **Inventory** app. Open the delivery, record the
serial number of each bike, and validate the transfer when the bikes are handed over.

The package creates a reminder activity for the return at the end of the contract. Use it to prepare
the collection and follow the bike back into the leasing fleet.

:doc:`Record bike serial numbers on deliveries
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/serial_numbers>`

.. _industries/bike_leasing/send-recurring-invoices:

Send recurring invoices
=======================

Recurring invoices are posted automatically from the sales order. Send the posted invoices by email,
mail, or the configured electronic invoicing channel.

.. _industries/bike_leasing/purchase-bikes:

Purchase bikes
==============

Create a purchase order in the **Purchase** app and select the preferred supplier. Review the
supplier's purchasing conditions in the **Contacts** app before confirming the order. Configure a
vendor warning to remind staff of a minimum order amount for free freight when applicable.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/bike_leasing/handle-customer-questions:

Handle customer questions
=========================

Customer emails sent to the configured support address create tickets in the **Helpdesk** app. The
demonstration address is `help@qfr-bike-leasing.odoo.com <mailto:help@qfr-bike-leasing.odoo.com>`__.
Assign the tickets for follow-up and keep a record of the question and the actions taken to resolve
it.

:doc:`Helpdesk <../../applications/services/helpdesk>`

.. _industries/bike_leasing/go-further:
.. _industries/bike_leasing/additional-apps:

Additional apps
===============

Corporate leasing inquiries, delivery schedules, and payment follow-up can grow with the bike fleet:

* Use the **CRM** app to follow leasing inquiries from employers and other business customers.
* Use the **Planning** app to organize delivery appointments and workshop staff shifts.
* Use the **Accounting** app to reconcile lease payments and review financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
