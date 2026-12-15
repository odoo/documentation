:industry_module: it_hardware
:knowledge_xmlid: it_hardware.welcome_article

.. _industries/it_hardware:

=======================
IT hardware and support
=======================

The **IT Hardware and Support** industry package helps IT hardware retailers and support providers
manage hardware purchasing, online sales, installation, device support, returns, and repairs in
Odoo. It connects the product sold with its stock records and the work needed after checkout.

Use the package to purchase and receive laptops and accessories, sell online, and prepare
installation quotations. Support tickets and repair orders keep the customer's conversation and the
device's return in the same workflow.

.. _industries/it_hardware/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Purchase** app: Order laptops, accessories, and other hardware from vendors.
* The **Inventory** app and the **Barcode** app: Receive hardware and record tracking numbers and
  deliveries.
* The **Website** app and the **eCommerce** app: Sell products online and collect sales and support
  requests.
* The **CRM** app and the **Sales** app: Follow inquiries and quote hardware and installation
  services.
* The **Planning** app: Assign installation shifts and record field-service work.
* The **Helpdesk** app and the **Repairs** app: Follow support tickets, device returns, and repairs.
* The **Invoicing** app: Bill agreed hardware and service charges.

.. _industries/it_hardware/purchase-and-receive-hardware:

Purchase and receive hardware
=============================

Create a request for quotation in the **Purchase** app, for example for one *ThinkPad X1 Carbon
35.56cms – 12th Gen Intel i7*. Send it to the vendor, update the offered price and lead time, and
confirm the purchase order when agreed.

When the shipment arrives, open the **Barcode** app. Scan a product to find pending receipts
containing it, select the receipt, and scan the received goods. Record or scan the lot or serial
number according to the product's tracking configuration, then validate the receipt.

.. _industries/it_hardware/sell-hardware:

Sell hardware
=============

.. _industries/it_hardware/online-orders:

Online orders
-------------

Publish the products in the B2C online store. The demonstration includes *ThinkPad X1 Nano 33.02cms
– 12th Gen Intel i7* and *ThinkPad X1 Carbon 35.56cms – 12th Gen Intel i7* for product comparison.

Customers add products, enter their shipping details, and complete checkout and payment. Prepare the
resulting order from :menuselection:`Inventory --> Delivery Orders` and validate the shipment.

.. _industries/it_hardware/sales-inquiries:

Sales inquiries
---------------

Configure the website's :guilabel:`Contact Us` form to create an opportunity in the **CRM** app.
Schedule the client meeting from the opportunity and use the product catalog when preparing a
quotation to present hardware options and record the requested order.

.. _industries/it_hardware/install-equipment:

Install equipment
=================

Use the **CCTV Installation Setup** quotation template. It includes one CCTV camera and one
installation service. Confirm the accepted order to create the configured installation shift and
task.

Open the shift from the sales order's smart button and use :guilabel:`Auto Plan` to assign an
available worker. Keep the associated project task for preparation and follow-up. On the published
field-service shift, click :guilabel:`Sign In`, record time, materials, photos, and worksheet
details, then click :guilabel:`Complete`. Use the customer report to collect sign-off and invoice
chargeable work according to its product policy.

For work recorded separately, open :menuselection:`Sales --> To Invoice --> Services & Materials`.
Create a line with the customer order, service product, and quantity. Configure the expense policy
for products that should be recorded and reinvoiced through the same route.

.. _industries/it_hardware/handle-support-and-repairs:

Handle support and repairs
==========================

.. _industries/it_hardware/support-tickets:

Support tickets
---------------

Customers submit the website Helpdesk form with the product, serial number, and issue. The
demonstration uses *ThinkPad X1 Carbon* with serial ``CNC012345``.

Open the ticket in the **Helpdesk** app and use the chatter to agree on the next action. Review the
original delivery and warranty coverage before arranging a return or a chargeable repair.

.. _industries/it_hardware/returns-and-repair-orders:

Returns and repair orders
-------------------------

For a device with a recorded delivery, click :guilabel:`Return` on the ticket, select the product
and quantity, and create the return. Validate the incoming transfer when the device is received.
Returns must refer to a completed delivery; use the customer's actual contact and delivery records
rather than an unrelated order.

Return to the ticket and click :guilabel:`Repair`. Select the return, product, and serial number,
add the repair notes, and confirm the repair order. Click :guilabel:`Start Repair` when work begins
and :guilabel:`End Repair` when it is complete.

For a chargeable repair, send a quotation and obtain acceptance before the work. Create the invoice
for the agreed charges. For warranty work covered without charge, record the repair without adding
an unsupported customer charge.

.. seealso::
   - :doc:`Record field-service interventions and reports
     <../../applications/services/planning/field_service>`
   - :doc:`Manage repair orders <../../applications/inventory_and_mrp/repairs/repair_orders>`

.. _industries/it_hardware/go-further:
.. _industries/it_hardware/additional-apps:

Additional apps
===============

Device documents, recurring support, and supplier and customer payments can be managed alongside
hardware sales and repairs:

* Use the **Documents** app to store installation guides, device paperwork, and support documents.
* Use the **Subscriptions** app to manage recurring support services.
* Use the **Accounting** app to manage sales payments, supplier bills, and service revenue.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
