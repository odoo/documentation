==========
Flexi@Work
==========

.. |ONSS| replace:: :abbr:`ONSS (National Social Security Office)`

A *flexi-job* is an additional job, with a flexible wage and specific social security rules, open to
some workers in the sectors authorized by the law. Besides the :doc:`Dimona <dimona>` of each
flexi-job (category *Flexi-job*), the employer must declare the wages paid to the flexi-job workers
to the |ONSS| with the *Flexi@Work* declaration (*FLXWAGE*), for each payslip.

In Odoo, an employee needs this declaration when their worker code (:guilabel:`Sub-type` field) is a
flexi-job code: *050* (flexi-job manual worker) or *450* (flexi-job employee). These codes are the
sub-types of the :guilabel:`Flexi-Worker` and :guilabel:`Flexi-Employee` employee types.

Create the declarations
=======================

To create a Flexi@Work declaration for a flexi-job worker, use one of these options. Each payslip
can only have one declaration.

- From a validated or paid payslip, click the :icon:`article` :guilabel:`New Flexi@Work` smart
  button.
- From a pay run, once the payslips are validated or paid, click :guilabel:`Flexi@Work`.
- From the payslip list, select the validated or paid payslips, and click :guilabel:`Flexi@Work`.

The **Payroll** app dashboard also displays a :guilabel:`Missing Flexi@Work` warning for the
validated payslips of flexi-job workers without a declaration. To create the missing declarations,
click the warning, and then click :guilabel:`Create Flexi@Work`.

To view the declarations, go to :menuselection:`Payroll app --> Reporting --> Belgium -->
Flexi@Work`, or click the :icon:`article` :guilabel:`Flexi@Work` smart button on the employee form.

Send the declarations
=====================

To send a declaration:

#. Open the declaration. It shows the :guilabel:`Employee`, the :guilabel:`Payslip`, and the
   following fields:

   - :guilabel:`Operation Type`: :guilabel:`Submission` for a new declaration,
     :guilabel:`Modification` to correct a declaration already sent, or :guilabel:`Cancellation` to
     cancel it.
   - :guilabel:`Environment`: :guilabel:`Production` or :guilabel:`Circuit Test`. The |ONSS| does
     not accept the Flexi@Work declarations in the :guilabel:`Declaration Test` environment.

   .. image:: flexi_at_work/flexi-at-work-declaration.png
      :alt: A Flexi@Work declaration for the payslip of a flexi-job employee.

#. Click :guilabel:`Generate XML Report`. The declaration contains the period of the payslip, the
   employer category, the worker code, and the wage paid, split between the remuneration and the
   bonuses.
#. Click :guilabel:`Post ONSS Declaration`.

To learn about the generated files and how to follow up on the answers of the |ONSS|, see
:ref:`payroll/l10n_be/onss-batch`.
