==============
Certifications
==============

When jobs require specific knowledge, training, or certifications, track employee certifications
(e.g., classes, tests, seminars) to make sure employees are properly trained and the necessary
documentation is in place. Odoo accepts any type of certification and tracks the validity period of
each certification.

.. important::
   Certifications are part of the employees' skills. To add certifications to an employee profile,
   enable the :guilabel:`Skills Management` option in the :ref:`Employees app settings
   <employees/settings>`.

.. _employees/certifications/certifications-create:

Create certifications
=====================

No certifications are preconfigured in Odoo's **Employees** app; therefore, all certifications must
be added to the database. Certifications are created as :ref:`skill types <employees/skill-types>`,
with one extra step: on the *Skill Type* form, enable the :guilabel:`Certification` toggle. Refer to
the :doc:`skills <skills>` documentation for the other fields of the form.

.. example::
   A United States-based company requires its employees to complete various :abbr:`OSHA
   (Occupational Safety and Health Administration)` training and certify that the training is
   complete.

   The company creates a new skill type and enters :guilabel:`OSHA Training` in the :guilabel:`Skill
   Type` field.

   The various courses are entered in the *Skills* section, including :guilabel:`OSHA 3115 - Fall
   Protection`, :guilabel:`OSHA 3095 - Electrical Standards`, and more.

   There is only one level in the *Levels* section, :guilabel:`Certified`, which is set to
   :guilabel:`100%`.

   .. image:: certifications/osha.png
      :alt: The skill type form configured for various OSHA training courses.

View certifications
===================

To view a full list of all employee certifications, navigate to the :menuselection:`Employees app
--> Learning --> Certifications`.

All certifications appear in a list view. Only skills whose skill type has the
:guilabel:`Certification` toggle enabled appear in this list. All other skills appear in the
:ref:`Skills & certifications <employees/skills>` section of the employee form's *Resume* tab.

Each certification entry displays the following:

- :guilabel:`Employee`: The employee's name, along with their avatar image.
- :guilabel:`Certification`: The name of the certification.
- :guilabel:`From`: When the employee received the certification.
- :guilabel:`To`: The date the certification expires. If the certification has no expiration date,
  :guilabel:`Indefinite` appears in this field.

To display additional columns, such as :guilabel:`Skill Level`, :guilabel:`Skill Type`, and
:guilabel:`Certificate`, click the :icon:`tune` :guilabel:`(optional columns)` icon.

The entries are color-coded:

- Black: The certification is still valid.
- Orange: The certification expires within the next three months.
- Red: The certification expires within the next seven days.
- Gray: The certification has expired.

.. image:: certifications/employee-certifications.png
   :alt: The list of employee certifications.

.. tip::
   To only display the certifications that are currently valid, click the search bar, and
   select the :guilabel:`Valid certification` filter. Certifications can also be grouped by
   :guilabel:`Certification`, :guilabel:`Type`, or :guilabel:`Employee`.

View certifications by expiration status
----------------------------------------

When managing a large number of employees with a variety of certifications, it can be difficult to
determine which employees need to keep necessary certifications current in the default list view. In
this scenario, it is beneficial to view the certifications by expiration status.

To do so:

#. Go to :menuselection:`Employees app --> Learning --> Certifications`.
#. Click the search bar to open the search options.
#. In the *Group By* section, select :guilabel:`Validity Stop` in the :guilabel:`Custom Group`
   drop-down menu.

After doing so, certifications are grouped by expiration month.

.. image:: certifications/status.png
   :alt: The list of employee certifications, grouped by status.

To group by another time frame:

#. Click the search bar.
#. Click :guilabel:`Validity Stop` in the *Group By* section.
#. Select :guilabel:`Year`, :guilabel:`Quarter`, :guilabel:`Month`, :guilabel:`Week`, or
   :guilabel:`Day`.

.. _employees/certifications-form:

Log a certification
===================

To log a certification for an employee, navigate to the :menuselection:`Employees app --> Learning
--> Certifications`. Click :guilabel:`New` to load a blank certification form. The :guilabel:`New`
button appears only after at least one certification is :ref:`created
<employees/certifications/certifications-create>`. Enter the following information on the form:

- :guilabel:`Employee`: Select the employee who received the certification using the drop-down menu.
- :guilabel:`Category`: Click the *type* of certification received. This field appears only if
  several skill types are configured as certifications.
- :guilabel:`Skill`: Select the specific certification received. The presented options change if the
  :guilabel:`Category` is changed.
- :guilabel:`Skill Level`: If the certification's skill type has several *skill levels*, those
  levels appear in this section. Click a level to select the level achieved from the certification.
- :guilabel:`Validity`: Set the validity start and end dates in the two fields. The current date is
  populated in the first field, and :guilabel:`indefinite` is populated in the :guilabel:`To` field,
  by default.
- :guilabel:`Certificate`: If a proof of certification document is available, click the
  :icon:`upload` :guilabel:`Upload your file` button, navigate to the file, and click
  :guilabel:`Select`.

Once all the fields are configured, click the :guilabel:`Save` button. The certification is logged
for the employee and appears in the *Certifications* list and in the *Certifications* tab of the
employee record.

.. image:: certifications/add-cert.png
   :alt: A certification form filled out for an OSHA safety course.
