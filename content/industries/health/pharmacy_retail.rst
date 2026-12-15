:industry_module: pharmacy_retail
:knowledge_xmlid: pharmacy_retail.welcome_article

.. _industries/pharmacy_retail:

========
Pharmacy
========

The **Pharmacy** industry package helps retail pharmacies manage supplier orders, lot-based stock,
expiration dates, wholesale quotations, counter sales, and invoicing in Odoo. It follows each batch
from vendor receipt and storage through delivery or retail checkout.

Use the package to maintain product and contact information, record expiration dates, and prepare
quotations and invoices for business customers. Point of Sale supports the retail checkout,
including the pharmacy's configured payment methods and promotions.

.. _industries/pharmacy_retail/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Contacts** app: Maintain customers, vendors, manufacturers, and doctor records.
* The **Purchase** app: Request vendor prices and order pharmacy products.
* The **Inventory** app: Follow receipts, storage locations, product lots, and expiration dates.
* The **Sales** app: Prepare wholesale quotations with the customer’s assigned pricelist.
* The **Point of Sale** app: Take retail payments and apply configured promotions.
* The **Invoicing** app: Invoice wholesale deliveries and follow payment status.

.. _industries/pharmacy_retail/maintain-company-contact-and-product-information:

Maintain company, contact, and product information
==================================================

Record the company’s :guilabel:`Drug License Number` and :guilabel:`Drug License Date` in its
company form. The package uses those fields on its outgoing documents. Maintain the same fields on
the relevant business-customer and vendor contacts.

Use :menuselection:`Contacts --> Manufacturers` for manufacturer information and
:menuselection:`Contacts --> Doctors` for doctor records, including their :guilabel:`Registration
Number`.

On products, use the :guilabel:`Medical Type` and :guilabel:`Therapeutic Classification` attributes
to maintain the package's classifications. Use product tags for generic or ingredient names so
products can be found by those names as well as by the product description.

.. _industries/pharmacy_retail/purchase-products-and-receive-lots:

Purchase products and receive lots
==================================

.. _industries/pharmacy_retail/request-prices-and-confirm-the-purchase:

Request prices and confirm the purchase
---------------------------------------

Create a request for quotation in the **Purchase** app for a product such as **Acetratine 10 mg**.
Select the vendor and quantity, send the request, and record the vendor's price. Confirm the
purchase order after reviewing the offer.

Maintain vendor lead times and configure replenishment purchasing for regularly stocked products
when the pharmacy needs quantity-based reordering.

For stock-managed goods, confirmation creates the expected receipt. Open it when the products
arrive.

.. _industries/pharmacy_retail/record-quantities-and-expiration-dates:

Record quantities and expiration dates
--------------------------------------

Configure the product for lot tracking and expiration dates before recording its incoming batches.
On the receipt, scan or enter the product, lot number, and received quantity. Enter the expiration
information on the relevant lot record.

The example receipt contains 100 units split between two lots:

.. list-table:: Example lot quantities
   :header-rows: 1
   :widths: 50 50

   * - Lot number
     - Quantity
   * - AC-001
     - 40
   * - AC-002
     - 60

Enter the expiration date shown on each received batch rather than copying an old example date.
Review the received quantities and validate the receipt.

.. _industries/pharmacy_retail/store-products-in-the-assigned-rack:

Store products in the assigned rack
-----------------------------------

Configure a putaway rule for the product's storage destination. In the example, the rule places
**Acetratine 10 mg** in **WH/Stock/Rack 2**.

The putaway rule determines the destination for the incoming product according to the configured
warehouse route. Complete any remaining storage transfer when the warehouse uses more than one
receiving step.

.. _industries/pharmacy_retail/sell-to-business-customers:

Sell to business customers
==========================

.. _industries/pharmacy_retail/prepare-the-wholesale-quotation:

Prepare the wholesale quotation
-------------------------------

Create a quotation in the **Sales** app for **Rite Care Pharmacy**. Add 100 units of **Acetratine 10
mg** and select the :guilabel:`Wholesale (B2B)` pricelist assigned to the customer.

The demonstration's matching pricelist rule gives a 7% discount. Review the price and quantities,
then send the quotation and confirm it after acceptance.

.. _industries/pharmacy_retail/deliver-the-specified-lots:

Deliver the specified lots
--------------------------

Open the delivery from the confirmed sales order. In the product line's detailed operations, select
the lots and quantities to supply. The example uses 40 units from **AC-001** and 60 from **AC-002**.

Review the selected lots, their expiration information, and the reserved quantities. Record the
quantities actually dispatched and validate the delivery. Reservation alone does not mark the goods
as delivered.

.. _industries/pharmacy_retail/invoice-the-delivery:

Invoice the delivery
--------------------

For the demonstrated delivery-based billing, set the product's invoicing policy to delivered
quantities. After validating the delivery, return to the sales order and click :guilabel:`Create
Invoice`. The invoice uses the eligible delivered quantity and the order's agreed pricing.

Review the invoice, confirm it, and send it to the customer. Follow payment status in The
**Invoicing** app.

.. _industries/pharmacy_retail/take-retail-payments:

Take retail payments
====================

.. _industries/pharmacy_retail/prepare-products-and-promotions:

Prepare products and promotions
-------------------------------

Configure the retail the **Point of Sale** app with its products, payment methods, and promotion
rules. The demonstration includes **Himalaya Baby Powder 100 g** and a **Buy 2 Get 1** promotion.

Open the session and add three units of the product. Enter or scan the lot number required for the
sale; the example uses **A-003**. Apply the configured promotion and review the reward so the
customer is charged for two units with the third included as the reward.

.. _industries/pharmacy_retail/complete-checkout:

Complete checkout
-----------------

Select an enabled payment method, such as :guilabel:`Cash`, :guilabel:`Bank`, or :guilabel:`Customer
Account`. For a cash order totaling $191.59, enter $200 received; the change is $8.41. These amounts
illustrate the payment calculation and depend on the products and prices in the order.

Validate the payment and print or email the receipt. The recorded order retains the sold products,
quantities, and entered lot information.

.. seealso::
   - :doc:`Configure product expiration dates
     <../../applications/inventory_and_mrp/inventory/product_management/product_tracking/expiration_dates>`
   - :doc:`Configure putaway rules
     <../../applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/putaway>`

.. _industries/pharmacy_retail/go-further:
.. _industries/pharmacy_retail/additional-apps:

Additional apps
===============

Supplier documents, physical stock counts, and wholesale payment follow-up can be organized
alongside the pharmacy's purchasing and sales records:

* Use the **Documents** app to organize supplier certificates, licenses, and purchasing attachments.
* Use the **Barcode** app to scan products and lots during configured receipts, transfers, and stock
  counts.
* Use the **Accounting** app to follow vendor bills, wholesale balances, payments, and financial
  reporting.
* Use the **Studio** app to adapt forms and recorded product or contact information to the
  pharmacy’s processes.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
