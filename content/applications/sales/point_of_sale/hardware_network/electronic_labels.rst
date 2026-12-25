=======================
Electronic shelf labels
=======================

Electronic shelf labels allow you to display product information like prices and barcodes on store
shelves and to synchronize them remotely from the backend. This removes the need to print new labels
when product information changes.

.. note::
   Odoo uses electronic labels from `Pricer <https://www.pricer.com/>`_.

Configuration
=============

Pricer setup
------------

#. `Get in touch with Pricer <https://www.pricer.com/contact>`_ to create and configure your Pricer
   account.
#. Create your stores: one pricer store equates to one physical store.
#. Link as many transceivers as needed to the Pricer store(s).
#. Create the following variables to share product information between your Odoo database system and
   Pricer. These variables act like placeholders on the label template.

   - `itemId`: this holds the unique internal identifier assigned to each product
   - `itemName`: the actual name of the product
   - `price`: the selling price of the product, including any applicable taxes
   - `presentation`: the template name used in Pricer for displaying the product information on the
     label
   - `currency`: the currency of your company (e.g., USD, EUR)
   - `barcode`: the barcode number associated with each product

   .. important::
      The names for these variables must be **identical** in your Pricer database.

#. Create a template named `NORMAL`. This template is used to display information on your digital
   tags.

Once your account, stores, variables, and template are configured on Pricer, you can proceed with
the setup of your Odoo database.

.. important::
   The account associated with your Pricer store must have access to send API requests to Pricer.

Odoo setup
----------

As a pre-requisite, :ref:`activate <general/install>` the :guilabel:`PoS Pricer` module *(technical
name: pos_pricer)* to have all the required features to use Pricer electronic tags.

.. image:: electronic_labels/pricer-module.png
   :alt: Installing PoS Pricer module from Apps

Once the module is activated, configure your :ref:`pricer stores <pricer_tags/stores>` and associate
:ref:`Pricer tags <pricer_tags/tags>` with your products.

.. _pricer_tags/stores:

Pricer stores
~~~~~~~~~~~~~

Similarly to the configuration in Pricer, you need to create one pricer store per physical location.
To do so, go to :menuselection:`Point of Sale --> Configuration --> Pricer Stores`, click
:guilabel:`New`, and fill in the form with the required information:

- :guilabel:`Store Name`: you can put any name of your liking.
- :guilabel:`Pricer Tenant Name`: the name of your company account in Pricer, usually followed by
  `-country_code`. This value is provided by Pricer.
- :guilabel:`Pricer Login`: the login of your Pricer account.
- :guilabel:`Pricer Password`: the password of your Pricer account.
- :guilabel:`Pricer Store ID`: the ID of the related Pricer store as defined on your Pricer
  database.

Once the store is saved, the :guilabel:`Tags` tab appears to :ref:`link Pricer tags to products
<pricer_tags/tags>`.

.. image:: electronic_labels/pricer-stores-setup.png
   :alt: Configuring a Pricer Store

.. note::
   The :guilabel:`Last Update` and :guilabel:`Last Update Status` columns of the stores' list view
   are updated automatically when the tags are updated.

.. _pricer_tags/tags:

Pricer tags
~~~~~~~~~~~

For a label to display specific product information, the label needs to be associated with the
product. To do so:

#. Go to :menuselection:`Point of Sale --> Configuration --> Pricer Stores` and open the store.
#. In the :guilabel:`Tags` tab, click :guilabel:`Add a line`.
#. Fill in the :guilabel:`Pricer Tag Barcode` field by copying the label's ID from the label itself
   or scanning its barcode.
#. Select the product to display on the label in the :guilabel:`Associated Product` field.

.. note::
   - Pricer tag IDs are composed of a letter followed by 16 digits.
   - Tags can also be managed from :menuselection:`Point of Sale --> Configuration --> Pricer Tags`.
   - If you are creating a new product, configure and save it before associating any Pricer tags.

Once a tag is linked, the product variant form shows the :guilabel:`Associated Pricer Store` and
the :guilabel:`Pricer tags ids` in the :guilabel:`Pricer` section of the :guilabel:`Sales` tab.

.. image:: electronic_labels/pricer-product.png
   :alt: Pricer tags linked to a product variant
   :scale: 75%

.. tip::
   - We recommended using a barcode scanner to speed up the encoding process.
   - When setting up Pricer with Odoo for the first time, it is recommended that you configure only
     one product first. Before configuring more products, ensure you can display their information
     on a Pricer tag.

Now that you have a product associated with a Pricer tag, we can send its information to Pricer.

Practical application
---------------------

Odoo automatically sends requests to Pricer to synchronize the tags every 12 hours if you make any
modifications to:

   - Product name, price, barcode, or customer taxes
   - Currency
   - Associated Pricer store or Pricer tags

To force the update:

#. Go to :menuselection:`Point of Sale --> Configuration --> Pricer Stores`.
#. Switch to the list view (:icon:`oi-view-list`) and select the desired store(s).
#. Click :guilabel:`Update tags` to update all tags affected by changes to:

   - Product name, price, barcode, or customer taxes
   - Currency
   - Associated Pricer store or Pricer tags

.. tip::
   The :guilabel:`Update tags` button is also available on the store's form.

.. image:: electronic_labels/update-all.png
   :alt: Update Pricer tags from the stores list

If Pricer has processed and accepted the request, the status field shows :guilabel:`Update
successfully sent to Pricer`. If there is any issue, the system displays an error message.

.. note::
   If a request sent to Pricer fails, the affected products and tags are sent again with the next
   update, whether automatic or forced.

Discount labels
---------------

To display a discount label on a Pricer Tag, you need to link a :ref:`pricelist
<pos/pricing/pricelists>` to the product variant associated with the tag.

To do so, open the product variant form:

#. Go to :menuselection:`Point of Sale --> Products --> Product Variants`.
#. Select the product you want to apply a discount to.

Then, set the desired pricelist:

#. Go to the :guilabel:`Sales` tab.
#. Select a pricelist in the :guilabel:`Pricer Tags Pricelist` field of the :guilabel:`Pricer`
   section.

Once a pricelist is set, the :guilabel:`On Sale Price` field appears, showing the :guilabel:`Sales
Price` with the discount applied.

.. image:: electronic_labels/pricer-sales-pricelist.png
   :alt: Linking a pricelist to a product variant

After updating your electronic labels, a `PROMO` tag should appear on the electronic label,
displaying both the old, crossed-out price and the discounted price.

.. note::
   - Currently, pricelists that offer discounts for purchasing multiple units or derive their prices
     from other pricelists are not supported.
   - Assigning a pricelist to a product variant only affects the electronic label display. Scanning
     the product at the point of sale does not automatically apply the discount.

.. seealso::
   :ref:`pos/pricing/discounts`
