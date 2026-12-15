:industry_module: construction_developer
:knowledge_xmlid: construction_developer.welcome_article

.. _industries/construction_developer:

======================
Construction developer
======================

The **Construction Developer** industry package is a complete solution tailored for construction
companies overseeing complex, multi-trade projects. It extends the :doc:`Construction Builder
<construction>` workflow with fine-tuned estimation tools, worksite
material forecasting, advanced work-package scheduling, and progress-driven billing.



.. important::
   **Construction Developer** is built on top of **Construction Builder** and includes all of its
   apps and workflows. Refer to the :doc:`Construction Builder <construction>` documentation for
   lead management, standard quotations, section templates, the quote calculator, change orders,
   tax rebates, document management, standard project setup, planning, timesheets, core invoicing
   methods, and customer support. The sections below focus on the additional capabilities specific
   to **Construction Developer**.

.. _industries/construction_developer/basics:

Basics
======

The main dashboard provides access to every installed app in the database. In addition to the core
**Construction Builder** apps (**CRM**, **Documents**, **Planning**, **Timesheets**, and
**Helpdesk**), **Construction Developer** relies on the following applications for advanced
project execution:

- **Sales**: Prepare bill-of-materials estimates, define contract types, dilute overhead costs, and
  monitor cost changes before sending quotations.
- **Manufacturing**: Manage bills of materials (BoMs) and manufacturing orders used to structure
  and schedule work packages.
- **Inventory** and **Purchase**: Track worksite stock, schedule on-site deliveries, consolidate
  warehouse replenishment across sites, and automate product cost updates.
- **Project**: Manage construction sites, track delivery remarks with internal teams and
  subcontractors, and monitor project margins.
- **Dashboards**: Analyze costs by nature and share progress reports with customers for approval.
- **Invoicing**: Bill customers based on validated delivery progress alongside standard billing
  methods.

.. _industries/construction_developer/prepare-detailed-estimates:

Prepare detailed estimates
==========================

Start a quotation in the **Sales** app and select the appropriate template.

.. note::
   For capturing leads in **CRM**, creating standard quotations, scaling recurring work with
   section templates, using the quotation calculator, handling change orders and extras, or
   configuring construction-specific tax discounts (fiscal positions), refer to the
   :doc:`Construction Builder <construction>` documentation.

.. _industries/construction_developer/bills-of-materials:

Bills of materials
------------------

To generate accurate quotes without rebuilding complex assemblies from scratch, the
**Sales** app is configured to leverage bills of materials directly from the quotation form:

1. Create a new quotation and select the **Carport Construction** quotation template to explore an
   estimate based on bills of materials.
2. Adjust the quoted quantities according to the customer's requirements.
3. Click the **magic-wand** icon on a product line to fine-tune its underlying bill of materials
   for the specific job.
4. Click :guilabel:`Check Cost Changes` before sending the quotation to verify recent cost
   fluctuations, ensuring margins stay protected when supplier prices rise and quotes remain
   competitive when prices drop.
5. Revise the estimate as needed and confirm the order once approved by the customer.

.. note::
   The behavior of :guilabel:`Check Cost Changes` depends on whether a sales price is defined on
   the product:

   - **Defined product price**: Only the sales order line cost is updated, which directly impacts
     the margin without altering the unit price.
   - **Null product price**: Both the cost and the unit price are recomputed to maintain the
     target margin.

Confirming the sales order exposes dedicated smart buttons (such as :guilabel:`WBS` and
:guilabel:`Progress`) to follow execution and billing.

.. tip::
   Maintain reusable bills of materials from :menuselection:`Manufacturing --> Products --> Bills
   of Materials`. Use Odoo's CSV import and export tools to populate or update a large catalog of
   bills of materials in a few clicks.

.. _industries/construction_developer/contract-types:

Contract types
--------------

Because construction estimates can deviate during execution, clarifying who bears the risk of
time or material overruns upfront is essential. Use contract types directly on the quotation to
formalize these terms:

1. On a quotation or sales order, open the :guilabel:`Other Info` tab.
2. In the :guilabel:`Invoicing` section, select the applicable :guilabel:`Contract Type` (such as
   open-book or fixed-price).
3. Select :guilabel:`Per Line` if different order lines follow different agreements; this exposes a
   :guilabel:`Contract Type` column on the order lines so each item can be configured individually.

