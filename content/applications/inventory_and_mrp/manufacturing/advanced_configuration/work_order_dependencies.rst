=======================
Work order dependencies
=======================

.. |BOM| replace:: :abbr:`BoM (Bill of Materials)`

When manufacturing certain products, specific operations may need to be completed before others can
begin. To ensure operations are carried out in the correct order, the **Manufacturing** app features
a *work order dependencies* setting. Enabling this setting allows for operations on a bill of
materials (BoM) to be blocked by other operations that should occur first.

Configuration
=============

The *work order dependencies* setting is not enabled by default. To enable it, navigate to
:menuselection:`Manufacturing app --> Configuration --> Settings`. Then, enable the
:guilabel:`Work Orders` setting if it is not already active.

The :guilabel:`Custom Work Order Dependencies` option appears below it. Enable this setting, then
click :guilabel:`Save` to confirm the changes.

Add dependencies to BoM
=======================

Work order dependencies are configured on a product's |BOM|. To do so, navigate to
:menuselection:`Manufacturing app --> Products --> Bills of Materials`, then select a |BOM|, or
create a new one by clicking :guilabel:`New`.

On the |BOM|, open the *Miscellaneous* tab, then enable the :guilabel:`Operation Dependencies`
checkbox. The :guilabel:`Blocked By` option becomes available under the :icon:`oi-settings-adjust`
:guilabel:`(settings)` menu of the *Operations* tab.

.. image:: work_order_dependencies/operation-dependencies.png
   :alt: The Operation Dependencies checkbox on the Miscellaneous tab of a BoM.

Open the *Operations* tab. Click the :icon:`oi-settings-adjust` :guilabel:`(settings)` icon, then
enable the :guilabel:`Blocked By` checkbox. The :guilabel:`Blocked By` field appears for each
operation in the tab.

.. image:: work_order_dependencies/operations-settings.png
   :alt: The settings for the Operations tab on a BoM.

In the line of the operation that should be blocked by another operation, click the
:guilabel:`Blocked By` field. The *Open: Operations* pop-up window opens. In the :guilabel:`Blocked
By` field, select the blocking operation that must be completed *before* the operation that is
blocked. Click :guilabel:`Save` to save the changes to the work order.

.. image:: work_order_dependencies/blocked-by.png
   :alt: The Blocked By drop-down field for an operation on a BoM.

Finally, save the |BOM| by clicking :icon:`fa-cloud-upload` :guilabel:`(Save manually)`.

.. seealso::
   :doc:`../basic_setup/bill_configuration`
