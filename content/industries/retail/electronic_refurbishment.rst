:industry_module: electronic_refurbishment
:knowledge_xmlid: electronic_refurbishment.welcome_article

.. _industries/electronic_refurbishment:

========================
Electronic refurbishment
========================

The **Electronic Refurbishment** industry package helps electronics refurbishers manage device
purchasing, identification, grading, serial-numbered inventory, resale, and accounting in Odoo. It
follows a device from a generic incoming item to an identified model with a condition grade.

Teams can record acquisition costs, qualify devices through product conversions, and offer the
graded stock through sales quotations or the online store. Delivery serial numbers link each unit to
its customer, while the accounting workflow follows the purchase and sale records used for the
configured VAT margin scheme.

.. _industries/electronic_refurbishment/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Purchase** app: Acquire secondhand devices and record supplier orders, condition, and
  purchase costs.
* The **Inventory** app: Track serial numbers and convert incoming products into identified, graded
  stock.
* The **Sales** app and the **eCommerce** app: Offer qualified devices and apply prices for their
  condition variants.
* The **Accounting** app: Follow purchase and sales records and prepare the configured margin-scheme
  adjustments.

.. _industries/electronic_refurbishment/purchase-secondhand-devices:

Purchase secondhand devices
===========================

Use the **Purchase** app to buy generic products, such as **Smartphone**, or specific models, such
as **Odoo Phone 19**. Review the vendor, quantities, purchase prices, and product variants before
confirming the order.

When the device's condition is known at purchase, select that condition on the order and record its
corresponding acquisition cost. Otherwise, receive it as a product awaiting qualification. Keep the
purchase invoice with the acquisition records.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/electronic_refurbishment/identify-and-grade-devices:

Identify and grade devices
==========================

Open the inventory replenishment view and use the package's product-conversion tools to qualify
incoming devices. A conversion can replace a generic item with its identified model or change a
:guilabel:`To Qualify` variant to a condition grade such as **Good** or **Premium**.

The configured conversion can also be used on a stock move, allowing the technician to record the
product's identified model or condition as part of the inventory workflow. Keep the unit's
serial-number traceability associated with the conversion and the subsequent stock operations.

`Product Conversion <https://apps.odoo.com/modules/saas-19.4/product_conversion>`__

:doc:`Track products by serial number
<../../applications/inventory_and_mrp/inventory/product_management/product_tracking/serial_numbers>`

.. _industries/electronic_refurbishment/sell-qualified-products:

Sell qualified products
=======================

1. Make the graded products available in the **Sales** app or the **eCommerce** app catalog.
2. Disable :guilabel:`To Qualify` variants for sale when they are not ready to ship.
3. Set price extras for condition attributes so the final price reflects the selected grade.
4. Review sales-order availability before confirming delivery commitments.
5. Record the exact serial number during delivery to identify the unit supplied to the customer.

Follow stock availability and reservations when selling through several channels. The delivered
serial number provides the reference needed for later returns or service work.

:doc:`Configure condition variants and price extras
<../../applications/sales/sales/products_prices/products/variants>`

:doc:`Publish graded products online <../../applications/websites/ecommerce/configuration/products>`

.. _industries/electronic_refurbishment/prepare-vat-margin-scheme-adjustments:

Prepare VAT margin-scheme adjustments
=====================================

Use the margin-scheme workflow only for transactions eligible under the applicable regime. Configure
the taxes and accounts for that regime with the accountant before using the live periodic adjustment
process. The `European Commission's margin-scheme overview
<https://taxation-customs.ec.europa.eu/taxation/vat/vat-special-schemes_en>`__ explains the EU
scheme.

:doc:`Accounting <../../applications/finance/accounting>`

.. _industries/electronic_refurbishment/purchase-and-sale-records:

Purchase and sale records
-------------------------

In the **Accounting** app, select the reporting period and filter the margin calculation to the
products covered by the configured scheme. Exclude new goods and other transactions outside that
scheme. Review the purchase and sales values used for the period.

Keep both acquisition and customer invoices complete: the calculation depends on the recorded
purchase cost and sale value.

.. _industries/electronic_refurbishment/periodic-adjustment:

Periodic adjustment
-------------------

The configured periodic workflow uses a journal entry to regularize the margin:

1. Review the period's margin and the transactions included in the report.
2. Create the adjustment entry using the accounts configured for the scheme.
3. Add the line reversing the margin amount.
4. Add the corresponding line with the appropriate margin-scheme VAT tax.
5. Review the accounts, signs, tax calculation, and reporting period before posting.

Use the package's dedicated margin-scheme invoice tax where appropriate. Review its invoice
presentation and legal mentions against the applicable fiscal localization; the periodic margin
adjustment remains separate from the customer-facing invoice presentation.

.. note::
   A negative margin does not establish a right to carry it into another period. Use a postponed
   adjustment only where the applicable scheme permits it, following the accountant's configured
   method. Set the adjustment schedule to the business's actual reporting obligations.

.. tip::
   Scan serial numbers during warehouse and delivery work, review stock awaiting qualification
   regularly, and use a consistent grading scale, such as Fair, Good, and Premium. Reconcile
   margin-scheme records at the configured reporting intervals.

.. _industries/electronic_refurbishment/go-further:
.. _industries/electronic_refurbishment/additional-apps:

Additional apps
===============

Device returns, component recovery, and technician scheduling can support the refurbishment
workflow:

* Use the **Repairs** app to follow returns, screen replacements, and warranty service on delivered
  devices.
* Use the **Manufacturing** app to organize disassembly, recovered components, and refurbishment
  operations with bills of materials.
* Use the **Employees** app and the **Planning** app to record technician skills and schedule
  laboratory and repair shifts.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
