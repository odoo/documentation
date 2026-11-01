.. meta::
   :description: Configure skill types, skills, and skill levels in the Odoo Employees app, to track
                 what employees know and how well they know it.

======
Skills
======

Skills track what employees know and how well they know it, such as languages, soft skills, or
certifications. Skills are grouped in *skill types*: each skill type contains related skills, and
defines the levels employees can reach in them.

Skill types must be configured before skills can be added to an :ref:`employee record
<employees/skills>`. By default, Odoo comes with several skill types preconfigured, such as
*Languages* and *Soft Skills*.

.. _employees/skill-types:

Create skill types
==================

To view the currently configured skill types and create new ones, navigate to
:menuselection:`Employees app --> Configuration --> Employee --> Skill Types`.

Click :guilabel:`New`, and a new *Skill Type* form loads. Fill out the following details:

- :guilabel:`Skill Type`: Enter a name for the type of skill. This acts as the parent category for
  more specific skills and should be generic.
- :guilabel:`Color`: Click the existing color to view the available colors. Click the desired color
  to select it.
- :guilabel:`Certification`: Enable this toggle to indicate the skills of this type are
  certifications. The skills can then be added to the :ref:`Certifications
  <employees/certifications>` tab of the employee record, with a validity period.
- :guilabel:`Skills`: Click :guilabel:`Add a line` and enter the :guilabel:`Name` for the new skill,
  then repeat for all other needed skills.
- :guilabel:`Levels`: Click :guilabel:`Add a line`, and enter a :guilabel:`Name` and
  :guilabel:`Progress` percentage (`0`-`100`) for each level.

  Set a :guilabel:`Default Level` by enabling the toggle on the desired line. Only one level can be
  the default level. Typically, the lowest level is chosen, but any level can be selected.

  Once the form is saved, the levels are sorted by :guilabel:`Progress`, with the highest level at
  the top and the lowest at the bottom, regardless of the default level and the order they were
  entered.

Repeat these steps for all the needed skill types.

.. example::
   To add math skills in yellow, enter `Math` in the :guilabel:`Skill Type` field, click the colored
   circle next to :guilabel:`Color`, and select yellow. Then, in the :guilabel:`Skills` field, enter
   `Algebra`, `Calculus`, and `Trigonometry`. Next, in the :guilabel:`Levels` field, enter
   `Beginner`, `Intermediate`, and `Expert`, with the :guilabel:`Progress` listed as `25`, `50`, and
   `100`, respectively. Enable the :guilabel:`Default Level` toggle on the `Beginner` line to set
   this as the default skill level.

   .. image:: skills/math-skills.png
      :alt: A skill type form for a Math skill type, with all the information entered.

.. seealso::
   - :doc:`certifications`
   - :doc:`skills_inventory`
