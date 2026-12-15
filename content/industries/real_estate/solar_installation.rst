:industry_module: solar_installation
:knowledge_xmlid: solar_installation.welcome_article

.. _industries/solar_installation:

==================
Solar installation
==================

The **Solar Installation** industry package helps solar installation businesses manage customer
inquiries, site surveys, system quotations, equipment delivery, installation, and after-sales
service in Odoo. It connects the proposed system and installation team with the completed work and
customer confirmation.

Use the package to plan the installation visit and record its worksheet, photographs, and customer
confirmation. Helpdesk and repair records provide a follow-up route when equipment needs attention
after delivery.

.. _industries/solar_installation/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow installation inquiries, site surveys, and sales activities.
* The **Sales** app: Quote panels, inverters, other equipment, and installation services.
* The **Project** app: Organize installation preparation, tasks, and deadlines.
* The **Inventory** app: Follow equipment deliveries and recorded tracking information.
* The **Planning** app: Assign installation shifts and complete the package’s installation
  worksheets.
* The **Website** app: Present completed installations and collect quotation and support requests.
* The **Sign** app: Request signatures on the installation agreements used by the business.
* The **Helpdesk** app and the **Repairs** app: Follow equipment issues, returns, and repairs.
* The **Invoicing** app: Invoice equipment, installation services, and agreed repair charges.

.. _industries/solar_installation/follow-an-installation-inquiry:

Follow an installation inquiry
==============================

Configure :guilabel:`Request a quote` on the website to create a CRM opportunity. An inquiry can
also be created directly in the **CRM** app after a call or other contact.

Assign the salesperson, record the site and requested system, and move the opportunity to
:guilabel:`Qualified` when the next action is known. Use activities for calls, meetings, and the
site survey. Move the opportunity to **Site Survey** when that visit is arranged.

.. _industries/solar_installation/prepare-the-installation-offer:

Prepare the installation offer
==============================

After reviewing the site information, create the final quotation with the required equipment,
installation services, and payment terms. Use the **Project** app for any preparation or follow-up
tasks needed before the installation.

Send the quotation and confirm it after customer acceptance. The demonstration uses full payment in
advance. Create the appropriate invoice or down-payment invoice for that arrangement and follow the
recorded payment before the installation. Deduct any down payment from the final balance when the
order uses a later final invoice.

Use the **Sign** app for any separate agreement required by the business.

.. _industries/solar_installation/plan-equipment-delivery-and-installation:

Plan equipment delivery and installation
========================================

The package's configured installation service creates one planning shift when its order is
confirmed. Open it in the **Planning** app, assign the installation staff, set the visit date, and
move the shift to :guilabel:`Planned` according to the package's workflow.

Prepare the equipment listed on the order's delivery. Record the quantities and tracking information
for the items taken to the customer site and validate the delivery at the relevant step in the
business's delivery process.

.. _industries/solar_installation/complete-the-installation-worksheet:

Complete the installation worksheet
===================================

Open the worksheet from the installation record and enter the completed work. The package's
:guilabel:`Planning Worksheet Templates` define fields such as start date, end date, plan
information, photographs, and the customer's signature.

Attach the installation images and collect the customer's confirmation. Complete the related project
and planning work once the installation records are ready.

.. _industries/solar_installation/handle-equipment-issues-and-repairs:

Handle equipment issues and repairs
===================================

.. _industries/solar_installation/record-the-support-request:

Record the support request
--------------------------

Customers can submit a ticket by the configured support email, website :guilabel:`Submit a Ticket`
form, or help-page chat channel. Open the resulting record in the **Helpdesk** app and discuss the
issue with the customer.

Create the draft repair with the customer, equipment, and available delivery information. The
package obtains the recorded warranty end date from the equipment delivery.

.. _industries/solar_installation/receive-and-repair-the-equipment:

Receive and repair the equipment
--------------------------------

Arrange the return against the original delivery and validate the incoming transfer when the
equipment arrives. Review the recorded warranty date and coverage before deciding on charges. For
chargeable parts or work, agree on the quotation with the customer before starting the repair.

Assign and confirm the repair, start it when work begins, and complete it when finished. Use the
chatter to keep the Helpdesk team informed of the result. Create the invoice for agreed charges
according to the repair's sales and billing records.

.. _industries/solar_installation/return-the-equipment-and-close-the-request:

Return the equipment and close the request
------------------------------------------

Agree with the customer whether the equipment will be collected or delivered. For collection, record
the handover and customer confirmation. For delivery, complete the outgoing transfer and follow up
with the customer.

Close the Helpdesk ticket when the agreed handover and follow-up are complete.

.. seealso::
   - :doc:`Record field-service work and reports <../../applications/services/planning/field_service>`
   - :doc:`Manage repair orders <../../applications/inventory_and_mrp/repairs/repair_orders>`

.. _industries/solar_installation/go-further:
.. _industries/solar_installation/additional-apps:

Additional apps
===============

Supplier purchasing, installation files, and ongoing service visits can be managed alongside solar
system sales:

* Use the **Purchase** app to order panels, inverters, batteries, and installation supplies.
* Use the **Documents** app to organize site plans, equipment documentation, and signed agreements.
* Use field-service shifts in the **Planning** app to schedule additional on-site servicing and
  record its work.
* Use the **Accounting** app to follow equipment costs, customer payments, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
