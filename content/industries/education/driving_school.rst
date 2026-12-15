:industry_module: driving_school
:knowledge_xmlid: driving_school.welcome_article

.. _industries/driving_school:

==============
Driving school
==============

The **Driving School** industry package helps driving schools manage learner records, lesson and
exam packages, instructor schedules, vehicle servicing, and signed agreements in Odoo. It connects
the learner’s first purchase with lesson booking and exam preparation.

Staff can sell lesson packages and record prepaid credits, request signatures on waivers, and offer
online booking. Learners can use their portal to follow appointments and remaining credits, while
instructors review their calendars and the school plans vehicle servicing.

.. _industries/driving_school/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Sales** app: Sell lesson and exam packages, manage prepaid credits, and prepare customer
  invoices.
* The **Sign** app: Request signatures on waivers and student agreements.
* The **Appointments** app: Provide lesson booking with configured instructor and resource
  availability.
* The **Planning** app and the **Calendar** app: Organize instructor work and review booked lessons.
* The **Fleet** app: Follow driving-school vehicles, odometer readings, services, and contracts.
* The **Website** app and the **eCommerce** app: Present the school and sell packs or lessons
  online.
* The **Contacts** app: Maintain learner details, portal access, and communication records.

.. _industries/driving_school/sell-lessons-and-course-packages:

Sell lessons and course packages
================================

1. Create a quotation in the **Sales** app and select or create the learner's contact.
2. Select a quotation template, such as the package for a category B driving license.
3. Review the lessons, exams, prices, and payment terms.
4. Send the quotation for online signature.
5. Confirm the accepted order, then create and confirm the invoice.
6. Open the learner's contact and use the gear menu to grant portal access for lesson booking.

Create quotation templates for commonly sold course packages. The website's the **eCommerce** app
catalog also allows learners to buy packs or individual lessons online before booking.

:doc:`Prepare lesson-package quotation templates
<../../applications/sales/sales/sales_quotations/quote_template>`

.. _industries/driving_school/prepaid-lesson-credits:

Prepaid lesson credits
----------------------

Pack products credit loyalty cards with points used for lessons and exams. Configure the programs
from :menuselection:`Sales --> Products --> Discounts & Loyalty`. Quotation templates containing the
configured hour packs also credit the learner's loyalty card.

.. _industries/driving_school/use-a-prepaid-lesson-or-exam:

Use a prepaid lesson or exam
----------------------------

1. Open the lesson type in the **Appointments** app and create a booking in its calendar, selecting
   the date and learner.
2. Create a sales order for that learner and add the corresponding lesson or exam product.
3. Click :guilabel:`Reward` at the bottom of the quotation and select the applicable prepaid
   benefit.
4. Review the total, which is zero when the reward covers the lesson.
5. Confirm the order to consume the corresponding loyalty-card points.

A learner can also purchase a single lesson directly without using prepaid credits.

.. _industries/driving_school/request-signed-waivers:

Request signed waivers
======================

1. Open the learner in the **Contacts** app and complete the email address.
2. Save the record and select :guilabel:`Request Signature` from the gear menu beside the contact
   name.
3. Select the waiver template and send the signature request.
4. Use :guilabel:`Signature Requested` on the contact to follow or resend a pending request.

When the learner signs, the signed document is recorded in the contact's chatter. Define additional
waiver templates in the **Sign** app when the school's agreements change.

Use the contact's chatter to email the learner and keep a record of arrangements, such as planning
an exam session.

:doc:`Contacts <../../applications/essentials/contacts>`

:doc:`Request signatures on waivers <../../applications/productivity/sign/request_signatures>`

.. _industries/driving_school/configure-and-book-lessons:

Configure and book lessons
==========================

:doc:`Configure lesson types and availability
<../../applications/productivity/appointments/appointment_types>`

.. _industries/driving_school/lesson-resources:

Lesson resources
----------------

Review the appointment types and their resources in the **Appointments** app. The **Projection
Room** resource for theory lessons is shareable, allowing multiple bookings within the configured
capacity. Vehicles require their own availability rather than a shared room's booking model.

Practical lessons use instructor availability and assume the instructor has a vehicle available.
Review this arrangement against the school's actual vehicle allocation.

.. _industries/driving_school/online-booking:

Online booking
--------------

1. On the website, select :guilabel:`Schedule an appointment`.
2. Click :guilabel:`Book now` for the lesson category matching the learner's purchased credits.
3. Select an available slot and continue to payment.
4. Pay for the lesson directly, or log in and claim the eligible prepaid lesson benefit.
5. Confirm the booking.

.. note::
   The demonstration account has prepaid lessons for a category B license. Select a category B
   lesson when exploring the prepaid booking flow with that account.

Learners can review bookings, orders, and their lesson and exam balances from the portal.

.. _industries/driving_school/manage-instructor-availability:

Manage instructor availability
==============================

Instructors use the **Calendar** app to review booked appointments. The demonstration setup requires
practical lessons to be booked four days in advance; adapt that booking notice to the school's
scheduling needs. Calendar synchronization can keep Odoo appointments alongside other calendars.

When an instructor is unavailable, open :menuselection:`Appointments --> Configuration --> Leaves`,
create a leave for the relevant resource, and save it. The leave blocks new bookings for that
resource during the selected period.

:doc:`Sync the Odoo Calendar <../../applications/productivity/calendar/google>`

:doc:`Calendar <../../applications/productivity/calendar>`

.. _industries/driving_school/follow-vehicles-and-servicing:

Follow vehicles and servicing
=============================

Open the **Fleet** app to review the school's vehicles. Update odometer readings from each vehicle's
smart button and maintain the model records from :guilabel:`Configuration`.

Record servicing, repairs, and maintenance from the vehicle record or the :guilabel:`Services` menu.
Follow the associated service contracts and fuel information as part of the vehicle's operating
records.

:doc:`Record vehicle servicing <../../applications/hr/fleet/service>`

.. _industries/driving_school/go-further:
.. _industries/driving_school/additional-apps:

Additional apps
===============

Financial records and school-specific forms can complement learner, lesson, and vehicle management:

* Use the **Accounting** app to reconcile learner payments and follow vehicle and operating
  expenses.
* Use the **Studio** app to adapt learner forms, records, and school workflows.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
