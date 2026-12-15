:industry_module: gallery
:knowledge_xmlid: gallery.welcome_article

.. _industries/gallery:

===========
Art gallery
===========

The **Art Gallery** industry package helps art galleries manage artwork records, collector
inquiries, acquisitions, gallery and online sales, and artist commissions in Odoo. It connects the
collection with artists, collectors, visitors, and the agreements supporting consigned pieces.

Use the package to present the collection, follow a buyer's questions, and purchase new works.
Commission plans and signed agreements support consigned pieces, keeping the artist's terms
alongside the sale.

.. _industries/gallery/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app and the **eCommerce** app: Present artworks and process online purchases.
* The **CRM** app: Follow collector inquiries and artwork-sourcing opportunities.
* The **Sales** app: Prepare artwork quotations and record referrals for commissions.
* The **Point of Sale** app: Process purchases made in the gallery.
* The **Contacts** app: Maintain artist, supplier, and collector information.
* The **Inventory** app and the **Purchase** app: Record artwork quantities and receive
  acquisitions.
* The **Sign** app: Collect signatures on artist and consignment agreements.

.. note::
   The Odoo mobile app provides access to the database from a phone.

The demonstration records provide examples of artworks, contacts, and commission plans.

.. _industries/gallery/add-artworks-to-the-collection:

Add artworks to the collection
==============================

1. Open :menuselection:`Sales --> Products` and click :guilabel:`New`. Enter the artwork's name,
   description, artist, and other relevant attributes.
2. Configure inventory tracking and record the available quantity through a receipt or inventory
   adjustment. A unique work normally has one available unit; an edition has its actual print count.
3. Add artwork images and an internal product category, such as Paintings, Sculptures, or Prints.
4. Assign eCommerce categories for pieces offered online, then configure the price and delivery
   information.
5. Click :guilabel:`Go to Website`, arrange the product page, and enable :guilabel:`Published` when
   it is ready.

The demonstration includes **Artist** and :guilabel:`Condition` attributes for filtering the
collection. Add further product images when a piece needs detail views.

.. _industries/gallery/sell-artworks:

Sell artworks
=============

.. _industries/gallery/collector-inquiries-and-quotations:

Collector inquiries and quotations
----------------------------------

Configure the website contact form to create opportunities in the **CRM** app. Open an incoming
request in the :guilabel:`New` stage and use :guilabel:`Send Message` in the chatter to discuss the
buyer's requirements.

Click :guilabel:`New Quotation` to prepare the offer. Select an existing customer or create a
contact before sending the quotation, then add the artwork and agreed services. Confirm the accepted
offer as a sales order and create the invoice according to the order's invoicing policy.

.. _industries/gallery/online-purchases:

Online purchases
----------------

Use the **Website** app to arrange the online gallery with artwork images, descriptions, and prices.
Configure the payment and delivery methods in the **eCommerce** app. Buyers can follow their orders
and invoices through the customer portal.

For works sold by inquiry, configure the zero-price behavior that replaces :guilabel:`Add to Cart`
with a contact link. Apply it to the intended products rather than publishing an unintended free
offer.

.. _industries/gallery/gallery-purchases:

Gallery purchases
-----------------

Open the **Point of Sale** app and click :guilabel:`Open Register`. Scan the artwork barcode or
select the product, add the customer details when needed, and collect payment with a configured
method.

Use the same tracked product records for the gallery and online store so stock movements are
recorded against the collection's available quantities.

:doc:`POS Configuration <../../applications/sales/point_of_sale/use>`

.. _industries/gallery/purchase-artworks:

Purchase artworks
=================

Record an acquisition opportunity in the **CRM** app for the artist or supplier. Include the work's
style, artist, expected price, and availability, and keep the negotiation in the chatter.

In the **Purchase** app, create a request for quotation for the selected vendor. Add the artwork,
quantity, price, and expected delivery date. Confirm the purchase order when the acquisition is
agreed, then send it to the vendor.

When the artwork arrives, open and validate the order's receipt in the **Inventory** app. Create the
vendor bill in the financial apps and register payment according to the agreed terms.

.. _industries/gallery/configure-consignment-commissions:

Configure consignment commissions
=================================

.. _industries/gallery/commission-plans:

Commission plans
----------------

Open :menuselection:`CRM --> Configuration --> Commission Plans` and create the plans used for
artist agreements. Define the product categories and percentage rates to which each plan applies.

The demonstration includes a *50% Split Rate* plan and a *5% Artist's Resale Right* example. These
illustrate the commission configuration; use the rates agreed for each arrangement.

Create partner levels to group the plans and provide a default commission plan. The demonstration
does not require an additional partner-activation workflow.

.. _industries/gallery/artists-and-artworks:

Artists and artworks
--------------------

Open the artist's contact and select :guilabel:`Partner Assignment`. Set the partner level, default
commission plan, and activation level. Use contact tags to distinguish artists and collectors.

Under :menuselection:`Sales --> Products --> Products`, assign each artwork the category used by the
commission plan, such as :guilabel:`Commissions / Standard Split Rate`.

.. _industries/gallery/commission-purchases:

Commission purchases
--------------------

When creating the sales order, select the artist or other relevant contact as the referrer. Confirm
and invoice the order. With the commission plan configured, the workflow creates a purchase order
for that contact containing the associated commission. Review it and process the artist's payment
through the purchasing and billing records.

.. _industries/gallery/manage-artist-agreements:

Manage artist agreements
========================

In the **Sign** app, upload templates for artist and consignment agreements. Place the signature
fields, select the recipients, and send the document for signing.

From records that provide the action, use the gear menu's :guilabel:`Request Signature` option to
initiate the signature request. Keep commission rates, exclusivity, and sales terms in the
agreement.

.. _industries/gallery/go-further:
.. _industries/gallery/additional-apps:

Additional apps
===============

Exhibition preparation, collector communication, and artist reporting can continue beyond an
individual artwork sale:

* Use the **Events** app to publish exhibitions, gallery openings, and artist meetings.
* Use the **Project** app to organize exhibition installation, tasks, and team assignments.
* Use the **Email Marketing** app and the **Social Marketing** app to promote new works,
  exhibitions, and special sales.
* Use the **Marketing Automation** app to organize follow-up campaigns for interested collectors.
* Use the **Memberships** app and the **Subscriptions** app to manage collector benefits, recurring
  services, or VIP access.
* Use the **Accounting** app to manage artist payments, sales records, and localization-specific
  reporting.
* Use the **Studio** app to add consignment fields, configured commission calculations, and tailored
  reports.

Studio is included in the :guilabel:`Custom` plan. Installing it on the :guilabel:`Standard` plan
changes the subscription to Custom; see `Odoo plans and pricing <https://www.odoo.com/pricing>`__.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Extensive localization library <../../applications/finance/fiscal_localizations>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
