:industry_module: corporate_gifts
:knowledge_xmlid: corporate_gifts.welcome_article

.. _industries/corporate_gifts:

===============
Corporate gifts
===============

The **Corporate Gifts** industry package helps personalized gift suppliers manage online inquiries,
quotations, product variants, purchasing, and customization tasks in Odoo. It connects the
customer's selected products with the artwork and production needed for T-shirts, shirts, hats,
keyrings, and mugs.

Customers can buy individual products through the webshop or request a quotation for a company
order. Staff can purchase the required sizes and colors, collect the customer's logo, and follow the
design and printing tasks through to delivery. The package's task-based production flow keeps the
artwork, quantities, and customer order connected throughout the job.

.. _industries/corporate_gifts/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app and the **eCommerce** app: Present gift products and collect online purchases
  or custom quotation requests.
* The **CRM** app: Follow company inquiries and arrange customer meetings.
* The **Sales** app: Quote product variants and personalization services.
* The **Purchase** app: Order clothing and other gift products in the required quantities.
* The **Inventory** app and the **Barcode** app: Receive variant quantities and deliver customized
  products.
* The **Project** app: Follow artwork preparation and screen-printing tasks.
* The **Documents** app: Organize logos and the final artwork versions.
* The **Studio** app: Provide the configured stage automation between design and printing tasks.

.. _industries/corporate_gifts/collect-gift-inquiries:

Collect gift inquiries
======================

Present products in the webshop with size and color variants. T-shirt images change when the
customer selects another color. Use :guilabel:`Request a Quote` for company orders; the form creates
an opportunity in the **CRM** app with the request details and the customer's logo when supplied.

Schedule a meeting from the opportunity and prepare the quotation in the **Sales** app. Use the
product catalog to add gifts such as keyrings and mugs.

.. _industries/corporate_gifts/purchase-product-variants:

Purchase product variants
=========================

Create a purchase order for **B&C** and add **B&C Inspire Women**. Use the variant quantity grid to
order the required sizes and colors. The example includes:

* Red: 5 small, 10 medium, 25 large, and 10 extra-large.
* Purple: 10 small, 8 medium, 20 large, and 12 extra-large.

Review stock from the product catalog at the bottom of the order. On arrival, validate the receipt
for the purchased quantities.

.. _industries/corporate_gifts/quote-personalized-products:

Quote personalized products
===========================

The range supports screen printing, embroidery for products such as shirts and hats, and printed
logos applied to mugs.

For an order of 20 T-shirts with a pocket logo:

1. Create a quotation with the **Pocket Serigraphy** template.
2. Review its two service lines: one setup charge for creating the printing frame and a printing
   quantity of 20.
3. Add the T-shirt product and use the size grid to enter the required quantities.
4. Print or preview the quotation and send it to the customer.
5. Confirm the accepted order to create the frame-preparation and printing tasks.

.. _industries/corporate_gifts/prepare-artwork-and-printing-frames:

Prepare artwork and printing frames
===================================

1. Open the task in **Logo Design** and move it to :guilabel:`Request Logo`.
2. The configured automation emails the customer to request the artwork.
3. When the customer replies with the logo, it is attached to the task.
4. Review the file quality, move the task to **Frame Creation**, and mark it :guilabel:`Done` when
   ready.

Completing the frame task moves the corresponding **Serigraphy** task to :guilabel:`Frame Received`
and sets its indicator to green through the configured Studio automation.

Logos are available in the :guilabel:`Logo Design` workspace under :guilabel:`Project` in The
**Documents** app. Tag the final version to distinguish it from earlier files.

.. _industries/corporate_gifts/print-and-deliver-the-order:

Print and deliver the order
===========================

Open the task in **Serigraphy** and review the quantities on its linked sales order. Move it to
:guilabel:`In Printing` when work starts and :guilabel:`Done` when printing is complete.

The package tracks this production through project tasks. When the products are ready, open the
delivery in the **Inventory** app or the **Barcode** app and deliver the 20 customized T-shirts.

.. seealso::
   - :doc:`Configure product variants
     <../../applications/sales/sales/products_prices/products/variants>`
   - :doc:`Create quotations from opportunities
     <../../applications/sales/crm/acquire_leads/send_quotes>`

.. _industries/corporate_gifts/go-further:
.. _industries/corporate_gifts/additional-apps:

Additional apps
===============

Customer approvals, production schedules, and campaign follow-up can support personalized gift
orders:

* Use the **Sign** app to collect approval of artwork or order agreements.
* Use the **Planning** app to schedule design and customization teams.
* Use the **Accounting** app to follow customer payments, supplier bills, and order finances.
* Use the **Email Marketing** app to announce gift ranges and seasonal corporate offers.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
