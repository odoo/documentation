:industry_module: interior_design
:knowledge_xmlid: interior_design.welcome_article

.. _industries/interior_design:

===============
Interior design
===============

The **Interior Design** industry package helps interior design studios manage client inquiries,
proposals, design files, project tasks, supplier orders, and staged billing in Odoo. It connects the
client’s ideas, drawings, and material choices with delivery of the finished space.

Use the package to present a portfolio, arrange site visits, and turn the agreed proposal into
project tasks. Design documents, recorded hours, and purchasing costs stay linked as the team works
toward handover.

.. _industries/interior_design/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app and the **CRM** app: Present the portfolio and follow inquiries and site
  visits.
* The **Sales** app: Prepare proposals with design fees, materials, and labor.
* The **Documents** app and the **Sign** app: Store design files and collect signatures on
  agreements.
* The **Project** app: Follow design phases, revisions, procurement, and handover tasks.
* The **Timesheets** app and the **Planning** app: Record design hours and assign the team’s work.
* The **Purchase** app: Order furniture, materials, and fittings for projects.
* The **Invoicing** app: Bill the client according to the agreed payment stages.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/interior_design/collect-inquiries-and-arrange-site-visits:

Collect inquiries and arrange site visits
=========================================

Use the **Website** app to display the portfolio, featured projects, and services. Organize design
categories such as Residential and Commercial, and configure :guilabel:`Contact Us` to create CRM
leads or opportunities.

Open the inquiry in the **CRM** app. Record the property type, site-visit date, budget, and
requirements using the fields configured for the studio. Follow the inquiry through the pipeline and
use notes and activities for visits and proposal follow-up.

:doc:`Collect inquiries through website forms
<../../applications/websites/website/web_design/building_blocks/forms>`

:doc:`Create quotations from opportunities <../../applications/sales/crm/acquire_leads/send_quotes>`

.. _industries/interior_design/prepare-the-proposal:

Prepare the proposal
====================

Create a quotation from the qualified opportunity. Add the design work and other products, organized
into sections such as **Design Fees**, **Material Costs**, and **Labor Charges**.

Set the quantities, prices, discounts, optional products, and validity date as appropriate. Send the
quotation by email with its PDF and acceptance link. Use Sales reporting to review order trends when
planning the studio's workload.

:doc:`Create and send design quotations
<../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/interior_design/collect-the-design-agreement:

Collect the design agreement
============================

Upload the studio's design agreement in the **Sign** app. Place signature, date, and other required
fields, then send the request to the client. The client completes the document through the signing
link. Keep the signed document with the project's files in the **Documents** app.

:doc:`Document <../../applications/productivity/documents>`

:doc:`Request design-agreement signatures <../../applications/productivity/sign/request_signatures>`

.. _industries/interior_design/organize-design-work:

Organize design work
====================

Confirm the accepted sales order and use :guilabel:`Create Project` to start its linked project when
the project has not already been created by the service-product configuration.

Create tasks for the studio's phases, such as mood board and concept, 3D visualization and
revisions, furniture and materials procurement, and handover. Assign the work and set dates and
priorities, then follow the tasks in the Kanban or Gantt view.

Use the **Timesheets** app to record hours against each task for cost reporting and time-based
billing. Use the **Planning** app to assign design and site work to the relevant staff and
resources.

:doc:`Prepare project templates
<../../applications/services/project/project_management/project_templates>`

:doc:`Timesheets <../../applications/services/timesheets>`

:doc:`Planning <../../applications/services/planning>`

.. _industries/interior_design/purchase-furniture-and-materials:

Purchase furniture and materials
================================

Create a supplier request in the **Purchase** app and link its costs to the project. Choose the
vendor based on price, lead time, and the project's delivery needs. Add the furniture, materials,
and fittings, then send the request for quotation.

Confirm the agreed purchase order. When the goods arrive, open :guilabel:`Receipt`, record the
quantities received, and validate the incoming transfer. Review the project's recorded purchases and
revenue when following profitability.

:doc:`Create and confirm supplier orders
<../../applications/inventory_and_mrp/purchase/manage_deals/rfq>`

.. _industries/interior_design/invoice-stages-and-handover:

Invoice stages and handover
===========================

Define the billing stages agreed with the client. An example is 20% at contract signing, 40% after
material delivery, and the remaining 40% at completion.

Create down-payment invoices from the sales order for the advance stages. At handover, create the
final invoice and deduct previously invoiced down payments so the total is not billed twice.

Send the invoices by email. A configured online payment provider supplies the payment link; invoice
payment status follows the payment and reconciliation records.

:doc:`Create down-payment invoices <../../applications/sales/sales/invoicing/down_payment>`

.. _industries/interior_design/go-further:
.. _industries/interior_design/additional-apps:

Additional apps
===============

Completed projects, design news, and follow-up campaigns can help the studio stay in touch with
prospective and returning clients:

* Use the **Email Marketing** app to share portfolio updates and design advice with client groups.
* Use the **SMS Marketing** app to send messages about studio offers and events.
* Use the **Marketing Automation** app to organize follow-up campaigns for project inquiries.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
