:industry_module: condominium
:knowledge_xmlid: condominium.welcome_article

.. _industries/condominium:

======================
Condominium management
======================

The **Condominium** industry package helps property managers manage building records, ownership
changes, shared expenses, contributions, and association meetings in Odoo. It connects each
condominium's setup and recurring charges with day-to-day owner and tenant requests.

Teams can prepare management quotations, organize the handover, and define the buildings and
properties in each association. Distribution keys use property shares or meter readings to allocate
charges, while separate companies keep each condominium's accounting associated with the right
entity. Meeting agendas, recorded votes, and owner support complete the workflow around the
financial and property records.

.. _industries/condominium/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Condominium** app: Define buildings, properties, ownership and tenancy histories, meters,
  and distribution keys.
* The **CRM** app: Follow inquiries about new building management contracts.
* The **Contacts** app: Maintain owners, tenants, prospective associations, and supplier details.
* The **Sales** app: Prepare management quotations and split fund requests or service charges by
  property.
* The **Subscriptions** app: Generate recurring charges from the configured plans.
* The **Accounting** app: Record supplier bills, allocate costs, and review each condominium's
  accounts.
* The **Project** app: Organize handovers, maintenance, renovation work, and resident requests.
* The **Documents** app: Store bylaws, insurance policies, contracts, and other association records.
* The **Timesheets** app and the **Employees** app: Record staff work against buildings and maintain
  property manager records.
* The **Calendar** app: Prepare general meetings, record votes, and share meeting reports.
* The **Helpdesk** app: Follow owner and tenant requests and the work needed to resolve them.

.. _industries/condominium/acquire-a-management-contract:

Acquire a management contract
=============================

Record a prospective association in the **CRM** app and prepare a quotation in the **Sales** app.
The **Kick-Off Quote** template includes the initial fees and additional services, such as recurring
contributions and hourly work. Adapt its prices and attach the terms and conditions.

When the quotation is accepted, open the prospect in the **Contacts** app and convert it into a
condominium.

:doc:`Prepare management quotations
<../../applications/sales/sales/sales_quotations/create_quotations>`

:doc:`Quotation Template <../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/condominium/organize-the-handover:

Organize the handover
---------------------

Confirmation creates projects from the **Kick-Off Template**. Review the tasks for contracts,
condominium and property setup, opening accounts, audits, meter readings, document and insurance
analysis, the kick-off meeting, and requests for working and reserve funds.

Adapt the template to include the tasks required for the association's handover.

:doc:`Prepare reusable handover projects
<../../applications/services/project/project_management/project_templates>`

.. _industries/condominium/set-up-buildings-and-properties:

Set up buildings and properties
===============================

Create a company for the condominium from :menuselection:`Settings --> Companies`. Use the top-right
company selector to work in the condominium's company when configuring its property and accounting
records.

Open the **Condominium** app, complete the association's information, and add suppliers to its
address book. Create the buildings, then add the properties within each building, such as
apartments, studios, penthouses, and garages.

:doc:`Companies <../../applications/general/companies>`

.. _industries/condominium/property-records:

Property records
----------------

For each property, record:

* Its name or identifier, building, type, floor, and area.
* The owner and tenant histories.
* Tags for relevant information.
* A parent property where applicable, such as an apartment associated with a garage.
* Meter readings used to allocate consumption costs.

.. _industries/condominium/distribution-keys:

Distribution keys
-----------------

Create distribution keys for the charges that need to be shared:

* **Shares**: Populate the key with properties and calculate initial ratios from their areas. Adjust
  the ratios or include a subset of properties when the charge applies to only part of the
  association.
* :guilabel:`Meter readings`: Select the meter used to calculate consumption over a reporting
  period.

Keep the property composition and ownership histories current before allocating charges.

.. _industries/condominium/request-funds-and-management-fees:

Request funds and management fees
=================================

Working funds cover common operating costs, such as utilities, insurance, maintenance, and cleaning.
Reserve funds cover exceptional expenses. Management service fees are billed by the management
company.

1. Select the company issuing the charge. Use the condominium's company for its fund requests and
   the management company's company for management fees.
2. Create a quotation in the **Sales** app with the condominium as the customer.
3. Select the distribution key.
4. For recurring charges, select a monthly or yearly plan, set its start date, and use recurring
   products.
5. Add the relevant products, such as **Working Fund**, **Reserve Fund**, or **Service Fees**, and
   review the prices.
6. Click :guilabel:`Split by Property`. The original quotation is canceled and replaced by
   quotations for the current owners covered by the key, with a line for each property they own.
7. Open the generated quotations from the sales-order smart button and review them.
8. Select the quotations and use :guilabel:`Actions` and select :guilabel:`Confirm`.
9. Send the invoices generated by the recurring plan. For nonrecurring charges, post and send the
   invoices when required.

:doc:`Subscription <../../applications/sales/subscriptions>`

.. _industries/condominium/distribute-supplier-costs:

Distribute supplier costs
=========================

Record vendor bills in the **Accounting** app, selecting the supplier and expense lines. Use
:guilabel:`Distribute Cost` from a booked bill, or open :menuselection:`Condominium --> Purchase -->
Distributions` to review allocations at confirmation or periodically.

Select the distribution key and enter the period where relevant. The bill's distribution tab
contains the allocation inputs. For a cost belonging to one owner, set the line's analytic
distribution to that owner's account.

.. _industries/condominium/choose-the-allocation-period:

Choose the allocation period
----------------------------

* A share-based key without dates allocates costs to current owners.
* A share-based key with dates allocates costs across the ownership periods and property ratios.
  This can be used for an annual insurance charge spanning an ownership change.
* A meter-based key requires start and end dates and readings for the relevant properties.

For meter-based allocations, the closest readings to the period boundaries determine consumption. A
reading near an ownership change is needed to distinguish consumption between successive owners.

.. _industries/condominium/manage-accounts-and-owner-access:

Manage accounts and owner access
================================

Follow the working fund and reserve fund through their separate bank accounts and configure bank
integration where needed. Upload vendor bills and use invoice automation to assist with data entry.
Review the balance sheet and profit and loss reports for the selected condominium.

.. important::
   The package does not configure the chart of accounts or the account mappings for products and
   categories. Have the accountant configure these for the applicable fiscal localization before
   using the live accounting workflow.

`Artificial Intelligence <https://www.odoo.com/app/invoice-automation>`__

