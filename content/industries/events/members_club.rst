:industry_module: members_club
:knowledge_xmlid: members_club.welcome_article

.. _industries/members_club:

============
Members club
============

The **Members Club** industry package helps membership clubs manage membership inquiries, levels,
recurring fees, online sales, events, and member communication in Odoo. It connects the club’s
services and community activities with each member’s ongoing relationship.

Use the package to offer membership levels, sell plans online, and organize club events. Member
prices and recurring subscriptions support the club's services while website pages, newsletters, and
social posts keep the community informed.

.. _industries/members_club/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow membership inquiries, partnerships, and member levels.
* The **Sales** app and the **Subscriptions** app: Sell membership products and manage recurring
  fees and renewals.
* The **Website** app and the **eCommerce** app: Present the club and sell memberships and branded
  products.
* The **Events** app: Publish club activities and manage tickets and attendance.
* The **Email Marketing** app and the **Social Marketing** app: Send newsletters and schedule
  community posts.

Use a separate `Odoo trial database <http://Odoo.com/trial>`__ for the sample membership workflows.

.. _industries/members_club/configure-membership-levels:

Configure membership levels
===========================

Create the membership levels under :menuselection:`CRM --> Configuration`. Link a level to a
pricelist when its members receive specific prices.

In the **Sales** app, create the membership service products and configure :guilabel:`Create
Membership` with the corresponding level. Products can be sold once or through a recurring
subscription. The purchase activates the configured membership and associated pricelist.

:doc:`Record membership inquiries <../../applications/sales/crm/acquire_leads/email_manual>`

.. _industries/members_club/follow-members-and-inquiries:

Follow members and inquiries
============================

Record incoming requests in the **CRM** app, categorize them, and schedule onboarding activities.
Maintain member status, level, and renewal information in the membership records.

Use tags and filters for interests, membership tiers, or recent joiners. Schedule communications for
expiry, event invitations, and club announcements. Follow requests for premium plans or other member
services through the same opportunity workflow.

.. _industries/members_club/manage-recurring-fees:

Manage recurring fees
=====================

Create recurring plans in the **Subscriptions** app for monthly, annual, family, or student
memberships. Set the products, prices, and billing periods, then confirm the agreed subscription.

Follow recurring invoices, payments, and renewals. Configure the portal's self-service options for
the plan changes or cancellations the club permits. Review recurring-revenue and cancellation
reports when following retention.

:doc:`Configure recurring membership plans <../../applications/sales/subscriptions>`

.. _industries/members_club/sell-memberships-and-products-online:

Sell memberships and products online
====================================

Publish membership products and branded items in the **eCommerce** app. Configure payment methods,
member prices, and any promotions or coupons used by the club.

Offer membership packages with related products or event access where the package configuration
supports it. Explain the included benefits on the product page.

:doc:`Configure discount and loyalty programs
<../../applications/sales/sales/products_prices/loyalty_discount>`

.. _industries/members_club/organize-club-events:

Organize club events
====================

In the **Events** app, create seminars, galas, tournaments, or webinars. Configure ticket tiers,
early-bird offers, and the registration form. Add schedules and speaker information to the website
event page.

Use ticket QR codes for event check-in and follow the attendance records. Configure the event's
lead-generation rules when registrations should create CRM opportunities, then schedule any
post-event follow-up.

:doc:`Events <../../applications/marketing/events>`

.. _industries/members_club/communicate-with-the-community:

Communicate with the community
==============================

Use the **Email Marketing** app for welcome messages, newsletters, and event announcements. Select
the relevant member groups rather than sending every message to the whole list.

Use the **Social Marketing** app to schedule posts and follow engagement. With the **Marketing
Automation** app configured, create campaigns for the club's chosen follow-up events or member
actions, including the relevant online-sales follow-up.

:doc:`Create member mailing lists <../../applications/marketing/email_marketing/mailing_lists>`

.. _industries/members_club/maintain-the-club-website:

Maintain the club website
=========================

Use the **Website** app for the club's mission, blog, gallery, services, and event pages. Connect
contact forms to CRM and set page access where content should be restricted to the intended members.

Members can use portal access to follow their subscriptions and orders. Review website search-engine
information and visitor analytics when improving the pages.

:doc:`Configure website page access <../../applications/websites/website/structure/pages>`

.. _industries/members_club/go-further:
.. _industries/members_club/additional-apps:

Additional apps
===============

Member onboarding, meetings, and financial and membership reporting can support the club between
events:

* Use the **Sign** app to collect signatures on membership agreements, waivers, and club rules.
* Use the **Appointments** app to book member consultations and visits for prospective members.
* Use the **Marketing Automation** app to configure welcome, renewal, and re-engagement campaigns.
* Use the **Accounting** app to follow fees, payment status, and financial reporting.
* Use the **Dashboards** app to review membership growth, retention, cancellations, and event
  results.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
