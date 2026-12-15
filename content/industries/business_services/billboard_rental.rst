:industry_module: billboard_rental
:knowledge_xmlid: billboard_rental.welcome_article

.. _industries/billboard_rental:

================
Billboard rental
================

The **Billboard Rental** industry package helps billboard operators manage campaign inquiries, site
selection, poster installation, and recurring rental billing in Odoo. Each campaign connects a
location, a customer, an installation, and an ongoing rental agreement.

Sales staff can identify suitable billboards on a map, prepare campaign quotations, and track
customer discussions. Confirmed orders feed subscriptions and installation planning, while supplier
bills capture land rental, electricity, and other site costs. Each billboard's overview puts the
related sales, work, revenue, and costs within reach when reviewing its performance.

.. _industries/billboard_rental/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Billboards** app: Review site details, map locations, revenue, costs, and related records.
* The **CRM** app: Follow campaign inquiries and research suitable billboard locations.
* The **Appointments** app: Receive online meeting requests about billboard placements.
* The **Sales** app: Prepare campaign quotations using short- and long-term rental templates.
* The **Subscriptions** app: Follow recurring billboard rental revenue and contract margins.
* The **Planning** app: Assign poster installation work to staff.
* The **Project** app: Follow tasks associated with billboard operations.
* The **Accounting** app: Record supplier bills and allocate site costs analytically.

.. _industries/billboard_rental/prepare-a-billboard-campaign:

Prepare a billboard campaign
============================

Record inquiries in the **CRM** app and use the billboard map and territory information to research
locations that meet the customer's needs.

.. _industries/billboard_rental/customer-inquiries:

Customer inquiries
------------------

Create a lead manually when a customer asks about a particular billboard. Online meeting requests
through ``/book/find-your-spot`` also create opportunities and assign them to a salesperson.

Use **Territory Research** to choose locations and continue the discussion from the opportunity.

.. _industries/billboard_rental/campaign-quotations:

Campaign quotations
-------------------

Create a quotation from the opportunity and select a quotation template for the campaign package.
The templates cover short- and long-term subscription options. Review the billboard, rental period,
and customer details before sending the quotation.

.. _industries/billboard_rental/confirm-contracts-and-plan-installation:

Confirm contracts and plan installation
=======================================

Confirming the sales order starts the subscription, where revenue and margin can be followed. It
also creates an installation shift in the **Planning** app for poster preparation and installation.

Assign the shift to an employee and use its worksheet for the required maintenance checks. Follow
related operations through the order's smart buttons.

To bill recorded services or materials, open :menuselection:`Sales --> To Invoice --> Services &
Materials` and add them to the order.

.. _industries/billboard_rental/record-billboard-costs:

Record billboard costs
======================

Open :menuselection:`Accounting --> Vendors --> Bills` to record supplier costs. Land rental can
apply to one billboard, while an electricity bill can cover several sites.

Use analytic distribution models to allocate the bills to the appropriate billboards. Bill import
and optical character recognition can assist with entering supplier documents.

.. _industries/billboard_rental/review-site-performance:

Review site performance
=======================

Open the main :guilabel:`Billboards` menu to compare each site's balance and locate billboards on
the map. The billboard form provides access to its project, tasks, margin, subscriptions, bills, and
sales. Use these records together when reviewing a site's costs and campaign activity.

.. seealso::
   - :doc:`Create quotations from opportunities
     <../../applications/sales/crm/acquire_leads/send_quotes>`
   - :ref:`Create planning shifts from sales orders <planning/shifts-sales-orders>`

.. _industries/billboard_rental/go-further:
.. _industries/billboard_rental/additional-apps:

Additional apps
===============

Site agreements, customer approvals, and installation vehicles can also be managed alongside
campaigns:

* Use the **Documents** app to organize land rental agreements and campaign artwork.
* Use the **Sign** app to obtain signatures on rental agreements and customer approvals.
* Use the **Fleet** app to follow the vehicles used by installation teams.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
