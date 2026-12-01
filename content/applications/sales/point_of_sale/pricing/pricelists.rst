==========
Pricelists
==========

Pricelists allow you to adjust product prices depending on various criteria automatically. For
example, you can set POS-specific prices, create temporary discount periods, reward specific
customers, or offer discounts when set quantities are ordered.

.. _pricelists/configuration:

Configuration
=============

Navigate to the :ref:`general POS app settings <configuration/settings>` and ensure
:guilabel:`Flexible Pricelists` are enabled under the :guilabel:`Pricing` section.

.. image:: pricelists/settings.png
   :alt: Enabling pricelists in the general P0S settings

.. _pricelists/create:

Create pricelists
-----------------

Go to :menuselection:`Point of Sale --> Products --> Pricelists` and click :guilabel:`New` or
select an existing pricelist. To add a new price rule to a pricelist, click :guilabel:`Add a line`.
In the pop-up window:

#. Select what the price rule should :guilabel:`Apply To`: a :guilabel:`Product` (and its variant
   if needed) or a product :guilabel:`Category`. Leave the field empty to apply it to all of them.
#. Select a :guilabel:`Price Type`:

   - :guilabel:`Discount` to compute a percentage discount (e.g., `10.00` %) or mark-up (e.g.,
     `-10.00` %).
   - :guilabel:`Formula` to compute the price according to a formula. It is required to define the
     :guilabel:`Based price` (:guilabel:`Sales Price`, :guilabel:`Cost`, or :guilabel:`Other
     Pricelist`). You can then:

     - Apply a percentage :guilabel:`Discount`, or a :guilabel:`Markup` for computations based on
       :guilabel:`Cost`.
     - Add an :guilabel:`Extra Fee` (e.g., $ `5.00`) or subtract a fixed amount (e.g., $ `-5.00`).
     - Force the price after :guilabel:`Discount` to be a multiple of the value set in
       :guilabel:`Round off to`. The :guilabel:`Extra Fee` is applied afterward.

       .. example::
          To have the final price end with `.99`, set :guilabel:`Round off to` to `1.00` and the
          :guilabel:`Extra Fee` to `-0.01`.

     - Specify the minimum (e.g., $ `20.00` ) and maximum (e.g., $ `50.00` ) profit
       :guilabel:`Margins` for computations based on :guilabel:`Cost`.

   - :guilabel:`Fixed Price` to set a new fixed price.

#. Add conditions, such as a specific quantity to reach for the price to change by using the
   :guilabel:`Min Qty` field or a specific period during which the pricelist should be applied by
   using the :guilabel:`Validity Period` field.

.. image:: pricelists/price-rules.png
   :alt: Setup form to configure an advanced pricelist

Select pricelists
-----------------

Go to the :ref:`specific POS settings <configuration/settings>` and add all the available
pricelists in the :guilabel:`Available` field. Then, set its **default pricelist** in the
:guilabel:`Default` field.

When you :ref:`open a POS session <pos/session-start>`, click :guilabel:`Actions`, then the
**pricelist** button, and select the desired pricelist from the list.

.. image:: pricelists/pricelist-button.png
   :alt: Button to select a pricelist on the POS frontend

.. note::
   If a pricelist is selected on a POS order while its conditions are **not** met, the price will
   **not** be adjusted.

.. tip::
   You can also set a pricelist to be selected automatically once a specific :ref:`customer is set
   <pos/customers>`. To do so, go to the customer form and switch to the preferred pricelist in the
   :guilabel:`Pricelist` field of the :guilabel:`Sales & Purchase` tab.

.. seealso::
   - :doc:`../../sales/products_prices/prices/pricing`
   - :ref:`How to use pricelists in an ecommerce environment <ecommerce/prices/pricelists>`
