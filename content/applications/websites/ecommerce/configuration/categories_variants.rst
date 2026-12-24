=======================
Categories and variants
=======================

Odoo eCommerce provides multiple ways to configure, :doc:`present
<../../ecommerce/ecommerce_design/catalog>`, and sell different product options to customers while
organizing products by category for a better overview and smoother navigation.

.. _ecommerce/categories_variants/product-variants:

Product variants
================

:doc:`Product variants </applications/sales/sales/products_prices/products/variants>` are different
versions of the same product, created by combining :ref:`attributes <products/variants/attributes>`
like color, size, material, etc., which can lead to differences in price and/or availability.

To configure product variants for a product:

#. Go to :menuselection:`Website --> Configuration --> Settings`.
#. Scroll down to the :guilabel:`eCommerce` section and enable the :guilabel:`Product Variants`
   feature.
#. Access the :ref:`product form <ecommerce/products/product-form>` and go to the
   :guilabel:`Attributes & Variants` tab.
#. Click :guilabel:`Add a line` and select the relevant attribute and its values. Repeat this step
   for each additional attribute.

The product variants are created automatically (or not) based on the :ref:`attribute's
configuration <products/variants/attributes>`.

.. seealso::
   :doc:`/applications/sales/sales/products_prices/products/variants`

.. _ecommerce/categories_variants/variant-images:

Variant images
--------------

You can assign specific images to individual product variants to ensure that customers see the
relevant images when selecting a particular variant. To do so, open the main product form, navigate
to the :guilabel:`eCommerce` tab, scroll down to the :guilabel:`Media` section, and add the relevant
images. By default, these images apply to :guilabel:`All` variants. To assign images to specific
variants, click the :guilabel:`Apply to attributes` dropdown menu on the relevant image card and
select the applicable attributes.

On the :ref:`product page <ecommerce/product_page/image-customization>`, images matching the
selected variant's attributes are displayed first, followed by images assigned to :guilabel:`All`
variants.

.. tip::
   - Images that do not apply to the selected variant are greyed out.
   - When images are added directly from the variant form, the relevant attributes are assigned
     automatically.
   - You can also specify which images are displayed on the :ref:`product card of the shop page
     <ecommerce/products/images>`.

.. example::
   Consider the `Customizable Desk` with the attributes `White` and `Custom`. Images with these
   attributes assigned are displayed in the order in which they appear in the :guilabel:`Media`
   section, followed by images applicable to :guilabel:`All` variants.

   .. image:: categories_variants/attributes-media-section.png
      :alt: Media section with assigned attributes.
      :scale: 70%

   On the product page, the first applicable attribute-specific image is displayed first, followed
   by the other matching images. Images assigned to :guilabel:`All` variants are displayed
   afterward.

   .. image:: categories_variants/attribute-images-product-page.png
      :alt: Order of the images on the product page.
      :scale: 50%

.. _ecommerce/categories_variants/attributes:

Attributes
----------

Attributes refer to the characteristics of a product, such as its color or material. Each attribute
includes a set of values.

.. image:: categories_variants/attributes-values.png
   :alt: Attributes and variants of your product
   :scale: 75%

Once your attributes are :ref:`created <products/variants/attributes>`, navigate to the
:guilabel:`eCommerce` tab of the attribute form and configure the following options to control
where and/or how they appear on the website:

- :guilabel:`Filter`: Set the field to :guilabel:`Visible` to make the attribute available in the
  shop's filter section.
- :guilabel:`On Product Cards`: Set the field to :guilabel:`Visible` or :guilabel:`Hover` to display
  attributes on the product card on the shop page. These options are only available when
  :ref:`variants are created instantly for the attribute <products/variants/attributes>`. When
  :guilabel:`On Product Cards` is enabled, the :guilabel:`Show Thumbnails` option can be toggled to
  show a product variant image instead of the attribute values.

.. tip::
   Access all attributes by going to :menuselection:`Website --> eCommerce --> Attributes`.

It is also possible to add a variant picture on the product card on the shop page. To do so, go to
the product form, click the :icon:`graph_2` :guilabel:`Variants` :ref:`smart button
<products/variants/variants-smart-button>`, select a variant, and click the :icon:`edit`
:guilabel:`(Edit)` icon to add a picture for each variant. Make sure that the :ref:`Show Thumbnails
<ecommerce/categories_variants/attributes>` option is enabled on the attribute form.

.. image:: categories_variants/variants-show-thumbnails.png
   :alt: Variant thumbnails on product card.

.. _ecommerce/categories_variants/attribute-categories:

Attribute categories
~~~~~~~~~~~~~~~~~~~~

To group similar attributes under the same section when :ref:`comparing products
<ecommerce/products/additional_features/product-comparison>`, select the relevant
:guilabel:`Category` in the :guilabel:`eCommerce` tab of the attribute form or create a new one.
Click the :icon:`arrow_forward` :guilabel:`(Internal link)` icon next to the category name to:

- Rename the category.
- Change its :guilabel:`Sequence`.
- Reorder the :guilabel:`Related Attributes` to define the order in which they are displayed in
  the comparison summary.
- Add attributes to the category by clicking :guilabel:`Add a line`.

.. image:: categories_variants/attribute-categories.png
   :alt: Comparison summary page with attribute categories.

.. _ecommerce/categories_variants/categories:

Shop categories
===============

E-commerce-specific categories are used to organize products into groups, making it easier for
customers to browse the online store.

.. image:: ../ecommerce_design/catalog/category-quick-access-top.png
   :alt: Category quick access in the toolbar.

To create categories, go to :menuselection:`Website --> eCommerce --> Categories`, and click
:guilabel:`New`. On the category form, you can:

- Add a :guilabel:`Category` name (required).
- Enter a :guilabel:`Parent` category.
- Restrict it to a specific :guilabel:`Website`.
- Enable the :guilabel:`Not in Shop` option to hide the category from the main shop page, e.g., when
  creating a dedicated category for promotional product selections.
- Add products to the category in the :guilabel:`Products` tab.
- In the :guilabel:`Description` tab:

  - Write a category :guilabel:`Description`. It is displayed on the :ref:`category page
    <ecommerce/catalog/customize-layout>` of the :doc:`catalog <../ecommerce_design/catalog>`, below
    the breadcrumbs.
  - Add a :guilabel:`Cover Image` for the category. This image is only displayed in the
    :guilabel:`Categories` snippet of the :ref:`eCommerce blocks
    <ecommerce/catalog/catalog-blocks>`.

.. tip::
   - You can also assign categories to products directly from the :ref:`product form
     <ecommerce/products/product-form>` by navigating to the :guilabel:`Shop` section of the
     :guilabel:`eCommerce` tab and selecting the relevant :guilabel:`Categories`.
   - It is also possible to :ref:`prevent direct sales for specific categories
     <ecommerce/prices/hide-prices>`.

.. note::
   - A single product can belong to multiple e-commerce categories.
   - Define how to :ref:`display categories <ecommerce/catalog/categories>` on the shop page.
   - Categories that do not contain any products are not visible on the shop page.

.. seealso::
   :doc:`products`
