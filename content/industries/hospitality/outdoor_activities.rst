:industry_module: outdoor_activities
:knowledge_xmlid: outdoor_activities.welcome_article

.. _industries/outdoor_activities:

==================
Outdoor activities
==================

The **Outdoor Activities** industry package helps outdoor activity providers manage customer
inquiries, private outings, regular tours, special events, resources, and on-site payments in Odoo.
It connects bookings with the people, equipment, and places available for each experience.

Use the package to offer experiences online and take payments on site. The diving examples below
show how to book a shared boat, collect equipment information, and reserve resources for a private
trip or certification course; adapt those records to the activities the business offers.

.. _industries/outdoor_activities/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **Website** app: Present activities, collect inquiries, and publish booking pages.
* The **CRM** app: Follow inquiries and prepare the details of private bookings.
* The **Sales** app: Create quotations and follow confirmed private-tour orders.
* The **Appointments** app: Offer regular outings and manage bookable resources and capacity.
* The **Events** app: Organize courses and special experiences with tickets and registration
  questions.
* The **Point of Sale** app: Take payments from customers booking or paying on site.
* The **Contacts** app: Maintain customer information across bookings.
* The **Invoicing** app: Invoice the agreed services and follow payments.

Use a separate `Odoo trial database <https://Odoo.com/trial>`__ for the sample booking workflows.

.. _industries/outdoor_activities/arrange-a-private-outing:

Arrange a private outing
========================

.. _industries/outdoor_activities/qualify-the-inquiry:

Qualify the inquiry
-------------------

The package's website contact form creates an opportunity in the **CRM** app. Open a new inquiry,
such as a request for a **Family Dive**, and use :guilabel:`Send Message` in the chatter to discuss
the date, number of participants, and activity requirements.

.. image:: outdoor_activities/outdoor-activity-crm-pipeline-1562cf1d3c.png
   :alt: CRM pipeline with outdoor-activity inquiries.

.. _industries/outdoor_activities/prepare-the-quotation:

Prepare the quotation
---------------------

Click :guilabel:`New Quotation` when the request is ready to price. Select or create the customer,
add the required services and terms, and send the offer.

.. important::
   An opportunity can exist without a customer, but a customer is needed to send its quotation.
   If :guilabel:`New Quotation` opens the customer dialog, select :guilabel:`Create a new customer`
   or
   :guilabel:`Link to an existing customer`. :guilabel:`Do not link to a customer` leaves the
   quotation unlinked.

.. image:: outdoor_activities/private-tour-quotation-action-c61f3285a4.png
   :alt: Private-tour CRM inquiry with the New Quotation button.

After the customer accepts, confirm the sales order and follow the agreed outing from that record.

:doc:`Sending and Creating Quotations <../../applications/sales/crm/acquire_leads/send_quotes>`

.. _industries/outdoor_activities/reserve-the-resource-and-invoice-the-outing:

Reserve the resource and invoice the outing
-------------------------------------------

A private quotation does not reserve the boat by itself. Open :menuselection:`Appointments -->
Schedule --> Resources Bookings`, select the agreed date, and enter the resource, times, and
required booking information. In the demonstration, the resource is the boat used for the dive.

.. image:: outdoor_activities/resource-booking-in-the-7301459588.png
   :alt: Resource booking in the Appointments schedule.

When the service is ready to invoice, return to the sales order and click :guilabel:`Create
Invoice`. Review the eligible services and any agreed down payments, then confirm and send the
invoice. Follow payment status in the **Invoicing** app.

.. _industries/outdoor_activities/offer-regular-tours-online:

Offer regular tours online
==========================

.. _industries/outdoor_activities/configure-the-shared-resource:

Configure the shared resource
-----------------------------

Open :menuselection:`Appointments --> Configuration --> Resources` and create the resource used for
the outing. The example uses the boat **Deep Blue Something**.

Enable :guilabel:`Shareable` when several participants can book the same resource at the same time,
and set its capacity. A boat with 10 available seats has a capacity of 10 for the configured tour.

.. image:: outdoor_activities/shareable-boat-resource-dec4eaac24.png
   :alt: Shareable boat resource with capacity settings.

.. _industries/outdoor_activities/configure-the-appointment-type:

Configure the appointment type
------------------------------

Create an appointment type in the **Appointments** app. Set its duration, schedule, and resource. In
the :guilabel:`Options` tab, choose whether a booking requires payment or manual confirmation.

