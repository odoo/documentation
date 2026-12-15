===================
Production analysis
===================

.. |MO| replace:: :abbr:`MO (manufacturing order)`
.. |MOs| replace:: :abbr:`MOs (manufacturing orders)`

The *Production Analysis* report provides statistics about products manufactured using Odoo's
**Manufacturing** app. The report is useful when trying to understand production costs,
manufacturing durations, and other important statistics about manufactured products.

To open the Production Analysis report, navigate to :menuselection:`Manufacturing app --> Reporting
--> Production Analysis`.

.. note::
   The reporting feature is only accessible to users with the :doc:`Administrator role
   <../../../general/users/access_rights>` for the **Manufacturing** app.

.. _manufacturing/reporting/production-analysis-search-options:

Search options
==============

Use the following search options to customize the :guilabel:`Production Analysis` report to display
relevant information.

.. tabs::

   .. tab:: :icon:`fa-filter` Filters

      The :guilabel:`Filters` section allows users to search among pre-made and custom filters to
      find specific |MO| records.

      - :guilabel:`End Date`: Show |MOs| based on the date they were completed. By default, the
        report is filtered to show |MOs| completed in the current year. The following date options
        are available:

        - |MOs| completed in a current period: :guilabel:`Today`, :guilabel:`This Week`,
          :guilabel:`This Month`, :guilabel:`This Quarter`, or :guilabel:`This Year`.
        - A month of the current quarter (e.g., :guilabel:`October`, :guilabel:`November`, or
          :guilabel:`December` for Q4).
        - A quarter of the current year (:guilabel:`Q1`, :guilabel:`Q2`, :guilabel:`Q3`, or
          :guilabel:`Q4`).
        - One of the last three years (the current year and the two years before it).
        - :guilabel:`Custom Date`: Set a custom date range.
      - :guilabel:`Custom Filter`: Create a :ref:`custom filter <search/custom-filters>` to
        search for specific |MOs|.

   .. tab:: :icon:`oi-group` Group By

      The :guilabel:`Group By` section allows users to add pre-made and custom groupings to the
      search.

      - :guilabel:`Product`: Group records by product.
      - :guilabel:`End Date`: Group records by the date the |MO| was completed, by :guilabel:`Year`,
        :guilabel:`Quarter`, :guilabel:`Month`, :guilabel:`Week`, or :guilabel:`Day`.
      - :guilabel:`Custom Group`: Group records by a specific field on the model. See
        :ref:`search/group`.

   .. tab:: :icon:`fa-star` Favorites

      - :guilabel:`Save search`: Saves the current applied filters and groups for easy access.
        Enable the :guilabel:`Default filter` toggle to make this current view the default filter
        when opening the :guilabel:`Production Analysis` report.

.. seealso::
   :doc:`../../../essentials/search`

.. _manufacturing/reporting/production-analysis-measures:

Measures
========

The following :ref:`measures <reporting/choosing-measures>` can be selected to quantify the data in
the :ref:`pivot <manufacturing/reporting/production-analysis-pivot-view>` and :ref:`graph
<manufacturing/reporting/production-analysis-graph-view>` views. The available measures break down
expected and final costs, quantities, and operation durations, both per unit and in total. They also
include the extra cost and the yield percentage.

.. note::
   The :guilabel:`By-Products Total Cost` measure only appears if the *By-Products* setting is
   enabled. For more information, see the :doc:`By-products <../workflows/byproducts>`
   documentation.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Measure
     - Description
   * - :guilabel:`By-Products Total Cost`
     - The total value of all by-products created by manufacturing the product.
   * - :guilabel:`Duration of Operations / Unit`
     - The average total duration of operations required to produce one unit of the product.
   * - :guilabel:`Expected Component Cost / Unit`
     - The expected cost of the components required to produce one unit of the product.
   * - :guilabel:`Expected Employee Cost / Unit`
     - The expected cost paid to employees to produce one unit of the product.
   * - :guilabel:`Expected Operation Cost / Unit`
     - The expected cost of the operations required to produce one unit of the product, including
       both work center and employee costs.
   * - :guilabel:`Expected Total Cost / Unit`
     - The expected cost of producing one unit of the product, including component, employee, work
       center, and extra costs.
   * - :guilabel:`Expected Work Center Cost / Unit`
     - The expected cost of the work centers used to produce one unit of the product, excluding
       employee costs.
   * - :guilabel:`Extra Cost`
     - The additional cost per manufactured unit, such as labor, energy, or packaging.
   * - :guilabel:`Quantity Demanded`
     - The total number of units of the product included in |MOs|.
   * - :guilabel:`Quantity Produced`
     - The total number of units of the product that have actually been produced.
   * - :guilabel:`Total Component Cost`
     - The total amount spent on the product's components, across every |MO| for the product.
   * - :guilabel:`Total Component Cost / Unit`
     - The average cost of the components required to produce one unit of the product.
   * - :guilabel:`Total Cost`
     - The total amount spent manufacturing every unit of the product produced so far.
   * - :guilabel:`Total Cost / Unit`
     - The average cost of producing one unit of the product, including component, employee, work
       center, and subcontracting costs.
   * - :guilabel:`Total Duration of Operations`
     - The cumulative duration of every operation completed while manufacturing the product.
   * - :guilabel:`Total Employee Cost`
     - The cumulative amount paid to employees to manufacture the product.
   * - :guilabel:`Total Employee Cost / Unit`
     - The average cost paid to employees to produce one unit of the product, weighted by the
       quantity produced in each |MO|.
   * - :guilabel:`Total Operation Cost`
     - The cumulative amount spent on the operations required to produce the product, including both
       work center and employee costs.
   * - :guilabel:`Total Operation Cost / Unit`
     - The average cost of the operations required to produce one unit of the product, including
       both work center and employee costs, weighted by the quantity produced in each |MO|.
   * - :guilabel:`Total Subcontracting Cost`
     - The cumulative amount paid to subcontractors to produce the product.
   * - :guilabel:`Total Subcontracting Cost / Unit`
     - The average cost of engaging a subcontractor to produce one unit of the product. In the pivot
       view, this measure is labeled :guilabel:`Subcontracting Cost / Unit`.
   * - :guilabel:`Total Work Center Cost`
     - The cumulative amount spent on the work centers used to produce the product, excluding
       employee costs.
   * - :guilabel:`Total Work Center Cost / Unit`
     - The average cost of the work centers used to produce one unit of the product, excluding
       employee costs.
   * - :guilabel:`Yield Percentage(%)`
     - The total quantity of the product produced versus the total quantity demanded, represented as
       a percentage.
   * - :guilabel:`Count`
     - The total count of |MOs| created for the product.

