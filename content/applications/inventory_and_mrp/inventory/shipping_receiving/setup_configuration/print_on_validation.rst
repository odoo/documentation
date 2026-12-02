=======================
Printable delivery PDFs
=======================

Automatically print delivery-related PDFs documents and labels in Odoo, containing package recipient
details, contents, or handling instructions.

The following PDFs can be configured to print upon validating an *Inventory* operation (e.g.
receipt, picking, delivery orders, quality checks):

#. :ref:`Delivery slip <inventory/shipping_receiving/delivery-slip>`
#. :ref:`Return slip <inventory/shipping_receiving/return-slip>`
#. :ref:`Product labels of items in the order <inventory/shipping_receiving/product-labels>`
#. :ref:`Lot and serial number labels <inventory/shipping_receiving/lot-sn-labels>`
#. :ref:`Carrier labels <inventory/shipping_receiving/carrier-labels>`
#. :ref:`Export documents <inventory/shipping_receiving/export-doc>`
#. :ref:`Consignment notes (CMRs; delivery operations only) <inventory/print_on_validation/cmr>`
#. :ref:`Package content <inventory/shipping_receiving/package-content>`
#. :ref:`Package label <inventory/shipping_receiving/package-label>`

.. _inventory/shipping_receiving/print_setup:

To automatically print these forms, navigate to :menuselection:`Inventory app --> Configuration -->
Operations Types`, and select the desired operation type.

In the *Hardware* tab, select each of the desired options available in the :guilabel:`Print on
Validation` section to download the PDF of the selected documents automatically after validating the
:guilabel:`Operation Type`. For details on what each of the checkbox options does, jump to the
related section.

.. image:: print_on_validation/print-on-validation.png
   :alt: Show the Print on Validation option in the Pick operation type.

.. _inventory/shipping_receiving/configure-printers:

Configure printers
==================

By default, Odoo will download the PDF document to the device, but the printer can be configured to
print the document directly.

Four types of connections can be configured from the :menuselection:`Inventory app --> Configuration
--> Manage Printers` menu:

- **ZPL:** Print ZPL carrier or product labels over the network.
- **ePOS:** Print PNG carrier labels or any PDF label.
- **Obox**: Print ZPL or PDF reports to devices linked to an IoT Box.
- :doc:`IoT <../../../../general/iot/devices/printer>`: Print ZPL or PDF reports depending on the
  printer's capabilities.

.. note::
    - For *ePOS* and *ZPL*, the printer's IP address **must** be set up.
    - For *IoT* printers, the records are automatically created when an IoT Box detects one. Refer
      to the :doc:`Connect a printer <../../../../general/iot/connect>` documentation for details on
      connecting an IoT Box to Odoo's *IoT* app.

.. important::
   Recent Zebra printers ship with the built-in web server (HTTP) **disabled** by default. The
   **ZPL** printer type requires that the web server **must** be enabled to communicate with the
   printer. Turn it on again before configuring the printer in Odoo.

   To re-enable it, send the following command to the printer's IP address, then restart the
   printer:

   .. tabs::

      .. group-tab:: Linux/macOS

         .. code-block:: bash

            echo '! U1 setvar "ip.http.enable" "on"' | nc <printer_ip> 9100

      .. group-tab:: Windows

         .. code-block:: powershell

            $tcp = New-Object Net.Sockets.TcpClient('<printer_ip>',9100)
            $stream = $tcp.GetStream()
            $bytes = [Text.Encoding]::ASCII.GetBytes('! U1 setvar "ip.http.enable" "on"' + "`r`n")
            $stream.Write($bytes,0,$bytes.Length)
            $stream.Flush()
            $tcp.Close()

   Replace `<printer_ip>` with the printer's actual IP address in both commands.

.. _inventory/shipping_receiving/delivery-slip:

Delivery slip
=============

A *delivery slip* contains recipient and package details, usually placed inside (or attached to) the
package.

.. seealso::
   - :doc:`Tracking label <../setup_configuration/labels>`

After :ref:`enabling the Delivery Slip setting <inventory/shipping_receiving/print_setup>` in the
*Hardware* tab configuration options, clicking :guilabel:`Validate` on the desired operation type
downloads a PDF of the delivery slip.

The delivery slip shows products, quantities, the delivery order reference number, and the total
order weight.

.. image:: print_on_validation/delivery-slip.png
   :alt: Example delivery slip.

.. _inventory/shipping_receiving/return-slip:

Return slip
===========

Print a *return slip* to include in a delivery for customer return packages. It identifies the
return, links to the sales order, and includes item details and customer information. It can also
include specific return instructions for the customer.

After :ref:`enabling the Return Slip setting <inventory/shipping_receiving/print_setup>` in the
*Hardware* tab configuration options, clicking :guilabel:`Validate` on the desired operation type
downloads a PDF of the return slip.

The return slip displays the company's return address, along with barcodes for both the order and
the return operation.

.. image:: print_on_validation/return-slip.png
   :alt: Example return slip.

.. _inventory/shipping_receiving/product-labels:

Product labels
==============

