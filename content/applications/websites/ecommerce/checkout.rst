.. meta::
   :description: This page describes how to customize order buttons and add-to-cart behavior in Odoo
                 eCommerce, and outlines the checkout steps customers go through, including order
                 summary, address, payment, and order confirmation.

=====================
Ordering and checkout
=====================

Odoo eCommerce provides several options to organize the ordering and checkout process. It offers
different :ref:`order button <ecommerce/checkout/order-buttons>` options and sequential
:ref:`checkout steps <ecommerce/checkout/steps>`, some of which support additional features. The
related buttons and checkout pages can be customized using the :doc:`website editor
<../website/web_design>`.

.. _ecommerce/checkout/order-buttons:

Order buttons
=============

To customize the ordering process in Odoo eCommerce, you can:

- use the :ref:`Add to Cart <ecommerce/checkout/add-to-cart>` button;
- replace it with a :ref:`customized <ecommerce/checkout/prevent-sale>` button;
- add a :ref:`Buy now <ecommerce/checkout/buy-now>` button.

.. _ecommerce/checkout/add-to-cart:

Add to cart options
-------------------

Default add to cart behavior
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

When clicking the :icon:`shopping_cart` :guilabel:`Add to Cart` button, the customer remains on the
product page by default.

- On the **e-commerce landing page** (`/shop`): if the selected product is configurable (i.e., it
  has configurable attributes and/or multiple packagings), a :guilabel:`Configure` pop-up opens to
  let the customer choose the desired options.
- On a specific **product page**: attributes/packagings configuration is done directly on the page.

If the product has linked :ref:`optional products <ecommerce/products/cross_upselling>`, a
:guilabel:`Configure` pop-up opens on both the shop page and the product page. The customer can then
choose between :icon:`shopping_cart` :guilabel:`Add to Cart` (to stay on the product page) and
:guilabel:`Go to Checkout` :icon:`chevron_right` (to be redirected to the cart).

.. tip::
   When :doc:`loyalty programs </applications/sales/sales/products_prices/loyalty_discount>` with
   the :guilabel:`Promotions` :ref:`program type <sales/loyalty_discount/program-types>` are
   configured, a progress bar toward the :ref:`reward <sales/loyalty_discount/rewards>` is
   displayed when an item is added to the cart.

   .. example::

      Offer customers free shipping on orders over a certain amount. To do so:

      #. Create a loyalty program and set the :guilabel:`Program Type` field to
         :guilabel:`Promotions`.
      #. Set a :ref:`conditional rule <sales/loyalty_discount/conditional-rules>` with the minimum
         order amount required to qualify for free shipping, e.g., `$ 1,000.00`.
      #. Define a :guilabel:`Free shipping` reward.

      .. image:: checkout/progress-bar.png
         :alt: Progress bar for reward.

.. _ecommerce/checkout/prevent-sale:

Button customization
~~~~~~~~~~~~~~~~~~~~

You can replace the :icon:`shopping_cart` :guilabel:`Add to Cart` button with a :guilabel:`Contact
Us` button, which redirects users to the default contact form.

.. note::
   Removing the ability to add products to the cart is often used by businesses that want to display
   an online catalog but cannot share prices publicly (e.g., to offer custom or variable pricing).

To display the :guilabel:`Contact Us` button, you need to :ref:`hide the Add to cart button
<ecommerce/prices/hide-prices>` for zero-priced products or specific categories on the relevant
product page(s). When the customer clicks the :guilabel:`Contact Us` button, by default, they are
redirected to the contact form where the :guilabel:`Subject` field is already auto-filled with the
requested product's name.

Additional add to cart buttons
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

You can add additional :icon:`add_shopping_cart` :guilabel:`Add to Cart` buttons and link them to
specific products on any website page. To add them, open the website editor and place the
:guilabel:`Add to Cart Button` inner content building block. Once placed, click the button, scroll
to the :guilabel:`Add to Cart Button` section, and configure the following:

- :guilabel:`Product`: Select the product to link the button with.
- :guilabel:`Action`: Choose whether to use an :guilabel:`Add to Cart` or :ref:`Buy Now
  <ecommerce/checkout/buy-now>` button.

.. note::
   - If the product has variants, either choose one or leave the option set to :guilabel:`Visitor's
     Choice`, which prompts the customer to select a variant before choosing to
     :icon:`shopping_cart` :guilabel:`Add to cart` and continue shopping or to :guilabel:`Go to
     Checkout` :icon:`chevron_right`.
   - The default :guilabel:`Add to cart` button does not offer those options, but its label can be
     changed.

.. _ecommerce/checkout/cart-button-header:

.. tip::
   In the website editor, it is also possible to show or hide the :icon:`shopping_cart`
   (:guilabel:`shopping cart`) icon in the page's header. To do so, click the header, go to the
   :icon:`edit_filled` :guilabel:`Style` tab, navigate to the :guilabel:`Show/Hide Elements`
   section, and toggle the :icon:`shopping_cart` (:guilabel:`Shopping Cart`) button next to the
   :guilabel:`Show Empty` option. If it is not enabled, the cart icon appears only when an item is
   added to the cart. The number of items in the cart is also displayed next to the icon.

