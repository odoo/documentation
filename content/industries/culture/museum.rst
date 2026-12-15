:industry_module: museum
:knowledge_xmlid: museum.welcome_article

.. _industries/museum:

======
Museum
======

The **Museum** industry package helps museums manage admission slots, ticket sales, memberships,
collection records, shop sales, and staff schedules in Odoo. It connects the visitor experience with
acquisitions, loans, exhibitions, and the teams welcoming guests.

Use the package to offer timed entry, record acquisitions and loans, and arrange staff shifts. The
website gives visitors a place to discover exhibitions, buy tickets, support the museum, and learn
about membership benefits before arriving.

.. _industries/museum/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Events** app: Configure entrance slots, ticket types, and visitor registrations.
* The **Website** app and the **eCommerce** app: Present exhibitions and sell tickets, memberships,
  and shop products online.
* The **Point of Sale** app: Take entrance and souvenir-shop payments.
* The **Subscriptions** app: Manage recurring museum memberships.
* The **Frontdesk** app: Use the package’s membership kiosk for entry checks.
* The **Inventory** app: Maintain artwork records and follow retail stock.
* The **Purchase** app: Order collection acquisitions and retail items.
* The **Sign** app: Request signatures on loan and display agreements.
* The **Planning** app: Schedule entrance, gallery, and guide shifts.
* The **Contacts** app: Maintain artists, donors, lenders, and visitor contacts.
* The **Invoicing** app: Follow invoices and vendor bills for museum activities.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/museum/manage-admission-and-memberships:

Manage admission and memberships
================================

.. _industries/museum/configure-entrance-tickets:

Configure entrance tickets
--------------------------

Create a **Museum Entrance** event in the **Events** app. Enable :guilabel:`Multiple Slots`, then
use :guilabel:`Slots` to set the entry times and capacity. Add the ticket products and prices for
the museum's admission categories, such as adults, children, and seniors.

Prepare the event's website page with entry options and visiting information. Configure the
confirmation message that sends the ticket to the attendee.

.. _industries/museum/sell-at-the-entrance-or-online:

Sell at the entrance or online
------------------------------

At the front desk, open the **Point of Sale** app session, select the configured event ticket and
entry slot, and take payment using the enabled payment methods.

Online, visitors open the same event page, choose a slot and ticket type, and complete checkout.
Their ticket includes a barcode for arrival. Open :menuselection:`Events --> Registration Desk` to
scan the badge or select the attendee and record entry. See the :doc:`Registration Desk
documentation <../../applications/marketing/events/registration_desk>` for the check-in workflow.

For a multi-entry card, create a ticket with the appropriate :guilabel:`Entry Limit`. The package's
**10 entries card** demonstrates how the same ticket can be used for several visits.

.. _industries/museum/manage-museum-memberships:

Manage museum memberships
-------------------------

Create a service product, such as **Annual Museum Pass**, and link it to the relevant
:guilabel:`Membership Level`. Configure its recurring plan in the **Subscriptions** app when the
membership is billed periodically, and publish it online when visitors should purchase through the
website.

The package applies the membership level to the contact after the relevant purchase and assigns a
membership barcode. Open the :guilabel:`Frontdesk` kiosk to scan or enter that barcode. The
package's entry check uses the contact's eligible ongoing subscription.

.. _industries/museum/maintain-collection-records:

Maintain collection records
===========================

.. _industries/museum/record-purchases-donations-and-loans:

Record purchases, donations, and loans
--------------------------------------

Create a product record for each artwork with its name, description, artist, and value. Use the gear
menu's :guilabel:`Edit Properties` action to define the extra information the museum records.

Record the acquisition type and the related information:

* :guilabel:`Purchase`: create the vendor bill and record receipt of the artwork.
* **Donation**: record the donor and the artwork's location in its internal description.
* **Loan**: record the expected return date and schedule an activity to arrange the return.

For example, a sculpture received on loan needs a collection record, the lender's details, the loan
agreement, and a reminder ahead of its return date.

.. _industries/museum/request-signatures-for-display-agreements:

Request signatures for display agreements
-----------------------------------------

For a paid display agreement, create the vendor bill for the agreed charge. Use the **Sign** app to
request signatures on the contract, then attach the signed agreement to the related record. An
unpaid loan agreement can also be signed and attached without creating a vendor bill.

Prepare a **Display Rights Agreement** template with the required fields. Where the package's
vendor-bill action is available, open its gear menu and click :guilabel:`Request Signatures`. Select
the template and artist or lender, set the signing order, and send the request.

.. _industries/museum/run-the-souvenir-shop:

Run the souvenir shop
=====================

Create a **Point of Sale** app configuration for the boutique. Add books, prints, and souvenirs with
their prices, images, and vendor information. Configure the product taxes and payment methods used
by the shop.

Assign products to the relevant sales categories. Use :guilabel:`Restrict Categories` in the
sales-point settings to control the products shown at the entrance and in the shop.

Open the shop session, add the customer's products, and take payment. Enable the required cash,
card, or gift-voucher methods before using them. Print or email the receipt after checkout.

.. _industries/museum/serve-visitors-in-the-cafe:

Serve visitors in the café
==========================

For a museum café, configure an additional restaurant sales point in the **Point of Sale** app. Add
its food and drink products, floor plan, and preparation options to follow café orders separately
from entrance and souvenir-shop sales.

.. _industries/museum/present-exhibitions-and-support-options-online:

Present exhibitions and support options online
==============================================

Build the museum website with its branding and practical visitor information. Add an exhibition page
with current and upcoming displays, artwork images, and artist introductions.

Link the entrance event pages for online ticket sales. For memberships, create a page that explains
the benefits and links to the membership purchase option.

Use the :guilabel:`Add Donation` block on a donations page to collect contributions. A collection
page can also embed an interactive artwork presentation through an iframe when that presentation is
available from a compatible provider.

.. _industries/museum/schedule-museum-staff:

Schedule museum staff
=====================

Set the museum's operating hours, such as 10 a.m. to 6 p.m., Tuesday through Sunday. Define roles
for front desk staff, gallery attendants, and tour guides, then assign roles and availability to the
relevant employee records.

Create shifts in the **Planning** app. Use :guilabel:`Auto Plan` to assign eligible employees
according to the configured roles, availability, and shift requirements. Publish the schedule so
staff receive their assignments through the planning portal or email.

When a shift changes, update the planning record and publish the revised assignment.

.. seealso::
   :doc:`Request signatures on display agreements
   <../../applications/productivity/sign/request_signatures>`

.. _industries/museum/go-further:
.. _industries/museum/additional-apps:

Additional apps
===============

Donor follow-up, café service, and visitor feedback can complement the museum's admission and
exhibition work:

* Use the **CRM** app to follow donor, sponsor, and partner conversations.
* Use the **Employees** app to maintain staff records, roles, and working schedules.
* Use the **Surveys** app to collect visitor feedback after exhibitions and events.
* Use the **Accounting** app to follow acquisitions, shop revenue, donations, and financial
  reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
