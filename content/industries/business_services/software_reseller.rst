:industry_module: software_reseller
:knowledge_xmlid: software_reseller.welcome_article

.. _industries/software_reseller:

=================
Software reseller
=================

The **Software Reseller** industry package helps software resellers manage license orders, vendor
purchases, keys, renewals, implementation work, and billing in Odoo. It connects each customer’s
license details with the support and consulting services sold alongside the software.

Use the package to follow licenses through request, delivery, and renewal. Project tasks and planned
consultant work keep implementation time linked to the customer order for billing.

.. _industries/software_reseller/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Sales** app and the **Subscriptions** app: Sell software licenses and follow recurring
  agreements.
* The **Purchase** app: Request and purchase the licenses supplied to customers.
* The **Licenses** app: Follow license records, keys, expiration dates, and requested changes.
* The **Project** app: Organize implementation tasks and related customer work.
* The **Planning** app: Assign consultant work to the available staff.
* The **Timesheets** app: Record work delivered on implementation services.
* The **Invoicing** app: Invoice licenses and eligible service time.

.. _industries/software_reseller/sell-and-deliver-a-software-license:

Sell and deliver a software license
===================================

.. _industries/software_reseller/create-the-subscription:

Create the subscription
-----------------------

In the **Sales** app, create a subscription with the customer, recurring plan, and license product.
The example uses **Oracle Database** for five users over one year.

Confirm the agreement. The package's configured license product creates a draft purchasing record
for the vendor and a license-management task in :guilabel:`New Requests`.

.. _industries/software_reseller/purchase-the-license:

Purchase the license
--------------------

Open the purchasing record from the subscription's smart button. Send the request for quotation to
the vendor, review the price, and confirm the purchase order. Record the license information
provided by the vendor when the request is fulfilled.

.. _industries/software_reseller/complete-and-send-the-license-record:

Complete and send the license record
------------------------------------

Return to the customer order and open its license task. Enter the required software-specific
properties, such as environment, version, key, and licensed capacity. The example values include
**Production**, version **20.0.1**, and key **XYZ**; replace them with the actual vendor
information.

Assign the responsible account manager and set the deadline to the license's expiration date.

To send the information to the customer, click :guilabel:`Send message` in the chatter, open the
full composer, and select :guilabel:`Send licenses` from the three-dot menu on its lower toolbar.
Adapt the email template to include the relevant setup instructions and attachments.

.. _industries/software_reseller/follow-license-status-and-renewals:

Follow license status and renewals
==================================

Open :guilabel:`Licenses` to review the customer's license records. The package provides three
views:

* :guilabel:`Licenses by Software` groups records in the Kanban view.
* :guilabel:`All Licenses` lists the records for general review.
* :guilabel:`Licenses to rework` lists licenses needing periodic action.

Maintain the properties used by each software type. For example, the information needed for a
user-based license differs from a license based on processors or other capacity. Use the chatter for
customer discussions and license-delivery messages.

The configured scheduled action changes a license to :guilabel:`Changes Requested` when its key
expires within 15 days. Follow those records to arrange the required update with the vendor and
customer.

Renew the subscription from the sales order when the customer continues the agreement. The package
keeps the existing license task, where the renewed key and expiration details are updated.

.. _industries/software_reseller/sell-implementation-services-with-a-license:

Sell implementation services with a license
===========================================

.. _industries/software_reseller/prepare-the-implementation-offer:

Prepare the implementation offer
--------------------------------

Create a quotation using **Odoo Standard Implementation**. The template combines the license with
services billed from recorded time. The demonstration sells service days while consultants record
hours; keep the configured units and their conversion consistent.

Set optional development services on the product's :guilabel:`Sales` tab when they should be offered
with the standard package.

After acceptance, confirm the order. The demonstration template creates the purchasing record for
the Odoo license, its license task, three service tasks, and 200 hours of work to plan. The
generated quantities follow the products and service lines included in the order.

Follow the license purchase and delivery through the same workflow used above. Invoice the license
line when eligible under its invoicing policy; time-based services become invoiceable as their
billable work is recorded.

.. _industries/software_reseller/plan-consultant-work:

Plan consultant work
--------------------

In the **Planning** app, create shifts for **Business Need Analysis** and **Odoo Configuration**.
Assign the required staff and dates; schedule **Training & Support** for the later phase.

With employee roles and availability configured, use :guilabel:`Auto Plan` beside
:guilabel:`Publish` to assign eligible staff. Review and publish the schedule so consultants receive
their assignments.

.. _industries/software_reseller/record-and-invoice-delivered-services:

Record and invoice delivered services
-------------------------------------

Consultants record their work in the **Timesheets** app or on the relevant project task. Link
billable time to the sales-order service item so it contributes to that line's delivered quantity.

At the billing date, open :menuselection:`Sales --> Orders to Invoice`, select the eligible order or
orders, and create the invoices for delivered services. Review, confirm, and send them, then follow
payments in the **Invoicing** app.

.. seealso::
   - :doc:`Renew subscriptions <../../applications/sales/subscriptions/renewals>`
   - :doc:`Configure staff roles and shifts <../../applications/services/planning>`

.. _industries/software_reseller/go-further:
.. _industries/software_reseller/additional-apps:

Additional apps
===============

An online service catalog and financial follow-up can support recurring license sales and consulting
engagements:

* Use the **Website** app and the **eCommerce** app to present software and service offers and
  accept configured online orders.
* Use the **Accounting** app to follow supplier bills, customer payments, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
