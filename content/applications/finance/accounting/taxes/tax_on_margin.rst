=============
Tax on margin
=============

In some industries, particularly those that involve buying and selling secondhand goods, it is
common to pay taxes based on the profit margin of the goods that are sold.

.. example::
   | A used phone is purchased for €100.
   | The used phone is then refurbished and sold for €150.
   | The profit is €150 - €100 = €50
   | In a tax-on-margin scheme, the tax rate applies to this €50 margin.

Most companies do not want to display the tax calculation on their customer invoices because it
would allow the end customer to calculate the markup they are paying and the price that the company
originally paid for the item(s). It is possible to hide the tax amount on customer invoices using a
custom tax record, and filtering the product margin report simplifies calculating the net VAT due
for products that use a tax-on-margin scheme.

.. important::
   Some countries may have specific requirements that are not met by this simplified configuration
   but are still possible to fulfill with Odoo. Personalized support is available via `Success Packs
   <https://www.odoo.com/pricing-packs>`_ to ensure specific requirements are met.

.. _margin/config:

Configuration
=============

.. note::
   The **Electronic Refurbishment** industry includes margin scheme taxes by default.

To create the custom tax record necessary for the tax-on-margin scheme, follow these steps:

#. Go to :menuselection:`Accounting --> Configuration --> Taxes`.
#. Create a new tax record with an appropriate name (e.g., `Margin Scheme`).
#. Set the :guilabel:`Tax Computation` to :guilabel:`Group of Taxes`.
#. Set the :guilabel:`Tax Type` to :guilabel:`Sales`.
#. Leave the :guilabel:`Definition` tab blank.
#. In the :guilabel:`Advanced Options` tab:

   - Set the :guilabel:`Label on Invoices` (e.g., `VAT Margin Scheme`).
   - Set the :guilabel:`Legal Note` (e.g., `VAT Margin Scheme: Supply subject to the special margin
     scheme. VAT not deductible.`).

#. Create an identical tax record with the :guilabel:`Tax Type` set to :guilabel:`Purchases`.

.. important::
   While taxes can be manually applied on specific sales and purchase orders, it is important to set
   them in the :guilabel:`Sales Taxes` and :guilabel:`Purchase Taxes` fields of the products that
   use a tax-on-margin scheme as it facilitates the :ref:`product margins reporting filter
   <margin/report>`. Sales and purchases of products without the margin scheme tax set on the
   product record will not appear in the filtered product margin report, which could lead to
   inaccurate calculations of the net VAT due.

.. tip::
   - Because the product margins report includes all instances of these products being purchased and
     sold, using both a margin scheme tax and a regular VAT tax on different purchases/sales of the
     same product would lead to inaccurate calculations of the net VAT due.

     Instead, create two copies of the product record:

     - One for margin scheme transactions
     - One for regular VAT transactions

   - To simplify tracking income and expenses related to products using the tax-on-margin scheme,
     :ref:`create additional income and expense accounts <chart-of-account/create>`, and set them as
     the income and expense accounts on those products. It is also possible to use separate sales
     and purchase journals to help track these transactions, but using specific accounts provides
     more granular detail, especially in cases where a single invoice or bill contains both products
     that use a regular VAT scheme and products that use a tax-on-margin scheme.

.. _margin/products:

Purchase and sell products
==========================

Once the products have their sales/purchases taxes set to the tax-on-margin scheme, they can be
purchased and sold like any other product. Their lines on quotations, sales orders, and invoices
will display the tax's :guilabel:`Label on Invoices` instead of any tax amount, and the tax's
:guilabel:`Legal Note` will be displayed on relevant invoices.

.. _margin/report:

Reporting
=========

.. note::
   The **Electronic Refurbishment** industry includes a filter for products that use margin scheme
   taxes by default.

The :guilabel:`Product Margins` report can calculate the net margin of all sales and purchases of
products that use the margin scheme tax with a simple custom filter:

#. Go to :menuselection:`Accounting --> Configuration --> Settings` and make sure the
   :guilabel:`Margin Analysis` option is enabled in the :guilabel:`Analytics` section.
#. Go to :menuselection:`Accounting --> Reporting --> Product Margins`.
#. Set the :guilabel:`From` and :guilabel:`To` dates to define the desired period.

   .. note::
      These dates should include both the purchases and the sales of the relevant products in order
      to correctly display the margin.

#. Set the :guilabel:`Invoice State` to determine which invoices' lines should be included in the
   report.
#. Click :guilabel:`Open Margins`.
#. Click the :icon:`search` :guilabel:`Search` bar, then select :guilabel:`Add Custom Filter` and
   create the following custom filter:

   a. :guilabel:`Sales Taxes = Margin Scheme`
   #. :guilabel:`Purchase Taxes = Margin Scheme`
   #. Verify that the filter matches :guilabel:`any` of the rules.

#. Click :guilabel:`Add` to apply the filter.
#. Optionally, save this search to avoid having to create the filter again:

   Click the :icon:`search` :guilabel:`Search` bar, then click :guilabel:`Save current search`,
   enter a name, and select if the filter should be applied by default and/or shared with other
   users, then click :guilabel:`Save`.

Each line displays the net margin for the line's product, and the total net margin for all products
is displayed at the bottom of the report.

.. note::
   Because the product margins report sums all margins for the determined period, no adjustments are
   needed to account for purchasing a component that is used in the bill of materials of a finished
   product that is then sold.

.. _margin/vat:

Register VAT amount due
=======================

To apply a tax on margin requires a journal entry with the VAT rate that should be applied. Create a
miscellaneous journal entry at the end of each period to record the VAT obligations. The details of
this journal entry vary based on the fiscal localization and the details of the situation.

Generally, the entry should debit the income account that was used when selling these products since
the amounts on the invoices included tax, but tax amounts should not be recorded in income accounts.
The entry should then balance that debit amount with credits that record the tax payable, net
income, and cost.

#. Go to :menuselection:`Accounting --> Accounting --> Journal Entries`, and click :guilabel:`New`.
#. Add the following lines using amounts from the :ref:`product margins report <margin/report>`:

   .. list-table::
      :header-rows: 1

      * - Account
        - Debit
        - Credit
      * - Income
        - Total :guilabel:`Turnover`
        -
      * - Tax/VAT payable
        -
        - :guilabel:`Total Margin` multiplied by the tax rate *included*, for example,
          :math:`\frac{21}{121}` for a 21% tax rate
      * - Net income
        -
        - :guilabel:`Total Margin` minus the previous line
      * - VAT-exempt sales margin
        -
        - :guilabel:`Total Cost`

#. If your fiscal localization uses tax grids, manually add the appropriate tax grids to each line.

.. example::
   The following journal entry is an example of a journal entry in a Belgian company that has the
   following data from its product margins report:

   | Turnover: €150
   | Total Cost: €100
   | Total Margin: €50

   .. list-table::
      :header-rows: 1
      :widths: 35 15 35 15

      * - Account
        - Debit
        - Credit
        - Tax grid
      * - 700000 Sales
        - €150
        -
        -
      * - 451000 VAT Payable
        -
        - :math:`50 \times \frac{21}{121} = \text{€} 8.68`
        - 03
      * - 700010 Net Sales
        -
        - :math:`50 - 8.68 = \text{€} 41.32`
        - 54
      * - 700020 VAT-Exempt Sales Margin
        -
        - €100
        - 00