Print *product labels* to affix to items in an order, providing essential information, such as
product name, barcode, and price.

After navigating to the intended operation type (:menuselection:`Inventory app --> Configuration -->
Operations Types`), in the *Hardware* tab, select the :guilabel:`Product Labels` option.

Doing so makes the :guilabel:`Print label as` drop-down menu visible, where each product label can
be printed as:

- :guilabel:`2 x 7 with price`: PDF displays product name, barcode, and price, fitting two rows and
  seven columns of product labels per page.

  .. spoiler:: Example 2 x 7

     .. image:: print_on_validation/two-seven.png
        :alt: Example 2 x 7 with price.

- :guilabel:`4 x 7 with price`: displays product name, barcode, and price, fitting four rows and
  seven columns of product labels per page.

  .. spoiler:: Example 4 x 7

     .. image:: print_on_validation/four-seven.png
        :alt: Example 4 x 7 with price.

- :guilabel:`4 x 12`: displays product name and barcode. Fits four rows and twelve columns of
  product labels per page.

  .. spoiler:: Example 4 x 12

     .. image:: print_on_validation/four-twelve.png
        :alt: Example 4 x 12.

- :guilabel:`4 x 12 with price`: displays product name, barcode, and price. Fits four rows and
  twelve columns of product labels per page.
- :guilabel:`ZPL Labels`: prints labels in the Zebra Programming Language (ZPL) containing the
  product name and barcode. Readable for Zebra printers to automatically print labels.
- :guilabel:`ZPL Labels with price`: prints labels in the :abbr:`ZPL (Zebra Programming Language)`
  containing the product name, barcode, and price.

.. note::
   Product labels can be manually printed from any delivery order, by clicking the :guilabel:`Print
   Labels` button.

.. _inventory/shipping_receiving/lot-sn-labels:

Lot/SN Labels
=============

Print *lot/SN labels* to affix to items in an order, providing essential information, such as
product name, lot or serial number, and the barcode.

To automatically print this PDF, navigate to the intended operation type's options page
(:menuselection:`Inventory app --> Configuration --> Operations Types`). Then, in the *Hardware*
tab, select the :guilabel:`Lot/SN Labels` option.

Doing so makes the :guilabel:`Print label as` drop-down menu visible, where each product label can
be printed as:

- :guilabel:`4 x 12 - One per lot/SN`: PDF with labels for unique lot/serial numbers in the order,
  including product name, lot/serial number, and barcode. Fits four rows and twelve columns per
  page.

  .. spoiler:: Example 4 x 12 - One per lot/SN

     .. figure:: print_on_validation/four-twelve-lots.png
        :alt: Order with only one unique set of lot/serial numbers.

        Labels for an order with only one unique set of lot/serial numbers.

- :guilabel:`4 x 12 - One per unit`: PDF with labels matching the quantity of items, displaying the
  product name, lot/serial number, and barcode. Fits four rows and twelve columns per page.
- :guilabel:`ZPL Labels - One per lot/SN`: prints labels in :abbr:`ZPL (Zebra Programming
  Language)`, containing the product name, lot/serial number, and barcode.
- :guilabel:`ZPL Labels - One per unit`: prints labels with the quantity of items in :abbr:`ZPL
  (Zebra Programming Language)`, containing the product name, lot/serial number, and barcode.

.. _inventory/shipping_receiving/carrier-labels:

Carrier labels
==============

To automatically print a *carrier label* with the recipient address, tracking number, and carrier
details for specific third-party shipping carriers, complete the following setup:

