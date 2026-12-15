:industry_module: yoga_pilates
:knowledge_xmlid: yoga_pilates.welcome_article

.. _industries/yoga_pilates:

=======================
Yoga and Pilates studio
=======================

The **Yoga and Pilates Studio** industry package helps yoga and Pilates studios manage class
schedules, instructor availability, room capacity, passes, memberships, and online bookings in Odoo.
It connects single entries, class packs, and recurring memberships with the people enrolled in each
class.

Use the package to offer single entries, class packs, and recurring memberships, then match the
class schedule with instructor availability. A studio website, workshops, and feedback forms provide
places to explain the offer and keep in touch with the community.

.. _industries/yoga_pilates/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Appointments** app: Publish bookable yoga and Pilates classes with resource capacities.
* The **Planning** app: Assign instructor shifts according to configured roles and availability.
* The **Subscriptions** app: Manage recurring membership orders and their billing schedules.
* The **Website** app and the **eCommerce** app: Present the studio and sell eligible classes,
  packs, and memberships online.
* The **Events** app: Manage registrations for workshops, retreats, and other special sessions.
* The **Surveys** app: Collect feedback about classes, instructors, and studio arrangements.
* The **Employees** app: Maintain instructor records and the roles used for scheduling.
* The **CRM** app: Follow booking-related opportunities and private-session inquiries.
* The **Sales** app: Prepare membership orders, class-pack sales, and private-session quotations.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/yoga_pilates/define-classes-passes-and-memberships:

Define classes, passes, and memberships
=======================================

Create products for the studio's offer, such as single-class entries, five-class packs, and monthly
unlimited memberships. Explain what each product includes and which classes are eligible before
publishing it for sale.

.. _industries/yoga_pilates/membership-pricing:

Membership pricing
------------------

Create a pricelist for each membership level. Configure the applicable prices or discounts for the
class products included in that level.

For a membership product, select :guilabel:`Service – Membership / Partnership` and link the product
to its :guilabel:`Membership Level`. Associate that level with the relevant pricelist. In the
package's membership workflow, purchasing the membership assigns the customer its level and pricing.

For example, a level with a 100% discount on eligible Pilates classes displays those classes at €0
for the member. Review eligibility and the membership's active period so the price matches the offer
that was sold.

.. _industries/yoga_pilates/recurring-plans:

Recurring plans
---------------

Use the **Subscriptions** app for recurring plans such as monthly unlimited access. Configure the
recurrence and billing arrangements on the relevant subscription product and follow the membership's
renewal and payment status.

Set an end date when a subscription should close at a defined time. If customer self-service closure
is enabled for the plan, members can use the portal to request cancellation according to that
configuration.

.. _industries/yoga_pilates/five-class-packs:

Five-class packs
----------------

Create the sample **5-Class Yoga & Pilates Card** product, then configure a :guilabel:`Loyalty
Cards` program under :guilabel:`Discount & Loyalty`. Add a rule that awards five points for
purchasing the pack and a reward that spends one point on a 100% discount for one eligible class.

Set the eligible products and sales channels for the program. Members can apply an available reward
during a qualifying booking checkout. After all five points have been used, bookings follow the
applicable class price unless another membership or reward applies.

.. _industries/yoga_pilates/schedule-classes-and-instructors:

Schedule classes and instructors
================================

.. _industries/yoga_pilates/class-bookings:

Class bookings
--------------

Create class types in the **Appointments** app, such as **Vinyasa Yoga** or **Pilates Reformer**.
Set the class times and assign the required resources, such as the **Garden room**, with the
appropriate capacity for shared class bookings.

Link each bookable class to its sale product. For example, associate a **Morning Flow** class with
**Yoga Single Entry**. Review the booking duration, capacity, and eligible membership price before
sharing the class link.

.. _industries/yoga_pilates/instructor-assignments:

Instructor assignments
----------------------

In an instructor's employee record, open :guilabel:`Work Information` and set the relevant
:guilabel:`Role`. Use those roles to represent the class work the instructor can be scheduled for.

Create instructor shifts in the **Planning** app for the studio's operating hours and class
schedule. Set the required role for each shift, then use :guilabel:`Auto Plan` to assign eligible
instructors according to the configured roles and availability. Review the proposed assignments and
publish the plan once each class has the required coverage.

.. _industries/yoga_pilates/publish-the-studio-offer-and-workshops:

Publish the studio offer and workshops
======================================

Use the **Website** app to explain the studio's approach, classes, membership options, and booking
arrangements. Prepare a pricing page that describes each plan and links to the correct product
rather than leaving customers to interpret a list of product names.

Publish the class-booking links and configure the online checkout and payment provider for paid
bookings. In the package's configured booking workflow, new bookings can create CRM opportunities
for following interested visitors. Review those records and assign the appropriate follow-up rather
than treating every class visit as a new sales request.

Use the **Events** app for special workshops or retreats, such as the sample prenatal-yoga session.
Set the date, registration capacity, ticket or pricing arrangements, and published description for
the event.

.. _industries/yoga_pilates/prepare-private-session-quotations:

Prepare private-session quotations
==================================

Create a product such as **Private Yoga Class – Group Session** for tailored requests. Adapt the
website's :guilabel:`Contact Us` form to collect the information needed for a corporate session,
private group, or retreat.

Follow the request in the **CRM** app and prepare a quotation using the sample **Private Yoga Class
– Group Session (15+ People) Quotation Template**. Adjust the participants, services, date, price,
and terms to the agreed request.

Confirm the accepted order, then reserve the required room and instructor through the studio's
booking and scheduling workflows. A quotation alone does not reserve those resources unless the
corresponding automation has been configured.

.. _industries/yoga_pilates/collect-class-feedback:

Collect class feedback
======================

Create a :guilabel:`Survey` for the class experience, instructor feedback, or workshop arrangements.
Share it with the intended participants and review the responses together with the relevant class or
event records. Use the feedback to decide which timetable, communication, or studio arrangements
need attention.

.. seealso::
   - :doc:`Configure class types and resource capacity
     <../../applications/productivity/appointments/appointment_types>`
   - :doc:`Configure class-pack rewards
     <../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/yoga_pilates/go-further:
.. _industries/yoga_pilates/additional-apps:

Additional apps
===============

Counter merchandise, member reminders, and promotion can support the studio alongside its class
timetable and membership sales:

* Use the **WhatsApp** app to send approved booking or member messages through a configured WhatsApp
  connection.
* Use the **Point of Sale** app to sell mats, blocks, reformer socks, or eligible class packs at the
  studio counter.
* Use the **Social Marketing** app to schedule posts about classes, workshops, and studio news on
  supported accounts.
* Use the **Accounting** app to follow membership payments, studio costs, and financial reports.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
