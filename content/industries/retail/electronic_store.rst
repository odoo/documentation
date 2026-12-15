:industry_module: electronic_store
:knowledge_xmlid: electronic_store.welcome_article

.. _industries/electronic_store:

=================
Electronics store
=================

The **Electronics Store** industry package helps electronics and appliance retailers manage supplier
orders, serial-numbered stock, counter sales, delivery, installation, and after-sales support in
Odoo. It connects the sale of each unit with its installation and service records.

Staff can receive and identify products, agree delivery and installation with the customer, and
assign the installation work. Warehouse scanning and service reports keep the physical delivery and
on-site job recorded, while website support requests provide a route for after-sales questions about
the equipment.

.. _industries/electronic_store/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Purchase** app: Order appliances and other products from suppliers.
* The **Inventory** app and the **Barcode** app: Receive serial-numbered products, reserve stock,
  and scan deliveries.
* The **Sales** app: Quote products and installation services with the agreed payment terms.
* The **Project** app and the **Field Service** app: Schedule installation tasks and record customer
  sign-off.
* The **Point of Sale** app: Sell products at the counter and arrange later delivery.
* The **Website** app and the **Helpdesk** app: Collect support requests for products and their
  serial numbers.

.. _industries/electronic_store/set-up-and-receive-store-products:

Set up and receive store products
=================================

Create a supplier request in the **Purchase** app for a product such as **LG Dual Inverter Window
Air Conditioner**. Review the vendor, quantities, and price, then confirm the agreed purchase order.

When the goods arrive, open :guilabel:`Receipt`, enter the serial numbers for tracked products, and
validate the received quantities. Keep the serial number associated with the unit through delivery.

.. _industries/electronic_store/quote-products-and-installation:

Quote products and installation
===============================

1. Create a quotation in the **Sales** app and select the customer.
2. Add the appliance and the corresponding installation service, such as **Air Conditioner
   Installation**.
3. Select a quotation template when appropriate and review quantities and prices.
4. Set the agreed payment terms. The demonstration offer uses **30 % Advance Rest on Installment**.
5. Confirm the order and review its delivery and installation task.
6. Set the expected installation date according to the customer's availability.

.. _industries/electronic_store/reserve-and-deliver-products:

Reserve and deliver products
============================

Review the delivery's product availability and reserve the required stock. In the configured daily
reservation workflow, reserve the products for the deliveries planned that day. If stock is missing,
record the situation in the delivery's chatter and arrange the next step with the team.

Open the delivery in the **Barcode** app, scan the product and its serial number, and validate the
delivery for the quantities being sent to the customer.

.. _industries/electronic_store/complete-installation-work:

Complete installation work
==========================

1. Open the **Project** app and select :guilabel:`Air Conditioner Installation`.
2. Use the Gantt view and search controls to find and assign the installation tasks.
3. On the mobile app, open the assigned job from :guilabel:`My Tasks` and review the route and
   customer.
4. Move the task to :guilabel:`In Progress` and follow the product's installation guidelines.
5. Record notes and complete the worksheet and service report.
6. Obtain the customer's signature and mark the task as :guilabel:`Done`.

Keep the signed service report with the task for later customer support.

.. _industries/electronic_store/handle-product-support-requests:

Handle product support requests
===============================

The website's the **Helpdesk** app form collects the complaint and product information. For example,
a request about the LG air conditioner can include serial number ``804KCPY43321`` so the team can
identify the delivered unit.

Submit the form, then follow and assign the resulting ticket in the **Helpdesk** app.

.. _industries/electronic_store/counter-sales-with-later-delivery:

Counter sales with later delivery
=================================

In the **Point of Sale** app, select the customer and add the products. At payment, use
:guilabel:`Ship Later` before completing checkout when the goods need a separate delivery. Follow
the resulting inventory operation to arrange shipment or delivery to the customer.

.. seealso::
   - :doc:`Track products by serial number
     <../../applications/inventory_and_mrp/inventory/product_management/product_tracking/serial_numbers>`
   - :doc:`Configure field-service interventions and worksheets
     <../../applications/services/planning/field_service>`

.. _industries/electronic_store/go-further:
.. _industries/electronic_store/additional-apps:

Additional apps
===============

Installation staffing, product records, customer campaigns, and financial reporting can support the
store:

* Use the **Planning** app to coordinate installation crews and their availability.
* Use the **Documents** app to organize product manuals, warranties, and supplier files.
* Use the **Email Marketing** app to announce new products and store offers.
* Use the **Accounting** app to reconcile customer payments and supplier bills and review store
  results.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
