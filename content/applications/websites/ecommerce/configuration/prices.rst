======
Prices
======

Odoo offers multiple options for configuring prices in e-commerce. For example, you can define
:ref:`taxes <ecommerce/prices/taxes>`, apply :ref:`prices per unit
<ecommerce/prices/price-per-unit>`, offer :ref:`discounts <ecommerce/prices/discounts>`, and set up
:ref:`pricelists <ecommerce/prices/pricelists>`. You can also :ref:`prevent direct sales and hide
prices <ecommerce/prices/hide-prices>`.

.. _ecommerce/prices/taxes:

Taxes
=====

To add a tax to a product, you can either set a tax in the :guilabel:`Sales Taxes` field of the
product form or use :doc:`fiscal positions
</applications/finance/accounting/taxes/fiscal_positions>`.

.. seealso::
   - :doc:`/applications/finance/accounting/taxes`
   - :doc:`/applications/finance/accounting/taxes/avalara`

.. _ecommerce-price-management-tax-display:

Choosing the displayed price tax usually depends on a country's regulations or the type of customers
(:doc:`B2B vs. B2C <b2b_b2c>`). To select the type of price displayed, go to :menuselection:`Website
--> Configuration --> Settings`, select the website, scroll down to the :guilabel:`eCommerce`
section, and under :guilabel:`Display Product Prices` select between:

- :guilabel:`Tax Excluded`: The price displayed on the website is tax-excluded, and the tax is
  computed at the :ref:`ecommerce/checkout/review_order` step.
- :guilabel:`Tax Included`: The price displayed on the website is tax-included.

.. note::
   This setting is website-specific and can therefore be configured independently for every website
   in the database.

.. tip::
   - In the :doc:`website editor </applications/websites/website/web_design>`, switch the :ref:`Tax
     indication <ecommerce_design/product_page/customization>` toggle on to explicitly indicate if
     the price is `Tax excluded` or `Tax included` on the
     :doc:`../../ecommerce/ecommerce_design/product_page`.
   - Enable :ref:`B2B-specific fields <ecommerce/b2b_b2c/b2b-fields>` during checkout in the
     :ref:`delivery step <ecommerce/checkout/delivery>` using the website editor.
   - You can also configure whether prices are displayed with or without taxes at the
     :ref:`pricelist level <ecommerce/prices/pricelists>`. The pricelist-level configuration takes
     precedence over the website-level setting.

.. _ecommerce/prices/price-per-unit:

Price per unit
==============

To display a :doc:`price per unit of measure
</applications/inventory_and_mrp/inventory/product_management/configure/uom>` alongside the sales
price on the product page, follow these steps:

#. Go to :menuselection:`Website --> Configuration --> Settings`.
#. Enable the :guilabel:`Product Reference Price` checkbox in the :guilabel:`eCommerce` section.
#. :ref:`Navigate to the product form <ecommerce/products/product-creation>`.
#. Set the product's :guilabel:`Sales Price` and select the unit of measure (e.g.,
   :guilabel:`Units`).
#. In the :guilabel:`Reference Unit` field, enter the number of units the product contains, and, if
   needed, select a different unit of measure.

.. example::
   Imagine you want to sell a 2-liter bucket of paint for $60, i.e., $30 per liter.

   .. image:: prices/price-per-unit.png
      :alt: Cost per unit pricing on the product form.

   The price per unit of measure, in this case per liter, is shown below the sales price on the
   :doc:`shop <../ecommerce_design/catalog>` and :doc:`product <../ecommerce_design/product_page>`
   pages and on :guilabel:`Catalog` :doc:`building blocks
   <../../website/web_design/building_blocks>` featuring products.

   .. image:: prices/price-cost-per-unit-page.png
      :alt: Unit pricing on the product page.

.. note::
   - This setting is website-specific and can therefore be configured independently for every
     website in the database.
   - The price per unit of measure may be mandatory in some countries.
   - For products with :ref:`variants <ecommerce/categories_variants/product-variants>`, specify the
     reference unit on each variant's form. If the feature is enabled before the variants are
     created, all variants inherit the reference unit of the main product.

.. seealso::
   :doc:`/applications/inventory_and_mrp/inventory/product_management/configure/uom`

.. _ecommerce/prices/pricelists:

Pricelists
==========