.. _ecommerce/checkout/buy-now:

Buy now
-------

To let customers choose to go directly to the :ref:`Order summary <ecommerce/checkout/review_order>`
step, add an additional :icon:`flash_on` :guilabel:`Buy now` button. To do so, go to any product's
page, open the website editor, go to the :icon:`edit_filled` :guilabel:`Style` tab, and click the
:icon:`flash_on` :guilabel:`Buy Now` button next to the :guilabel:`Purchase Options`.

.. image:: checkout/cart-buy-now.png
   :alt: Buy now button

.. _ecommerce/checkout/reorder:

Reorder products
----------------

Customers can reorder items from a previous sales order:

- from their customer portal, using the :icon:`redo` :guilabel:`Order Again` button. All products
  from the selected order are automatically added to the cart, and customers can then
  :guilabel:`Remove` any items they don't want to reorder.

  .. image:: checkout/order-again.png
     :alt: Reorder button

- from the cart, by clicking :icon:`undo` :guilabel:`Quick reorder` at the :ref:`Order summary step
  <ecommerce/checkout/review_order>`. Customers can then adjust quantities as needed and press
  `Enter` or click the :icon:`add_shopping_cart` (:guilabel:`Add to cart`) button next to the
  product(s) they want to reorder.

  .. image:: checkout/cart-quick-reorder.png
     :alt: Quick reorder button

.. _ecommerce/checkout/steps:

Checkout steps
==============

During checkout, customers are taken through the following steps:

- :ref:`Order summary <ecommerce/checkout/review_order>`
- :ref:`Address <ecommerce/checkout/delivery>`
- :ref:`Extra Info (if enabled) <ecommerce/checkout/extra_step>`
- :ref:`Payment <ecommerce/checkout/payment>`
- :ref:`Order confirmation <ecommerce/checkout/order_confirmation>`

.. _ecommerce/checkout/customize_steps:

Each step can be customized using the website editor by adding :doc:`building blocks
<../website/web_design/building_blocks>` or opening the :icon:`edit_filled` :guilabel:`Style` tab to
enable various checkout options.

.. note::
   Content added through building blocks is **specific** to each step.

.. tip::
   Restrict access to the :ref:`shop <ecommerce/customer_accounts/shop-access>` and :ref:`checkout
   <ecommerce/customer_accounts/checkout-access>` for specific customers, e.g., in a :doc:`B2B
   <../ecommerce/configuration/b2b_b2c>` business setup.

.. _ecommerce/checkout/review_order:

Order summary
-------------

The :guilabel:`Order summary` step allows customers to see the items they added to their cart,
adjust quantities, :guilabel:`Remove` products, and :ref:`reorder products from a previous order
<ecommerce/checkout/reorder>`. Information on product prices and the taxes applied is also
displayed. Customers can then click the :guilabel:`Checkout` :icon:`chevron_right` button to
continue to the :ref:`Address <ecommerce/checkout/delivery>` step.

Open the website editor to :ref:`enable <ecommerce/checkout/customize_steps>` checkout options such
as:

- :guilabel:`Save for Later`: Allow signed-in users to remove a product from their cart and add it
  to their :ref:`wishlist <ecommerce/products/additional_features/wishlists>` using the
  :guilabel:`Save for Later` option.
- :guilabel:`Promo Code`: Allow customers to redeem :ref:`gift cards <ewallet_gift/gift-cards>`
  and apply :doc:`discount codes <../../sales/sales/products_prices/loyalty_discount>` or
  :ref:`promotional codes <ecommerce/prices/promotional-code>`.

.. note::
   - If a :doc:`fiscal position <../../finance/accounting/taxes/fiscal_positions>` is detected
     automatically, the product tax is determined based on the customer's IP address.
   - If the installed :doc:`payment provider <../../finance/payment_providers>` supports
     :ref:`express checkout <payment_providers/express_checkout>`, a dedicated button is displayed,
     allowing customers to go straight from the cart to the confirmation page without filling out
     the contact form.
   - If at least one product in the cart has :ref:`accessory products
     <ecommerce/products/cross_upselling>` defined, a :guilabel:`Suggested accessories` section is
     displayed.

.. _ecommerce/checkout/delivery:

Address
-------

Once they have reviewed their order:

- Unsigned-in customers are prompted to :guilabel:`Sign in` or enter their :guilabel:`Name` and
  :guilabel:`Email` address, along with their delivery address and phone details;
- Signed-in customers can select the appropriate :guilabel:`Delivery address`.

They can then :doc:`choose a delivery method <shipping>`, select or enter their :guilabel:`Billing
Address` (or toggle the :guilabel:`Same as delivery address` switch if the billing and delivery
addresses are identical), and click :guilabel:`Confirm` :icon:`chevron_right` to proceed to
the next step.