Use :guilabel:`Questions` to collect the preparation information needed for the outing. For the
diving example, the booking form asks for shoe size and height to arrange equipment.

.. image:: outdoor_activities/tour-appointment-type-with-booking-345e4335a9.png
   :alt: Tour appointment type with booking options and questions.

If only part of the price is payable during booking, configure a reservation-fee or down-payment
product and link it to the appointment type. Follow the remaining balance separately in the agreed
sales and invoicing workflow.

Use :guilabel:`Go to Website` to prepare the booking page, then switch it to :guilabel:`Published`.
Customers can choose an available time and complete the configured booking process.

.. _industries/outdoor_activities/organize-courses-and-special-events:

Organize courses and special events
===================================

.. _industries/outdoor_activities/create-the-event-and-tickets:

Create the event and tickets
----------------------------

Open the **Events** app and create an event with its dates, venue, and participant limit. The
package's example is an **Open Water Diver** certification course.

.. image:: outdoor_activities/event-configuration-for-a-diving-8032012b03.png
   :alt: Event configuration for a diving certification course.

In :guilabel:`Tickets`, define the registration products and prices. Use :guilabel:`Questions` for
participant information and :guilabel:`Communication` for confirmation messages and reminders.

Enable :guilabel:`Online Ticketing` in the Events configuration before selling tickets through the
website. Enable :guilabel:`Tickets with Sale` when event tickets should also be sold through Sales.

Use :guilabel:`Go to Website` to prepare the event description and image, then publish the event
page. For recurring events, reuse an event template. Use event tracks when the course needs a
published agenda. A separate registration-fee product can be used when the booking price covers only
part of the full charge.

:doc:`Create courses and special events
<../../applications/marketing/events/event_setup/create_events>`

.. _industries/outdoor_activities/reserve-resources-used-by-the-event:

Reserve resources used by the event
-----------------------------------

The event registration does not reserve the boat automatically. Reserve it in Appointments for the
event dates, or create a resource leave to block the required period from other bookings.

Open :menuselection:`Appointments --> Configuration --> Resource Leaves`, click :guilabel:`New`, and
select the resource and start and end dates. This prevents the blocked time from being offered in
its appointment availability.

.. image:: outdoor_activities/resource-leave-blocking-the-boat-4278fe3d75.png
   :alt: Resource leave blocking the boat for an event.

.. _industries/outdoor_activities/take-payments-on-site:

Take payments on site
=====================

Configure the **Point of Sale** app with the activities or products offered at the counter and the
enabled payment methods. Confirm that the participant can join the outing and record the required
booking or event registration; a counter payment alone does not reserve a resource.

Open the register from the sales-point dashboard and enter the opening cash balance.

.. image:: outdoor_activities/point-of-sale-register-for-on-site-eafc9b4b1f.png
   :alt: Point of Sale register for on-site activity payments.

Add the service, proceed to payment, and select the customer's payment method. The demonstration
uses cash. Enter the amount received and validate the order.

.. image:: outdoor_activities/cash-payment-for-an-activity-in-0c03f48677.png
   :alt: Cash payment for an activity in Point of Sale.

Print or email the receipt after payment. Configure the receipt printer through the sales-point
settings when printing is needed at the activity desk.

:doc:`Point of Sale configuration <../../applications/sales/point_of_sale/use>`

.. _industries/outdoor_activities/go-further:
.. _industries/outdoor_activities/additional-apps:

Additional apps
===============

Equipment sales and hire, staff schedules, and feedback can be managed alongside the outings and
courses:

* Use the **eCommerce** app to sell equipment and merchandise online.
* Use the **Rental** app to schedule equipment hire and follow pickup and return.
* Use the **Inventory** app to track equipment and supplies and configure replenishment or
  expiration tracking.
* Use the **Quality** app to record the equipment inspections defined by the activity provider.
* Use the **Planning** app to organize guide, instructor, and activity-desk shifts.
* Use the **Employees** app to maintain staff records and roles.
* Use the **Accounting** app to follow activity revenue, supplier costs, and payments.
* Use the **Marketing Automation** app, the **Email Marketing** app, the **Social Marketing** app,
  and the **SMS Marketing** app to organize follow-up campaigns and announce upcoming activities.
* Use the **Surveys** app to collect participant feedback after an outing or course.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