:doc:`Accounting <../../applications/finance/accounting>`

.. _industries/condominium/owner-access:

Owner access
------------

Create user accounts for owners who need direct access for review duties. Restrict each account to
the relevant condominium and the required permissions, using read-only access where appropriate.

Review the subscription implications of these accounts when agreeing management fees, and keep
access limited to owners who need it. Update access when their responsibilities change.

:doc:`Access Rights <../../applications/general/users/access_rights>`

.. _industries/condominium/organize-general-meetings:

Organize general meetings
=========================

1. Create the meeting in the **Calendar** app.
2. In :guilabel:`Attendees`, click :guilabel:`Search More`, select the condominium filter, and
   choose the association to invite its owners.
3. Prepare the agenda and create the proposed decisions in :guilabel:`Motions`.
4. Select the distribution key used for owner voting ratios.
5. Send the agenda before the meeting.
6. For each motion, select the decision criteria, take discussion notes, and record owner votes.
7. Preview the meeting report and send it to the owners.

Past meetings are available from the :guilabel:`Owners` menu in the **Condominium** app. Calendar
synchronization can keep these meetings alongside staff members' other appointments.

:doc:`Calendar <../../applications/productivity/calendar>`

.. _industries/condominium/handle-owner-and-tenant-requests:

Handle owner and tenant requests
================================

Use the **Helpdesk** app to collect requests through the team's email address. Assign tickets,
record follow-up, and track time when work needs to be billed separately from the management fees.

.. tip::
   Keep owner and tenant contacts current, use tags to distinguish stakeholder groups, and review
   meter readings and allocation inputs before distributing costs. Reusable quotation, project,
   and account templates help keep the setup consistent across associations.

:doc:`Helpdesk <../../applications/services/helpdesk>`

.. _industries/condominium/go-further:
.. _industries/condominium/additional-apps:

Additional apps
===============

Owner agreements, shared records, and member communications can complement condominium management:

* Use the **Sign** app to obtain signatures on property agreements and approvals.
* Use the **Email Marketing** app to send association newsletters and management updates.
* Use the **Website** app to present management services, collect inquiries, and provide member
  pages.
* Use the **VoIP** app to organize calls with owners and management contacts.
* Use the **Studio** app and the **Dashboards** app to adapt association workflows and reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