.. tip::
   - For B2B customers, you can also :ref:`enable <ecommerce/checkout/customize_steps>` optional
     :ref:`Company details fields <ecommerce/b2b_b2c/b2b-fields>` in the website editor.
   - You can add a checkbox for users without an account to sign up for a newsletter. To do so, go
     to :menuselection:`Website --> Configuration --> Settings`, scroll down to the
     :guilabel:`eCommerce` section, enable the :guilabel:`Newsletter` feature, and select a
     :guilabel:`Newsletter List`.
   - When the :ref:`Pick up in store <ecommerce/shipping/instore-pickup>` delivery method is
     selected, the customer can :guilabel:`Choose a pick-up point` and, if applicable, filter them
     by country, provided several pick-up points are available.
   - When the :ref:`Expected Delivery <ecommerce/shipping/custom-method>` option is configured, the
     customer views the expected delivery date or can select a desired delivery date.

.. _ecommerce/checkout/address-validation:

Automatic address validation
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Use the :doc:`Google Places API </applications/general/integrations/address_autocomplete>` to ensure
that partner delivery addresses are valid. Addresses are automatically validated as the user types
during checkout.

To enable this feature, the :ref:`Google Places API <address_autocomplete/places-api-configuration>`
needs to be configured first. Then, go to :menuselection:`Website --> Configuration --> Settings`.
In the :guilabel:`General` section, enable :guilabel:`Google Address Validation`, then paste the
:ref:`Google Places API key <address_autocomplete/generate_api_key>` in the :guilabel:`API Key`
field.

.. _ecommerce/checkout/extra_step:

Extra info
----------

You can add an :guilabel:`Extra Info` step in the checkout process to collect additional customer
information through an online form, which is then included in the :ref:`sales order
<ecommerce/handling/sales>`. This feature is particularly useful for personalized products or when
customers need to upload a design file.

To add this step, :ref:`enable <ecommerce/checkout/customize_steps>` the :guilabel:`Extra Step`
option in the website editor. The form can be :doc:`customized
<../website/web_design/building_blocks/forms>` to suit your specific requirements.

You can also configure the extra step to appear only when the cart contains products from specific
categories. To do so, select the relevant categories from the :guilabel:`Restrict to` dropdown menu.
Use the :icon:`remove` (:guilabel:`remove`) button to remove any selected categories.

.. _ecommerce/checkout/payment:

Payment
-------

At the :guilabel:`Payment` step, customers can choose a :guilabel:`Payment method`, enter their
payment details, and click :guilabel:`Pay now`.

.. note::
   The :guilabel:`Pay now` button label can be customized using the :doc:`website editor
   <../website/web_design>`.

.. seealso::
   - :doc:`E-commerce payments <payments>`
   - :doc:`Online payment providers </applications/finance/payment_providers>`

Terms and conditions
~~~~~~~~~~~~~~~~~~~~

To require customers to agree to the :doc:`terms and conditions
<../../finance/accounting/customer_invoices/terms_conditions>` before payment, open the website
editor and toggle the :guilabel:`Accept Terms` switch in the :icon:`edit_filled` :guilabel:`Style`
tab.

eWallets and gift cards
~~~~~~~~~~~~~~~~~~~~~~~

Customers can pay with an eWallet or gift card during checkout. To offer these options, go to
:menuselection:`Website --> Configuration --> Settings` and enable :menuselection:`Discounts,
Loyalty & Gift Card` in the :guilabel:`eCommerce` section. Then, go to :menuselection:`Website -->
eCommerce --> Gift cards & eWallet` and :doc:`create a gift card and/or eWallet program
</applications/sales/sales/products_prices/ewallets_giftcards>`.

.. image:: checkout/payments-ewallets-giftcards.png
   :alt: Gift card and eWallet options at checkout

.. _ecommerce/checkout/order_confirmation:

Order confirmation
------------------

The final step of the checkout process is the order confirmation page, which provides a summary of
the customer's purchase details. A sales order is automatically created in the backend.

To automatically send notification emails and documents, navigate to :menuselection:`Website -->
Configuration --> Settings` and scroll down to the :guilabel:`eCommerce` section. Then configure the
following settings:

- To send an order confirmation email: Under :guilabel:`Order Confirmation`, select an
  :guilabel:`Email` :doc:`template </applications/general/companies/email_template>` or, if the
  :doc:`WhatsApp app </applications/productivity/whatsapp>` is installed, a :guilabel:`WhatsApp`
  :ref:`template <productivity/whatsapp/templates>` from the dropdown list. To edit the selected
  template, click the :icon:`arrow_forward` (:guilabel:`Internal link`) arrow.
- To send a product review request to the customer: Enable the :ref:`Request ratings
  <ecommerce/handling/rating-request>` setting.
- To send an invoice to the customer: Enable the :ref:`Automatic Invoicing
  <ecommerce/handling/invoices>` setting.

.. seealso::
   :doc:`Order handling <order_handling>`