The selected contract types appear immediately on both the PDF quotation and the online customer
preview.

.. note::
   To prevent accidental over-billing during delivery, quantities that exceed the quoted amount are
   automatically highlighted in **orange** for open-book contracts and in **red** for fixed-price
   contracts. Review these indicators before invoicing.

.. _industries/construction_developer/allocate-overhead:

Allocate overhead
-----------------

When answering calls for tender or preparing lump-sum proposals, project-specific overhead often
needs to be diluted across the quoted lines rather than displayed as a separate fee. Use the
:guilabel:`Discount` button at the bottom of the quotation to distribute overhead:

- **Fixed amount distribution**: Select :guilabel:`Fixed Amount`, enter the total overhead to
  dilute as a **negative value**, and click :guilabel:`Split on Lines`. Odoo converts the amount
  into a percentage and increases each order line proportionally.
- **Percentage distribution**: Select :guilabel:`On All Order Lines` and enter a **negative
  percentage** to mark up all lines directly.

.. note::
   The total discount offset applied is displayed at the bottom of the quotation for internal
   review only and remains hidden from the customer.

.. _industries/construction_developer/organize-delivery-remarks:

Organize delivery remarks
=========================

Capturing on-site observations and tracking outstanding punch-list items ensures clear follow-up
with stakeholders and subcontractors.

.. note::
   For standard project templates, task management, document centralization, and overall project
   margin tracking, refer to the :doc:`Construction Builder <construction>` documentation.

To track remarks for a construction site:

1. Open the project's overview and assign a dedicated :guilabel:`Remarks Project` (create one
   remarks project per construction project to maintain clean traceability).
2. Record remarks directly from a project update under the Remarks tab, or from a
   scheduled calendar meeting's Remarks tab after selecting the related project.
3. Review all remarks for a specific site from the project overview smart buttons, or access
   remarks across all sites from :menuselection:`Project --> Reporting --> Remarks` and filter by
   project.

For each remark, identify the internal :guilabel:`Accountable` user and the external
:guilabel:`Responsible` partner (such as a subcontractor). Remarks projects can be shared with
subcontractors using specific access rights so they can collaborate directly in Odoo.

.. tip::
   To automatically mark a remark as :guilabel:`Done` or :guilabel:`Cancelled` when it reaches a
   specific stage:

   1. Open the remarks Kanban view for the project.
   2. Click the gear icon next to the target stage name and select :guilabel:`Automation`.
   3. Create a new automation, add an :guilabel:`Update Record` action, and set the state to the
      desired value.

   This same stage automation can be applied to standard project tasks.

.. _industries/construction_developer/follow-project-costs:

Follow project costs
====================

While the project :guilabel:`Margin` view (covered in :doc:`Construction Builder <construction>`)
tracks overall revenues and expenses, understanding the balance between workforce, materials, and
equipment is critical for quotation viability and long-term strategy.

Open the **Dashboards** app and select the :guilabel:`Cost Nature` dashboard to break down project
costs by type. Filter the view at the company level, or drill down into a specific sales order or
project—including change orders linked to the same construction site.

.. tip::
   Dashboards are powered by Odoo **Spreadsheet** and can be edited to track additional metrics
   tailored to the business.

.. _industries/construction_developer/supply-materials-to-worksites:

Supply materials to worksites
=============================

.. note::
   For general stock monitoring, reordering rules, purchase orders, and analytic distribution on
   vendor bills, refer to the :doc:`Construction Builder <construction>` documentation.

.. warning::
   On-site stock management and worksite replenishment apply only to products sold with a bill of
   materials whose components are tracked in inventory.

Products backed by bills of materials are configured to be delivered directly to the customer when
their manufacturing orders are processed. Consequently, component requirements are automatically
recorded at the customer's worksite location, giving site managers control over delivery timing.

.. _industries/construction_developer/on-site-stock-and-delivery:

On-site stock and delivery
--------------------------

As a worksite manager, schedule deliveries to the site as needed:

1. Open :menuselection:`Inventory --> Operations --> Replenishment`.
2. Filter by the specific worksite location in the left-hand panel.
3. Select the products required for upcoming work and click :guilabel:`Order` to schedule a
   transfer from the central warehouse (whose planned date can be adjusted as needed).
4. Alternatively, select the :guilabel:`Buy` route on specific product lines (such as ready-mix
   concrete) before clicking :guilabel:`Order` to generate a request for quotation for direct
   supplier delivery to the site. Ensure a vendor is configured on the product form to use this
   route.

