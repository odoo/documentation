:industry_module: industry_real_estate
:knowledge_xmlid: industry_real_estate.welcome_article

.. _industries/industry_real_estate:

===================
Property management
===================

The **Property Management** industry package helps property managers manage building and unit
records, tenancy offers, rental contracts, recurring charges, and occupancy in Odoo. It connects
each property with its tenants, owners, service providers, and lease history.

Use the package to record properties, prepare tenancy offers, and review vacancies from the
schedule. Contact records keep owners, tenants, and service providers alongside the contracts and
property information.

.. _industries/industry_real_estate/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Leasing** app: Manage property records, rental contracts, and the availability schedule.
* The **Subscriptions** app: Set recurring rent and service billing periods.
* The **CRM** app and the **Sales** app: Follow inquiries and prepare rental or service offers.
* The **Website** app: Present the property-management business and collect inquiries.
* The **Contacts** app: Maintain owners, tenants, and service-provider details.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/industry_real_estate/record-properties:

Record properties
=================

Open :menuselection:`Leasing --> Infrastructure --> Properties` and click :guilabel:`New`. Enter the
unit's building, location, and other property details, then save it. Keep separate records for the
units managed through individual contracts.

.. _industries/industry_real_estate/create-a-rental-contract:

Create a rental contract
========================

Open the subscriptions from the **Leasing** app and click :guilabel:`New`. Select the tenant as
:guilabel:`Customer`, add the rental-fee product, and select the :guilabel:`Property` being rented.

Set the start date, recurring billing period, and contract end date. Add the service charges
included in the agreement and review the contract before starting its recurring billing.

Use the property tab to record entry and exit meter readings, such as water and electricity. These
readings provide the recorded quantities used when preparing utility charges.

.. _industries/industry_real_estate/review-occupancy-and-vacancies:

Review occupancy and vacancies
==============================

Open :menuselection:`Leasing --> Availability` to see contracts in the Gantt view. Follow the active
and future leases and the available periods. Click an empty slot to begin a new rental contract from
the schedule.

.. note::
   The availability view includes properties with at least one current or future contract.
   A property with no such contract does not appear in this view.

.. seealso::
   :doc:`Configure recurring subscription plans <../../applications/sales/subscriptions>`

.. _industries/industry_real_estate/go-further:
.. _industries/industry_real_estate/additional-apps:

Additional apps
===============

Lease documents, signatures, and financial records can be organized alongside the property and
recurring-rent records:

* Use the **Documents** app to store leases, property deeds, and insurance certificates and follow
  renewal dates.
* Use the **Sign** app to request electronic signatures on lease agreements.
* Use the **Accounting** app to manage tenant payments, supplier bills, and financial reporting.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
