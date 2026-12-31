==========
AI credits
==========

.. |AI| replace:: :abbr:`AI (Artificial Intelligence)`

|AI| *credits* are the unit of measure Odoo uses to track consumption across all Odoo |AI| features.
Credits act as a single, unified currency for the entire database, giving every user access to a
broad range of capabilities, from generating website pages to transcribing calls and running agentic
automations. Credits are only consumed when an |AI| feature is used, and are priced at roughly the
same rate as API tokens purchased directly from |AI| providers.

.. _ai/credits/estimates:

Usage estimates
===============

The number of credits consumed by a request depends on the volume of records Odoo needs to read and
process to complete it. As a result, actual credit usage varies from one request to another.

The table below provides estimated costs for typical uses of each feature.

.. list-table::
   :header-rows: 1
   :stub-columns: 1
   :widths: 25 50 25

   * - Feature
     - Example prompt
     - Estimated cost
   * - Email drafts
     - *Summarize the chatter and write a follow-up email.*
     - .03 credits
   * - AI fields
     - *Identify the industry sector for this contact.*
     - .04 credits
   * - Open a view
     - *Show me the leads in progress.*
     - .04 credits
   * - Update records
     - *Reassign my leads to Marc Demo.*
     - .11 credits
   * - Create a project and tasks from a PDF
     - *Create a project and tasks based on this PDF.*
     - .05 credits
   * - AI website
     - *Create a page.*
     - .15 credits
   * - Update a field with AI
     - *Rewrite this product description in a friendlier tone.*
     - .04 credits
   * - Image editing
     - *Improve the image of my product.*
     - .11 credits
   * - Agentic automations
     - *Create an agent and run its initial execution.*
     - .12 credits

.. note::
   These figures are estimates intended as a general benchmark. The final cost of a request is
   calculated based on the actual number of records processed.

.. _ai/credits/tracking:

Track credit consumption
========================

Administrators can monitor credit usage across the entire database. To do so, navigate to
:menuselection:`AI app --> Usage`.

From this view, use the :guilabel:`Filters` and :guilabel:`Group By` options in the search bar to
analyze consumption data and identify any unexpected costs.

To investigate a specific charge, click the corresponding line to open the related conversation, or
view the exact records that incurred the charge.

.. _ai/credits/notifications:

Set up low-balance notifications
================================

To avoid service interruptions when credits run low, configure low-balance email notifications on
the :doc:`In-App Purchase (IAP) </applications/essentials/in_app_purchase>` account.

To do so, navigate to :menuselection:`Settings app --> General Settings`, and scroll to the
:guilabel:`Contacts` section. Under the :guilabel:`Odoo IAP` heading, click :guilabel:`View My
Services`, then select the AI service.

On the account page, tick the :guilabel:`Warn me` checkbox, then enter a :guilabel:`Threshold` and
the :guilabel:`Warning Email` address that should receive the notification.

.. tip::
   Use a shared mailbox, such as an accounting or IT address, as the :guilabel:`Warning Email` so
   that low-balance alerts reach the right team, even when individual users are unavailable.

.. seealso::
   :doc:`/applications/essentials/in_app_purchase`

.. _ai/credits/best-practices:

Optimize credit usage
=====================

Odoo continuously optimizes |AI| features to reduce the cost of each request. In addition, the
following best practices help minimize credit consumption:

- **Provide complete context upfront**: write detailed prompts, or use voice dictation, to give the
  agent all the necessary context in a single message. This avoids unnecessary back-and-forth
  exchanges, each of which consumes credits.
- **Use the image library**: for *Website* images, use the built-in Unsplash integration instead of
  generating new images with AI.
- **Prefer targeted AI features**: for simple updates, use AI fields or :guilabel:`Update with AI`
  rather than launching a fully autonomous agent.
- **Use advanced reasoning selectively**: reserve the :guilabel:`Think Longer` mode for complex
  queries that require deeper analysis.
- **Provide sources to agents**: attach relevant knowledge files to agents, so they can find answers
  directly in the documentation instead of searching the web for common tasks.