.. note::
   Materials located at customer worksite locations remain included in the company's inventory
   valuation until consumed.

.. _industries/construction_developer/warehouse-replenishment:

Warehouse replenishment
-----------------------

Once worksite managers schedule their site transfers, the resulting material demand is consolidated
at the central warehouse:

1. Open :menuselection:`Inventory --> Operations --> Replenishment` for the warehouse location.
2. Click the :guilabel:`Forecast` icon on product lines to review projected material consumption
   over the coming months.
3. Select the needed quantities and click :guilabel:`Order` to create or update requests for
   quotation with suppliers.

Separating on-site scheduling from warehouse procurement allows the inventory manager to pool
demand across all active worksites and negotiate bulk purchases.

.. _industries/construction_developer/update-product-costs:

Update product costs
--------------------

When supplier material prices are volatile, keeping historical purchase prices and product costs
up to date ensures accurate project estimates during quoting. Two automations run upon **purchase
order confirmation** and **vendor bill confirmation**:

- **Vendor pricelist update**: Automatically updates the vendor pricelist in the product's
  Purchase tab to reflect the latest purchase prices and quantities, providing reliable
  reference data for future supplier negotiations.
- **Product catalog cost update**: Automatically updates the product's cost so draft quotations
  can rely on the most recent component costs through bills of materials when clicking
  :guilabel:`Check Cost Changes`.

.. tip::
   Activate the :guilabel:`Product Catalog Cost Update` setting to enable automatic updates to
   product catalog costs.

.. seealso::
   :doc:`Configure reordering rules
   <../../applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules>`

.. _industries/construction_developer/schedule-work-packages:

Schedule work packages
======================

As an alternative to scheduling work solely through project tasks or **Planning** shifts,
**Construction Developer** provides a Work Breakdown Structure (WBS) Gantt view of all
manufacturing orders tied to the project.

Open the :guilabel:`WBS` smart button from the sales order or the project to arrange work packages
along the project timeline.

.. note::
   Actual delivery updates the schedule automatically: recording a delivery before the planned
   start date pulls the start date forward, while recording a delivery after the planned end date
   extends the end date.

.. note::
   For employee shift scheduling in **Planning** and daily or weekly time tracking in
   **Timesheets** (self-recording, manager recording, and monitoring), refer to the
   :doc:`Construction Builder <construction>` documentation.

.. _industries/construction_developer/record-and-invoice-progress:

Record and invoice progress
===========================

Scalable construction items managed with bills of materials can be configured as goods with an
invoicing policy based on **delivered quantities**, allowing partial invoicing of order lines as
work progresses on site.

1. Open the :guilabel:`Progress` smart button from the sales order or the project.
2. For each manufacturing line, fill in the increment fields to record the work completed since the
   previous update. At this stage, the recorded progress is informative only and does not yet
   affect the sales order.
3. Review the recorded quantities with the project team.
4. Select the validated lines and click :guilabel:`Deliver` to apply the increments to the
   delivered quantities on the sales order.
5. Create a regular invoice from the sales order to bill the newly delivered work.

.. _industries/construction_developer/progress-report:

Share progress reports for approval
-----------------------------------

When customer or architect approval is required *before* validating incremental delivery on the
sales order:

1. Open the **Dashboards** app and select the :guilabel:`Progress Report` view.
2. Filter the report by the relevant sales order or project.
3. Share the dashboard view with the customer to obtain sign-off on the proposed progress.

.. tip::
   Edit the :guilabel:`Progress Report` spreadsheet to customize it with the company's logo, name,
   or project references.

.. note::
   For invoicing with simple down payment increments, timesheet-based billing, milestone-based

.. _industries/construction_developer/go-further:
.. _industries/construction_developer/additional-apps:

Additional apps
===============

Extend the construction setup as operational needs grow by integrating additional Odoo apps:

- **Employees**: Manage workforce profiles, skills, and safety certifications.
- **Fleet**: Track construction machinery, vehicles, and maintenance schedules.
- **Website**: Showcase completed projects, present services, and capture online leads.
- **Sign**: Collect legally binding digital signatures on contracts, change orders, and progress
  approvals.
- **Accounting**: Handle advanced financial management, payment reconciliation, and regulatory
  reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