#. Select the :guilabel:`Carrier Labels` checkbox in the :ref:`operation type settings
   <inventory/shipping_receiving/print_setup>`.
#. :ref:`Configure a printer <inventory/shipping_receiving/configure-printers>`.
#. Assign the carrier label to the printer.
#. Configure the shipping method's :ref:`label type <inventory/shipping_receiving/label-type>`.

After :ref:`connecting a compatible printer to Odoo
<inventory/shipping_receiving/configure-printers>`, go to :menuselection:`Inventory -->
Configuration --> Manage Printers`, and select the desired printer.

In the printer configuration form, select the :guilabel:`Shipping Labels` report in the
:guilabel:`Linked Reports` field.

.. note::
   The :guilabel:`Shipping Documents` report is for :ref:`export documents
   <inventory/shipping_receiving/export-doc>`.

.. note::
   For **IoT printers** only: ensure the :guilabel:`Report Type` matches the printer's type.

   - For laser printers, set the :guilabel:`Report Type` to :guilabel:`PDF`.
   - For Zebra printers, set the :guilabel:`Report Type` to :guilabel:`Text`.

.. _inventory/shipping_receiving/label-type:

Shipping carrier label type
---------------------------

Next, complete the setup for the :doc:`third-party shipping connector
<../setup_configuration/third_party_shipper>`. After that, go to :menuselection:`Inventory app -->
Configuration --> Shipping Methods`, and select the desired shipping method.

On the shipping method configuration form, in the *(carrier name) Configuration* tab, ensure the
:guilabel:`Label Format` matches the report type assigned earlier:

- For ePOS printers, set the :guilabel:`Label Format` to :guilabel:`PNG`.
- For newer Zebra (ZPL) printers, set the :guilabel:`Label Format` to :guilabel:`ZPLII`.
- For legacy Eltron and older Zebra printers that do not support ZPL, set the :guilabel:`Label
  Format` to :guilabel:`EPL2`.
- For laser printers, set the :guilabel:`Label Format` to :guilabel:`PDF`.

.. image:: print_on_validation/label-type.png
   :alt: Show the *Label Type* field on FedEx's shipping method configuration page.

Example carrier label
---------------------

After validating the operation, the carrier label is generated in the chatter, and printed using the
IoT-connected printer.

.. spoiler:: Example carrier label

     .. figure:: print_on_validation/fedex-carrier-label.png
        :alt: Show an example carrier label for FedEx.

        Carrier label for FedEx, containing the recipient address, tracking number, barcode, and
        other shipping information.

.. seealso::
   :doc:`Print carrier labels <../setup_configuration/labels>`

.. _inventory/shipping_receiving/export-doc:

Export document
===============

An *export document*, required by customs to ship packages from one country to another, can be
automatically printed in Odoo by following these steps:

#. Select the :guilabel:`Export Documents` checkbox in the :ref:`operation type settings
   <inventory/shipping_receiving/print_setup>`.
#. :ref:`Configure a printer <inventory/shipping_receiving/configure-printers>`.
#. Assign the export document to the printer.

Similar to the printer assignment instructions for carrier labels, after :ref:`connecting a
compatible printer to Odoo <inventory/shipping_receiving/configure-printers>`, go to
:menuselection:`Inventory --> Configuration --> Manage Printers`, and select the desired printer.

In the printer configuration form, select the :guilabel:`Shipping Documents` report in the
:guilabel:`Linked Reports` field.

.. spoiler:: Example export document

   .. figure:: print_on_validation/export-doc.png
      :alt: Export document for a shipment from the USA to Belgium.

      Export document for a shipment from the USA to Belgium.

.. _inventory/print_on_validation/cmr:

Consignment note (CMR)
======================

The CMR convention (Convention on the Contract for the International Carriage of Goods by Road)
governs the transportation of cargo by road. The majority of European states have ratified the
convention.

A standard waybill or transport document was developed to aid in this treaty. This is called a
consignment note (also known as a CMR waybill). Senders are required to produce these forms. A
waybill consists of four parts:

#. Sender's copy (in red)
#. Receiver's copy (in blue)
#. Carrier's copy (in green)
#. Second carrier's copy (in black)

Odoo completes these forms using the information it has; any additional information must be added
manually.

To print these delivery documents automatically upon validation:

#. Select :guilabel:`Consignment Note (CMR)` in the delivery order :ref:`operation types form
   <inventory/shipping_receiving/print_setup>`.
#. :ref:`Configure a printer <inventory/shipping_receiving/configure-printers>`.
#. Validate a delivery order. The documents will print automatically.

.. seealso::
   :ref:`inventory/dispatch/cmr`

.. _inventory/shipping_receiving/package-content:

Package content
===============

A *package content* PDF includes the package's barcode, packed date, along with a list of contained
products and quantities.

To print this form automatically, go to :menuselection:`Inventory app --> Configuration -->
Operation Types`, and select the desired operation type. Then, go to the *Hardware* tab, and select
the :guilabel:`Package Contents` checkbox.

.. important::
   If the option is not available, enable the :doc:`Packages
   <../../product_management/configure/package>` feature, by going to :menuselection:`Inventory app
   --> Configuration --> Settings`, selecting the :guilabel:`Packages` checkbox, and clicking
   :guilabel:`Save`.

After enabling the feature in the *Hardware* tab, validating the operation prints a PDF of the
package contents.

.. spoiler:: Example package content PDF

   .. figure:: print_on_validation/package-content.png
      :alt: Package contents form showing the package contents, barcode, and pack date.

      Package contents showing the package contents, barcode, and pack date.

.. _inventory/shipping_receiving/package-label:

Package label
=============

A *package label* that shows the package's barcode and pack date can be configured to print upon
clicking the *Put in Pack* button.

.. important::
   The :guilabel:`Put in Pack` button is available **only** when the :doc:`Packages
   <../../product_management/configure/package>` feature is enabled in :menuselection:`Inventory app
   --> Configuration --> Settings`.

   After it is enabled, the :guilabel:`Put in Pack` button is available on all inventory operations
   (e.g. receipt, pickings, internal transfers, delivery orders, etc.).

To automatically print the package label when the :guilabel:`Put in Pack` button is clicked, go to
:menuselection:`Inventory app --> Configuration --> Operation Types`. Select the desired operation
type, and select the :guilabel:`Package Label` checkbox in the *Hardware* tab. Labels can be printed
in :guilabel:`PDF` or :guilabel:`ZPL` file formats, as defined in the :guilabel:`Print label as`
field.

.. spoiler:: Example of package barcode

   .. image:: print_on_validation/package-barcode.png
      :alt: PDF of package barcode and package date.
