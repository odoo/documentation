:industry_module: wedding_planner
:knowledge_xmlid: wedding_planner.welcome_article

.. _industries/wedding_planner:

===============
Wedding planner
===============

The **Wedding Planner** industry package helps wedding planners manage couple inquiries, quotations,
suppliers, contracts, preparation tasks, project costs, and invoices in Odoo. It connects the
couple’s ideas and agreed proposal with the plans carried through to the wedding day.

Use the package to prepare an itemized offer, create the planning tasks, compare supplier
quotations, and keep shared documents with the work. Project costs and customer invoices provide the
financial records needed to follow each wedding alongside its milestones.

.. _industries/wedding_planner/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow couples from their first inquiry through an accepted offer.
* The **Sales** app: Prepare wedding-package quotations, service orders, and down payments.
* The **Project** app: Organize preparation tasks, subtasks, milestones, and recorded project costs.
* The **Contacts** app: Maintain couples, venues, suppliers, and other wedding partners.
* The **Documents** app: Store and share contracts, mood boards, and floor plans with the relevant
  people.
* The **Purchase** app: Request and compare supplier quotations for each wedding.
* The **Invoicing** app: Invoice planning services and follow customer and vendor payment records.
* The **Events** app: Manage wedding-day registrations and guest check-in when those features are
  used.
* The **Social Marketing** app: Schedule posts and follow activity on supported connected social
  accounts.
* The **Sign** app: Request signatures on client agreements and supplier documents.

Use a separate `Odoo trial database <http://Odoo.com/trial>`__ for the demonstration wedding
records.

.. _industries/wedding_planner/follow-a-couple-s-inquiry:

Follow a couple's inquiry
=========================

Create an opportunity in the **CRM** app with the couple's contact details and the wedding
information needed for the first discussion. Use tags to distinguish requests, and assign the
opportunity to the planner responsible for the follow-up.

Record calls, emails, and meetings with the opportunity. Schedule the next activity and move the
record through the pipeline as the requirements and proposed service become clearer. Use the
calendar smart button to arrange a meeting with the couple.

Prepare a quotation from the opportunity, retain revisions and client responses, and keep accepted
agreements with the related records. Use the **Sign** app when an agreement needs a separate
signature request.

.. _industries/wedding_planner/prepare-the-wedding-quotation:

Prepare the wedding quotation
=============================

Use a quotation template for the relevant wedding package. Add products and service lines, organize
them into sections, and include notes and terms that explain the agreed scope.

Add product costs and enable sales margins in the relevant settings when the planner needs an
estimated margin for the offer. This margin compares sales lines with their recorded costs; it does
not represent the wedding company's final net profit.

Use the quotation builder to add suitable cover and footer pages. Review the quantities, prices, and
payment terms with the couple before confirming the accepted quotation.

.. _industries/wedding_planner/turn-the-service-order-into-a-project:

Turn the service order into a project
=====================================

A service product configured to create a project can generate that project when its sales order is
confirmed. The sample **MyWeddingCompany Service** uses a predefined project configuration. Review
the product's project-creation settings and template before using it for a new wedding.

Open the resulting project and adapt its tasks to the agreed wedding. Assign preparation work, set
deadlines, and use subtasks for details such as venue arrangements, cake tasting, or supplier
confirmations. Record milestones for the key decisions and delivery dates.

Use the project dashboard from its Kanban view to follow tasks, timesheets, milestones, and vendor
bills. Associate supplier costs with the correct project or analytic account when those costs need
to appear in the project's financial view.

.. _industries/wedding_planner/compare-supplier-quotations:

Compare supplier quotations
===========================

Create supplier requests for quotation from the customer project using the package's project
purchasing actions. Add the requested products or services, quantities, and expected dates. Use
vendor pricelists or negotiated agreements where applicable.

Request alternatives from the relevant venues or suppliers, then use :guilabel:`Compare Product
Lines` to compare the available quotations. Review price, scope, and delivery arrangements before
selecting the lines to purchase.

Confirm the chosen purchase order and coordinate the supplier's delivery or service date. Record
goods receipts where stock is involved and review supplier bills against the agreed order and the
wedding's project costs.

.. image:: wedding_planner/comparison-of-supplier-quotation-34375d11dc.png
   :alt: Comparison of supplier quotation lines for a wedding project.

:doc:`Create and compare alternative supplier quotations
<../../applications/inventory_and_mrp/purchase/manage_deals/calls_for_tenders>`

.. _industries/wedding_planner/share-planning-documents-and-request-signatures:

Share planning documents and request signatures
===============================================

Keep contracts, mood boards, floor plans, and other planning files in the **Documents** app.
Organize them by wedding and share the relevant files or folders with the people who need access.
Review sharing permissions before sending a link to a client or supplier.

In the **Sign** app, upload an agreement template, place the required fields, and assign the signing
roles. Send the request to the intended clients or suppliers and follow its status. Keep the
completed agreement with the relevant opportunity or wedding project.

.. _industries/wedding_planner/manage-wedding-day-guest-check-in:

Manage wedding-day guest check-in
=================================

When guest registration is managed in the **Events** app, prepare the event details and registration
records for the wedding. Assign the staff responsible for arrival check-in and use the event's
:guilabel:`Registration Desk` to record attendance as registered guests arrive.

Keep guest check-in alongside the wedding-day tasks and supplier arrangements in the project.
Employee clock-in belongs to the **Attendances** app; guest arrivals use the event registration
records.

.. _industries/wedding_planner/invoice-the-planning-service:

Invoice the planning service
============================

Create the agreed down-payment or service invoice from the sales order. Review its amounts and
payment terms, send it to the client, and follow the recorded payment status.

When preparing the final invoice, deduct applicable down payments according to the selected
invoicing workflow. Review supplier bills and project costs separately from the customer invoice so
the wedding's income and costs remain identifiable.

.. _industries/wedding_planner/share-completed-work-and-upcoming-offers:

Share completed work and upcoming offers
========================================

Connect supported social accounts in the **Social Marketing** app. Prepare and schedule posts for
selected wedding examples, service offers, or planning news, and review the available engagement
measures for those accounts.

Coordinate content preparation and approvals with the team. Use photographs and testimonials that
the company has permission to publish, and connect inquiries from campaigns with the planner
responsible for following them in CRM.

.. _industries/wedding_planner/go-further:
.. _industries/wedding_planner/additional-apps:

Additional apps
===============

Consultation bookings, a portfolio website, and financial reports can support the planner before and
after each wedding project:

* Use the **Appointments** app to let couples book an initial consultation or planning meeting.
* Use the **Website** app to present completed weddings and connect the contact form with CRM
  inquiries.
* Use the **Calendar** app to maintain meetings and shared planning dates alongside client
  follow-up.
* Use the **Accounting** app to follow client payments, supplier bills, and company financial
  reports.
* Use the **Studio** app to configure additional planning fields or stage-based automations when the
  app is available.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
