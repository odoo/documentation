=====
Egypt
=====

.. _egypt/installation:

Installation
============

:ref:`Install <general/install>` the following modules to get all the features of the Egyptian
localization:

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Egypt - Accounting`
     - `l10n_eg`
     - Default :ref:`fiscal localization package <fiscal_localizations/packages>`
   * - :guilabel:`Egyptian E-invoice Integration`
     - `l10n_eg_edi_eta`
     - :ref:`Egyptian Tax Authority (ETA) e-invoicing integration <egypt/e-invoicing>`

Additionally, the following modules are available but must be manually :ref:`installed
<general/install>`.

.. list-table::
   :header-rows: 1

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Egypt E-Invoicing`
     - `l10n_eg_edi_eta`
     - Integration with the ETA portal to send and sign invoices to the tax authorities.
   * - :guilabel:`Egypt E-Receipts (POS)`
     - `l10n_eg_edi_pos`
     - Submission of POS sales receipts to the ETA and printing of ETA-compliant receipts.
   * - :guilabel:`Egypt - Internet of Things`
     - `l10n_eg_iot`
     - Integration module of hardware devices with Odoo.

.. _egypt/e-invoicing:

E-invoicing
===========

.. note::
   The :guilabel:`Egypt - E-Invoicing` (`l10n_eg_edi_eta`) must be installed for e-invoicing with
   Odoo.

.. _egypt/e-invoicing-eta-portal:

ETA registration
----------------

To obtain the API credentials for the integration with Odoo, first register your database on the ETA
portal:

#. Log into the `ETA portal <https://invoicing.eta.gov.eg>`_ for production databases, or the
   `pre-production portal <profile.preprod.eta.gov.eg>`_ for testing purposes.

#. Select :guilabel:`View Taxpayer Profile` in the user menu.
#. In the :guilabel:`Reprensentatives` section, click :guilabel:`Register ERP`.
#. In the :guilabel:`Add ERP System` form, enter `Odoo`, select a :guilabel:`Client Secret`
   expiration, and click :guilabel:`Register`.
#. Copy and *store* the :guilabel:`Client ID`, :guilabel:`Client Secret 1`, and :guilabel:`Client
   Secret 2`. The portal **does not display them again** once the window is closed.

.. note::
   - Credentials for both production and pre-production portals are obtained through the ETA and
     must be requested for access.
   - If the secrets were not saved, click the three dots next to the ERP entry under
     :guilabel:`Representatives`, select :guilabel:`Regenerate Secrets`, and update the credentials
     in Odoo.

Configuration
-------------

To connect the Odoo database to the ETA portal, go to :menuselection:`Accounting --> Configuration
--> Settings` and scroll to the :guilabel:`Egypt E-Invoicing (ETA)` section. Then, select an
:guilabel:`API mode`:

- :guilabel:`Demo`: Odoo uses internal settings to simulate a valid ETA connection without
  credentials.
- :guilabel:`Pre-production (Testing)`: intended for testing purposes. Connects using the
  pre-production environment credentials (:guilabel:`Client ID` and :guilabel:`Secret Key`)
  :ref:`obtained from the ETA
  <egypt/e-invoicing-eta-portal>`.
- :guilabel:`Production (Live)`: live environment with real documents. Connects using the production
  environment credentials (:guilabel:`Client ID` and :guilabel:`Secret Key`) :ref:`obtained from the
  ETA <egypt/e-invoicing-eta-portal>`.

Click :guilabel:`Save` when done.

Journal ETA setup
~~~~~~~~~~~~~~~~~

To send invoices to the ETA, a **sales** journal must be configured:

#. Go to :menuselection:`Accounting --> Configuration --> Journals` and open the journal of the
   company or branch whose type is sales.
#. Click the :guilabel:`Advanced Settings` tab and fill out the following info in the
   :guilabel:`ETA` section:

   - :guilabel:`Branch`: select the issuing company from the list of :doc:`contacts
     <../../essentials/contacts>`.
   - :guilabel:`Activity Code`: pick the activity your company or branch is registered for.
   - :guilabel:`Branch ID`: the branch identifier issued by the ETA. Enter `0` if the company has
     only one branch.

.. note::
   - A contact type depends on the :guilabel:`Tax ID` field. If it is filled out, then the contact
     type is **company**, if left empty, it is **individual**.
   - The contact selected in the :guilabel:`Branch` field must be a company, *not* an individual,
     and its :guilabel:`Address` and :guilabel:`Country` fields filled out.

Customers
~~~~~~~~~

To send e-invoices to customers, the recipient's :doc:`contact form <../../essentials/contacts>`
must be filled out with:

- :guilabel:`Address`
- :guilabel:`Country`
- :guilabel:`Tax ID`

  - Enter the company registry number for companies, or the national ID for individuals.

Products
~~~~~~~~

The ETA requires specific information contained in the product's form for e-invoicing. To configure
these, go to :menuselection:`Accounting --> Customers --> Products`, and select a product to
configure.

In the :guilabel:`General Information` tab:

- Set a :guilabel:`Product Type` (:guilabel:`Goods`, :guilabel:`Service`, or :guilabel:`Combo` for
  products that are both goods *and* services);
- Select a :ref:`unit of measurement <inventory/product_replenishment/configuration>` for the
  :guilabel:`Sales Price` field.

In the :guilabel:`Accounting` tab:

- In the :guilabel:`Egypt Electronic Invoicing` section, enter the :guilabel:`ETA Code` registered
  for this product on the ETA portal.

Taxes
~~~~~

Sales taxes in Odoo are pre-configured with an ETA code mapping matching their ETA tax type and
subtype according to the ETA's `tax type table <https://sdk.preprod.invoicing.eta.gov.eg/codes/tax-types/>`_.