Pricelists in Odoo allow for managing flexible pricing rules and offering different prices and
discounts based on currencies, time periods, purchase volumes, :ref:`customers' location
<ecommerce/prices/geoip>`, and/or customer type.

To enable pricelists for eCommerce, go to :menuselection:`Website --> Configuration --> Settings`,
scroll down to the :guilabel:`eCommerce` section, enable :guilabel:`Pricelists`, and
:guilabel:`Save`. Then, click :icon:`arrow_forward` :guilabel:`Pricelists` or go to
:menuselection:`Website --> eCommerce --> Pricelists` and :ref:`configure
<sales/products/pricelist-configuration>` the relevant pricelists.

In the :guilabel:`Ecommerce` tab, configure options specific to online sales, such as:

- Assigning a pricelist to a :guilabel:`Website`.
- Defining the :ref:`Price Display <ecommerce/prices/taxes>`. If the field is left empty, prices are
  displayed according to the configuration defined at the website level.
- Adding an :ref:`Access Code <ecommerce/prices/promotional-code>` to restrict access to the
  pricelist.
- Allowing customers to :ref:`select it <ecommerce/prices/selectable-pricelists>`.

.. tip::
   - If you are using several websites and want to use the same pricelist on several of them, you
     need to duplicate the pricelist for each website. If you do not assign any website, the
     pricelist will not be used unless it is :ref:`selectable
     <ecommerce/prices/selectable-pricelists>`.
   - Pricelists can also be :ref:`assigned to a specific customer
     <sales/pricing/customer-pricelist-application>`.

.. note::
   - When pricelists are enabled in the Sales app, they are automatically enabled in the eCommerce
     app, and vice versa.
   - In the list of pricelists, order the pricelists by priority: the first takes precedence over
     the second, the second over the third, and so on.
   - It is also possible to define specific pricelists for :ref:`variants
     <products/variants/configure-variants>`.

.. seealso::
   :doc:`/applications/sales/sales/products_prices/prices/pricing`

.. _ecommerce/prices/selectable-pricelists:

Selectable pricelists
---------------------

Selectable pricelists are useful, for example, when selling products in :doc:`multiple currencies
<../../../sales/sales/products_prices/prices/currencies>`, and allow customers to choose a pricelist
using the pricelist selector on the website, located in the :doc:`header and footer
<../../website/structure/header_footer>`.

.. spoiler:: Pricelist selector in the header

   .. image:: prices/pricelist-selector-header.png
      :alt: Pricelist selector in the header.

.. spoiler:: Pricelist selector in the footer

   .. image:: prices/pricelist-selector-footer.png
      :alt: Pricelist selector in the footer.

To make a pricelist selectable, enable :guilabel:`Selectable` in the :guilabel:`Ecommerce` tab of
the :ref:`pricelist form <ecommerce/prices/pricelists>`.