.. _manufacturing/reporting/production-analysis-views:

Report views
============

The report is available in two views, each suited to a different kind of analysis: :ref:`Pivot
<manufacturing/reporting/production-analysis-pivot-view>` and :ref:`Graph
<manufacturing/reporting/production-analysis-graph-view>`.

.. _manufacturing/reporting/production-analysis-pivot-view:

:icon:`oi-view-pivot` Pivot
---------------------------

The :ref:`pivot view <reporting/using-pivot>` displays the selected :ref:`measures
<manufacturing/reporting/production-analysis-measures>` in a table with two axes, which makes it
most suitable for comparing several measures side by side, by product or time period. Select
measures from the :guilabel:`Measures` :icon:`fa-caret-down` drop-down menu in the top-left corner.

By default, rows are grouped by product, and the following measures are selected:

- :guilabel:`Total Cost / Unit`
- :guilabel:`Total Component Cost / Unit`
- :guilabel:`Total Work Center Cost / Unit`
- :guilabel:`Total Employee Cost / Unit`
- :guilabel:`Total Operation Cost / Unit`
- :guilabel:`Subcontracting Cost / Unit`
- :guilabel:`Quantity Produced`

Click the :icon:`fa-plus-square` :guilabel:`Total` icon on a row or column header to select a
different :ref:`grouping <manufacturing/reporting/production-analysis-search-options>`.

.. image:: production_analysis/pivot-view.png
   :alt: The Production Analysis report in the pivot view, with the default measures.

.. _manufacturing/reporting/production-analysis-graph-view:

:icon:`fa-area-chart` Graph
---------------------------

The :ref:`graph view <reporting/using-graph>` is the default view of the report. It plots a single
measure at a time, making it most suitable for visualizing a trend or comparing values across one
dimension at a glance. Select the measure to plot from the measure :icon:`fa-caret-down` drop-down
menu in the top-left corner, then choose one of the chart types on the right.

.. note::
   In the graph view, the measure button is not labeled :guilabel:`Measures`; it shows the name of
   the selected measure instead.

By default, the graph view displays the :guilabel:`Total Cost / Unit` measure as a stacked
:icon:`fa-line-chart` :guilabel:`(line chart)`, with one line per product, grouped by week of the
:guilabel:`End Date`.

.. image:: production_analysis/graph-view.png
   :alt: The Production Analysis report in the graph view, showing Total Cost / Unit as a line
         chart.

Use case: compare product operation costs
=========================================

One of the best uses for the :guilabel:`Production Analysis` report is comparing statistics about
two or more products. This is accomplished by entering the products into the :guilabel:`Search`
bar, then selecting the necessary measure, filter, and grouping, to see the desired data.

.. example::
   Toy manufacturer *Tommy's Toys* is trying to reduce their manufacturing operation costs. To
   accomplish this, they have decided to identify redundant products and cease manufacturing the
   ones with higher operational costs.

   Two of the toys that have been singled out for analysis are the *pogo stick* and *moon shoes*.
   Tommy's Toys believes these two toys are so similar that they can stop manufacturing one without
   significantly impacting their product offering.

   To compare operation costs for the toys, business analyst Mike opens the
   :menuselection:`Manufacturing` app, and navigates to the :guilabel:`Production Analysis` page. In
   the :guilabel:`Search...` bar, he enters the names of both products. Then, he opens the
   the :guilabel:`Search` bar, he enters the names of both products. Then, he opens the
   :guilabel:`Search` bar drop-down menu, and clicks :guilabel:`Product` in the :guilabel:`Group
   By` section.

   Below the :guilabel:`Search` bar, Mike clicks on the measure :icon:`fa-caret-down` drop-down
   menu, and selects the :guilabel:`Total Operation Cost / Unit` option. Finally, he selects the
   :icon:`fa-bar-chart` :guilabel:`(bar chart)` graph type.

   With these options selected, the :guilabel:`Production Analysis` report shows a bar chart for the
   current year, with one bar for each product, signifying the average operation cost (work center
   and employee costs) for one unit of the product.

   With this data, Mike is able to see that the average operation cost for the moon shoes is almost
   twice the cost of the pogo stick. Using this insight, Tommy's Toys decides to cease production of
   moon shoes, thus lowering their average cost of manufacturing operations.

   .. image:: production_analysis/use-case.png
      :alt: The bar chart comparing the operation costs of the pogo stick and moon shoes.