To check the ETA code configured on a sales tax, go to :menuselection:`Accounting --> Configuration
--> Taxes` and verify the :guilabel:`ETA Code (Egypt)` field.

.. _egypt/e-invoicing-usb-authentication:

USB authentication
~~~~~~~~~~~~~~~~~~

Each person electronically signing invoices needs a specific USB key to authenticate and send
invoices to the ETA portal through Odoo. The following companies provide the required USB keys and
their installation drivers:

- `Egypt Trust <https://www.egypttrust.com/>`_
- `El Delta Electronic Systems <https://www.el-deltatrust.com/>`_
- `Misr for Central Clearing <https://www.mcsd.com.eg/>`_
- `FixedMisr <https://fedis.com.eg/>`_

.. _egypt/e-invoicing-virtual-iot:

Windows virtual IoT installation
********************************

The :doc:`Windows virtual IoT <../../general/iot/windows_iot>` acts as a bridge between the computer
where the USB key is plugged and your Odoo database. Follow its installation instructions, including
connecting the Windows virtual IoT to the database. Once installed, copy the **proxy** token by:

#. Activating the :doc:`developer mode <../../general/developer_mode>`.
#. Go to :menuselection:`IoT --> IoT Boxes` and open the virtual IoT box.
#. Open the :guilabel:`Technical Information` tab, copy the :guilabel:`Proxy Token`, and save it.

.. _egypt/e-invoicing-usb-configuration:

Configure the USB key
*********************

Once the Windows virtual IoT is installed, configure your USB key by going to
:menuselection:`Accounting --> Configuration --> Thumb Drive` and clicking :guilabel:`New`:

#. Select the :guilabel:`Company`.
#. Enter the :guilabel:`ETA USB Pin` provided by the USB key provider.
#. Paste the **proxy** token in the :guilabel:`Access Token` field.
#. Click :guilabel:`Get certificate` and allow the certificate pop-up.

Signing and sending e-invoices
------------------------------

Invoices must be signed before being sent to the ETA. To sign an invoice:

#. Open the *posted* invoice and click :guilabel:`Sign (ETA)`;
#. Click :guilabel:`Send`, select :guilabel:`To ETA`, and click :guilabel:`Send` again.

To sign and send several invoices at once, go to :menuselection:`Accounting --> Customers -->
Invoices`, and tick the invoices to sign. Once selected, click :icon:`settings` :guilabel:`Actions`
and click :guilabel:`Sign Invoice (ETA)`. Then,