.. note::
   - If a pricelist is designated as :guilabel:`Selectable` and not assigned to a specific website,
     it is selectable on **all** websites.
   - If a pricelist does *not* appear in the selector, it may be due to the following situations:

      - Only one pricelist is defined as :guilabel:`Selectable`, and the :ref:`contact has a
        pricelist assigned <sales/pricing/customer-pricelist-application>`.
      - Multiple selectable pricelists exist, but only those matching the customer's :ref:`country
        group <ecommerce/prices/country-groups>` are shown. It is strongly recommended to disable
        the :guilabel:`Selectable` option when using pricelists with country groups on the
        e-commerce.

.. seealso::
   :ref:`sales/products/currencies/currency-specific-pricelists`

.. _ecommerce/prices/geoip:

GeoIP & country groups
----------------------

It is possible to display a specific pricelist based on the visitor's location and IP address by
assigning :ref:`country groups <ecommerce/prices/country-groups>` to pricelists.

.. _ecommerce/prices/country-groups:

To do so, :ref:`navigate to the relevant pricelist form <ecommerce/prices/pricelists>` and select
the appropriate :guilabel:`Country Groups`. Create or edit as many pricelists for specific regions
as needed. For instance, select :guilabel:`European Union` to apply the pricelist to all EU member
states.

To create a new country group, click :guilabel:`Search more...` in the drop-down list, then
:guilabel:`Create New`. Add a :guilabel:`Group Name` and select the relevant :guilabel:`Countries`.
Use :ref:`Custom filters <search/custom-filters>` if needed.

.. note::
   Each country group must contain at least one country.

.. example::
   Use the following filter to add all non-EU countries to the country group.

   `Country Groups` + `is not equal to` + `European Union`

   .. image:: prices/create-country-group.png
      :alt: Filter for country group creation.

.. important::
   - When using GeoIP to determine the appropriate pricelist, **all** pricelists used on the
     e-commerce site must have a country group assigned.
   - It is strongly recommended to disable the :guilabel:`Selectable` option when using pricelists
     with country groups. Indeed, all pricelists with the relevant country group are automatically
     applied to the catalog, but if one of them is marked as :ref:`Selectable
     <ecommerce/prices/selectable-pricelists>`, the others will disappear as soon as customers
     select the selectable pricelist.

     .. example::
        Imagine you create three pricelists:

          - `EU regular prices` with the `EU` country group assigned
          - `EU prices with discounts` with the `EU` country group assigned
          - `US prices` with the `US` country group assigned

        If the :guilabel:`Selectable` option is enabled for `EU regular prices` and `US prices`, and
        the customer is from the European Union, only the pricelists `EU regular prices` and `EU
        prices with discounts` will be available. However, since the `EU prices with discount` list
        is not selectable, it will disappear once the customer selects the `EU regular prices` list,
        and prices will be displayed based on the `EU regular prices` pricelist in the catalog.

Pricelist application
---------------------

On the e-commerce, the *default* pricelist is automatically selected for public, non-logged-in users
when no country group is assigned. If :ref:`GeoIP and country groups <ecommerce/prices/geoip>` are
used, public users see the pricelist of their country group by default.

:ref:`Logged-in users <ecommerce/customer_accounts/shop-access>` with :ref:`assigned pricelists
<sales/pricing/customer-pricelist-application>` see the assigned pricelist by default **if it is
assigned to the website** they are visiting. If not, the website's default pricelist is applied
(i.e., the first available pricelist assigned to the website and without a country group, following
the sequence order).

Assigned pricelists take precedence over country-based pricelists, when applicable, unless the
assigned pricelist is linked to a different country group.

.. example::
   A customer from the United States visits the website. They do not have a portal account. The
   :guilabel:`United States` pricelist is applied.

   A different visitor, also from the United States, has the :guilabel:`Loyal Customer Discount`
   pricelist assigned in their contact form. This assignment takes precedence over the country group
   assignment, so the :guilabel:`Loyal Customer Discount` is applied.

   .. image:: prices/pricelists-example.png
      :alt: An example of various pricelists assigned to a website.

.. _ecommerce/prices/discounts:

Discounts
=========

.. _ecommerce/prices/discount-program:

Discounts programs
------------------

To enable :doc:`discount programs </applications/sales/sales/products_prices/loyalty_discount>` for
your e-commerce, go to :menuselection:`Website --> Configuration --> Settings`, scroll down to the
:guilabel:`eCommerce` section, and enable the :guilabel:`Discounts, Loyalty & Gift Card` feature.

:ref:`Configure <sales/loyalty_discount/configure-programs>` the discount program, and add the
relevant :ref:`Pricelist <ecommerce/prices/pricelists>` in the :guilabel:`For` field. In the
:ref:`Settings tab <sales/loyalty_discount/settings-tab>`, make sure the :guilabel:`Website` option
is enabled, and add the relevant :guilabel:`Website` on the program form, if needed.

.. _ecommerce/prices/permanent-discounts:

Permanent product discount
--------------------------

When the price of a specific product is permanently reduced, the strikethrough strategy is commonly
used. This involves showing the new discounted price, with the original price crossed out alongside
it.

.. image:: prices/price-strikethrough.png
   :alt: Price strikethrough.

To display a permanently discounted price, navigate to :menuselection:`Website --> Configuration -->
Settings`, scroll down to the :guilabel:`eCommerce` section, enable the :guilabel:`Comparison Price`
option, and :guilabel:`Save`. Then :ref:`go to the product form
<ecommerce/products/product-creation>`, enter the new (discounted) price in the :guilabel:`Sales
Price` field, and the original price (strikethrough) in the :guilabel:`Compare to Price` field.

.. note::
   The :guilabel:`Compare to Price` field must contain a price that is higher than the
   :guilabel:`Sales Price` for the original price to appear with a strikethrough.

.. important::
   The :guilabel:`Compare to Price` is not displayed if discounted pricelists apply. If you want to
   use the :guilabel:`Compare to price` with another discount, configure a pricelist with a
   promotional :ref:`access code <ecommerce/prices/promotional-code>`.

Discounted pricelists
---------------------

It is also possible to create :ref:`pricelists with discounts <sales/products/price-rules>`. To do
so, :ref:`create a pricelist <sales/products/pricelist-configuration>` and :ref:`configure the
discount <sales/products/price-rules>`.

If a :ref:`pricelist <ecommerce/prices/pricelists>` contains a :ref:`Discount
<sales/products/price-rules>` price type, the price is struck through for applicable customers,
even if the :ref:`Comparison Price <ecommerce/prices/permanent-discounts>` feature has not been
enabled.

.. note::
  If using pricelists with :ref:`country groups <ecommerce/prices/geoip>`, the discounted pricelist
  must be assigned the same country group as the non-discounted pricelist.

.. _ecommerce/prices/promotional-code:

Promotional access code
~~~~~~~~~~~~~~~~~~~~~~~

To offer a discounted pricelist for customers with a specific access code, navigate to the relevant
:ref:`pricelist form <ecommerce/prices/pricelists>`, go to the :guilabel:`Ecommerce` tab, and add an
:guilabel:`Access Code`, e.g., `SUMMERSALE10%`.

Then, go to the :guilabel:`Rules` tab, click :guilabel:`Add a line`, and :ref:`configure the
discount <sales/products/price-rules>`. When a customer enters the code during :ref:`checkout
<ecommerce/checkout/review_order>`, the discount is applied according to the configuration in the
:guilabel:`Rules` tab.

.. note::
   Make sure that the :ref:`Promo Code <ecommerce/checkout/review_order>` option in the website
   editor is enabled and, if using :ref:`country groups <ecommerce/prices/country-groups>`, that the
   discounted pricelist has the same country group assigned as the non-discounted pricelist.

.. _ecommerce/prices/hide-prices:

Preventing direct sales and hiding prices
=========================================

Some businesses, such as :ref:`B2B shops <ecommerce/b2b_b2c/prices>` or companies that sell luxury
or custom items, may want to showcase their products online while restricting direct purchases and
hiding prices.

To control price visibility and prevent direct online sales on the e-commerce site, go to
:menuselection:`Website --> Configuration --> Settings`, scroll down to the :guilabel:`eCommerce`
section, and enable :guilabel:`Hide Add To Cart`.

Then, select one of the following options from the :guilabel:`For` drop-down list to define which
products are affected:

- For :guilabel:`0 price products`: On the :ref:`product form <ecommerce/products/product-creation>`,
  set the price to `0` for all desired products, or create a :ref:`pricelist
  <ecommerce/prices/pricelists>` where all product prices are set to `0`. The price is then **not**
  displayed on the :doc:`product page <../ecommerce_design/product_page>`.

  .. note::
     Ensure the pricelist is assigned to the correct website and is listed first among the website's
     pricelists.

- For :guilabel:`Specific categories`: Select one or more product :ref:`categories
  <ecommerce/categories_variants/categories>` from the :guilabel:`Categories` drop-down menu that
  appears. At least one category **must** be selected. The price is only displayed for products in
  these categories if it is **not** `0`.

Then, enter a redirect URL in the :guilabel:`Link URL` field. The :guilabel:`Add to Cart` button
on the :doc:`product page <../ecommerce_design/product_page>` for zero-priced products or the
selected shop categories is then replaced by a default :guilabel:`Contact us` button, which can be
:ref:`customized <ecommerce/checkout/prevent-sale>` if needed.

.. tip::
   - Ensure no pricelist used on the e-commerce has been marked as :guilabel:`Selectable` to prevent
     accidentally displaying the zero-priced pricelist.
   - To hide prices from public visitors while keeping them visible to logged-in customers, create a
     zero-priced pricelist for non-logged-in customers and :ref:`assign
     <sales/pricing/customer-pricelist-application>` a regular pricelist (with actual prices) to
     customers with :doc:`portal access <../../../general/users/user_portals/portal_access>`.

.. seealso::
   :doc:`customer_accounts`
