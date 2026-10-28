.. meta::
   :description: The Valuation Adjustments report lists every manual change to the cost or value of
                 a product, lot/serial number, or stock move, including the old and new values, the
                 resulting adjustment, and who made the change.

============================
Valuation adjustments report
============================

The value of products in stock is calculated by multiplying the quantity by the unit cost. When the
unit cost of a product changes, the value of the units already in stock changes too. The difference
between the old value and the new value is called an *adjustment*.

The *Valuation Adjustments* report lists every manual change made to the cost or value of inventory.
Each line shows the quantity affected, the old and new unit cost, the old and new value, the
resulting adjustment, and the user who made the change. It also records the initial cost of products
tracked by lots or serial numbers. Use this report to find out when, why, and by whom the value of a
product was changed.

The report only covers changes to cost or value. Changes to quantities, such as :doc:`inventory
adjustments <../inventory_management/count_products>`, are not listed.

.. seealso::
   - :ref:`Costing methods <costing-methods>`
   - :doc:`../../../../finance/accounting/get_started/inventory_valuation`

To access the valuation adjustments report, go to :menuselection:`Inventory app --> Reporting -->
Valuation Adjustments`.

.. important::
   Reports are **only** accessible to users with :doc:`admin access
   <../../../../general/users/access_rights>`; the :guilabel:`Valuation Adjustments` report is
   **only** visible in :ref:`developer mode <developer-mode>`.

.. _inventory/warehouses_storage/valuation-adjustments-sources:

What creates an adjustment
==========================

The *Valuation Adjustments* report is updated each time one of the following occurs:

- **Product cost update**: A line is added to the report when the :guilabel:`Cost` of a product is
  changed on its product form. This applies to products using the *Standard Price* or *Average Cost
  (AVCO)* :ref:`costing method <costing-methods>`. The adjustment applies to the quantity on hand at
  the time of the change. Cost changes on products using *First In First Out (FIFO)* are not
  recorded here.
- **Lot/serial number cost update**: A line is added to the report when the :guilabel:`Cost` of a
  :doc:`lot or serial number <../../inventory_valuation/valuation_by_lots>` is changed, for a
  product using the *Average Cost (AVCO)* costing method. The adjustment applies to the quantity of
  that lot/serial number.
- **Move value adjustment**: A line is added to the report when the value of a completed stock move
  is corrected using the :guilabel:`Adjust Valuation` action, as described in
  :ref:`inventory/operations_valuation/adjust-valuation`. The adjustment applies to the quantity of
  that move still in stock.

The report also contains :guilabel:`Initial cost` lines, which record the cost and on-hand quantity
of products tracked by lots or serial numbers at the time inventory valuation was installed in the
database.

Each line receives a description generated automatically, stating the old and new cost, the
quantity, and the user who made the change. The description of a move or lot/serial number
adjustment also starts with the move reference or the lot/serial number.

Lines cannot be created from the report itself. However, the :guilabel:`Description` of an existing
line can be edited directly in the list, for example to explain the reason for the change.

.. _inventory/warehouses_storage/valuation-adjustments-columns:

Report columns
==============

The report is displayed as a list, sorted from the most recent adjustment to the oldest. The
following columns are shown by default:

- :guilabel:`Date`: Date and time of the change.
- :guilabel:`Description`: Explanation of the change, generated automatically and editable.
- :guilabel:`Product`: Product whose cost or value was changed.
- :guilabel:`Quantity`: Quantity affected by the change.
- :guilabel:`Old Unit Cost`: Unit cost before the change.
- :guilabel:`New Unit Cost`: Unit cost after the change.
- :guilabel:`Old Value`: Total value of the affected quantity before the change.
- :guilabel:`New Value`: Total value of the affected quantity after the change.
- :guilabel:`Adjustment`: Difference in value caused by the change. For a move value adjustment,
  this is the *New Value* minus the *Old Value*. For a product or lot/serial number cost update,
  this is the difference between the *New Unit Cost* and the *Old Unit Cost*, multiplied by the
  *Quantity*.
- :guilabel:`Done By`: User who made the change.

To display additional columns, click the :icon:`tune` (:guilabel:`Optional columns`) icon at the
far right of the column titles, and select any of the following:

- :guilabel:`Company`: Company the adjustment belongs to.
- :guilabel:`Lot`: Lot/serial number whose cost was changed. This column is only available when
  :guilabel:`Lots & Serial Numbers` is enabled in the **Inventory** settings.
- :guilabel:`Move`: Stock move whose value was adjusted.

.. image:: valuation_adjustments/valuation-adjustments-list.png
   :alt: The Valuation Adjustments report in the list view.

.. seealso::
   - :doc:`../../../../essentials/search`
   - :doc:`moves_analysis`
   - :doc:`../../inventory_valuation/operations_valuation`
   - :doc:`../../inventory_valuation/valuation_by_lots`
   - :doc:`../../inventory_valuation/landed_costs`
