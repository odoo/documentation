=============
Cash rounding
=============

**Cash rounding** is required when the lowest physical denomination
of currency, or the smallest coin, is higher than the minimum unit
of account.

For example, some countries require their companies to round up or
down the total amount of an invoice to the nearest five cents, when
the payment is made in cash.

Each point of sale in Odoo can be configured to apply cash rounding
to the totals of its bills or receipts.

Configuration
=============

Go to :menuselection:`Point of Sale --> Configuration --> Settings`
and enable *Cash Rounding* in the *Payment* section.

.. image:: cash_rounding/cash_rounding01.png
    :align: center

To define the **Rounding Method**, open the drop-down list and click
on *Create and Edit...*. Tick *Only on cash methods* to apply the
rounding to cash payments only.

Define here your *Rounding Precision*, *Profit Account*, and
*Loss Account*, then save both the Rounding Method and your Point
of Sale settings.

.. image:: cash_rounding/cash_rounding02.png
    :align: center

All total amounts of this point of sale now add a line to apply the
rounding according to your settings.

.. image:: cash_rounding/cash_rounding03.png
    :align: center

.. note::
   Odoo Point of Sale only supports the :guilabel:`Add a rounding line` rounding strategy.
