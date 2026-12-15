:industry_module: library
:knowledge_xmlid: library.welcome_article

.. _industries/library:

=======
Library
=======

The **Library** industry package helps libraries manage memberships, item loans, due dates, returns,
catalog reservations, and community activities in Odoo. It connects items borrowed at the counter or
reserved online with the borrower and their return records.

Use the package to apply member prices, process loans at the counter, and prepare online
reservations for collection. Events and website pages provide a place for the library's community
activities alongside the lending work.

.. _industries/library/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Point of Sale** app: Process loans, membership purchases, and service charges.
* The **Return** app: Follow due dates, returned quantities, and late-return reminders.
* The **Subscriptions** app: Manage membership plans and member prices.
* The **Contacts** app: Maintain borrower details, barcodes, and portal access.
* The **Website** app and the **eCommerce** app: Present the catalog and accept collection
  reservations.
* The **Events** app: Publish library activities and manage registrations.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/library/configure-memberships:

Configure memberships
=====================

Open the :guilabel:`Membership Subscription` product in the **Subscriptions** app. On
:guilabel:`Recurring Prices`, set the price for the monthly or yearly plan. Under
:menuselection:`Subscriptions --> Products --> Pricelists`, adapt **Members Pricelist** to define
the member prices for loans and services.

Create the customer's subscription, choose the recurring plan, add **Membership Subscription**, and
confirm it. Create the first invoice and follow subsequent billing and renewals. The active
subscription applies its configured member pricing.

Add a barcode to the customer's contact record for counter identification. A membership sale can
also be processed in Point of Sale by selecting **Membership Subscription** from the services
category. Review the resulting subscription and billing records to avoid recording the same fee
twice.

Follow memberships that need renewal or closure, and configure expiry reminders where needed.

:doc:`Configure membership recurring plans <../../applications/sales/subscriptions>`

.. _industries/library/prepare-the-catalog:

Prepare the catalog
===================

Create items individually or import them from the product list using the provided spreadsheet
template. With Barcode Lookup configured, enter an item's barcode to retrieve available product
information from the lookup database.

Use internal product categories for classification, eCommerce categories for the online catalog, and
Point of Sale categories for the counter display. Publish the items offered through the website.

`Barcodelookup <https://www.barcodelookup.com/>`__

:doc:`Barcode Lookup <../../applications/inventory_and_mrp/barcode/setup/barcodelookup>`

.. _industries/library/process-loans:

Process loans
=============

1. Open the **Point of Sale** app and start the library's session.
2. Select the borrower or scan their contact barcode.
3. Scan or select the items being borrowed.
4. Collect any loan or service charge using a configured payment method.
5. Validate the transaction.

The workflow creates return orders according to the rental periods. Items with different periods,
such as seven days for games and 21 days for books, have separate return orders.

.. important::
   Point of Sale quantities represent the number of items borrowed. To extend a loan, change
   :guilabel:`Scheduled return date` in :guilabel:`Return` rather than increasing the product
   quantity.

Use product categories, a receipt printer, and employee login when configuring the counter's daily
workflow.

:doc:`Payment Methods <../../applications/sales/point_of_sale/payment_methods>`

:doc:`Point of Sale <../../applications/sales/point_of_sale>`

.. _industries/library/manage-returns:

Manage returns
==============

.. _industries/library/loan-period-rules:

Loan-period rules
-----------------

In :guilabel:`Return`, configure the period rules with their names, lead times, and Point of Sale
categories. The first matching rule in the sequence applies.

Use :guilabel:`Standard` as the fallback when no specific category rule applies. A rule without
categories applies across categories, so place general rules after any more specific rules.

.. _industries/library/returned-quantities:

Returned quantities
-------------------

Open :guilabel:`Return` and locate the order by borrower name, company, or contact barcode. The
secondary product search supports a product barcode, name, or reference.

Open the order and click :guilabel:`Validate` when all items have been returned. For a partial
return, enter only the quantities received; the remaining items stay on a new return order.

Filter for late returns and send the predefined reminder from the order's chatter. Configure
automated reminders where the library uses them, then follow responses and remaining loans.

:doc:`Email templates <../../applications/general/companies/email_template>`

.. _industries/library/manage-online-reservations:

Manage online reservations
==========================

.. _industries/library/borrower-access:

Borrower access
---------------

Open the borrower in the **Contacts** app and check the pricelist under the sales settings. In the
gear menu, select :guilabel:`Grant portal access`, then confirm with :guilabel:`Grant Access`. The
borrower receives an email link to the online catalog.

Follow incoming reservation notifications and set aside the requested items for collection so they
remain available for the borrower.

.. _industries/library/collection-at-the-counter:

Collection at the counter
-------------------------

Open the Point of Sale session. In the three-dot menu, select :guilabel:`Quotation/order`, find the
reservation, and click :guilabel:`Settle the order`. Complete the transaction using the normal loan
workflow.

.. _industries/library/catalog-without-reservations:

Catalog without reservations
----------------------------

To use the demonstration's browse-only catalog configuration, open the website pricelists. Remove
the website from the default pricelist's :guilabel:`eCommerce` tab, then assign it to the website
pricelist. Enable :guilabel:`Prevent Sale of Zero Priced Product`.

This setup depends on the website pricelist's zero-priced catalog items: visitors can view them
without placing a zero-price reservation.

.. _industries/library/publish-library-activities:

Publish library activities
==========================

Use the **Events** app for reading groups, lectures, workshops, and conferences. Create the event,
configure registration and reminder emails, and publish it on the website.

Use the **Website** app to explain library policies, customize the contact form, and present new
arrivals and community activities.

:doc:`Events <../../applications/marketing/events>`

:doc:`Build library website pages <../../applications/websites/website/web_design/building_blocks>`

.. _industries/library/go-further:
.. _industries/library/additional-apps:

Additional apps
===============

Member reminders, event announcements, and financial records can support the library's lending and
community activities:

* Use the **WhatsApp** app to communicate return reminders and collection information to members.
* Use the **Social Marketing** app to promote events and new catalog arrivals.
* Use the **Accounting** app to manage membership and service payments and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
