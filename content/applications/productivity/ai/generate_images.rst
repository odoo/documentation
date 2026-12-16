.. meta::
   :description: Generate images in Odoo from natural-language prompts with the Odoo Image
                 Generation Agent, in the AI app or directly from the media dialog.

=======================
Generate images with AI
=======================

.. |AI| replace:: :abbr:`AI (artificial intelligence)`
.. |IAP| replace:: :abbr:`IAP (In-app purchases)`

Odoo |AI| can generate images directly from natural language prompts. AI-generated images can be
used throughout the database for product visuals, website content, marketing campaigns, *Knowledge*
articles, and other business workflows.

Image generation is available wherever images are added through the :guilabel:`Select a media`
pop-up, allowing visuals to be created and refined directly within Odoo, including:

- :ref:`Conversations with Odoo AI <ai/generate-image-chat>`
- :ref:`Webpages <ai/generate-image-website>`
- :ref:`Mailings <ai/generate-image-mailings>` in **Email Marketing** and **Marketing Automation**
- :ref:`Product images on the eCommerce shop page <ai/generate-image-shop>`

.. important::
   Odoo |AI| uses |IAP| for |AI| requests, including image generation. For more information on using
   |IAP| credits, including how to purchase additional credits, visit the `Odoo AI IAP
   <https://iap.odoo.com/iap/in-app-services/867>`_.

.. seealso::
   - :doc:`AI agents <agents>`
   - :doc:`AI default prompts <default_prompts>`

.. _ai/generate-image-chat:

Generate an image in a conversation
===================================

To generate an image, open a conversation with Odoo |AI|, either by clicking the :guilabel:`AI` icon
at the top of the screen, or by pressing :kbd:`Ctrl` + :kbd:`k` and selecting the :guilabel:`AI`
option. Enter a :ref:`prompt <ai/effective-prompts>` describing the desired image, then press Enter.

When a request asks for an image, the agent uses its :guilabel:`Generate Image` :ref:`tool
<ai/tools>` to create it.

.. note::
   Other |AI| agents can also generate images, as long as the :guilabel:`Generate Image` tool is
   enabled in the *Skills* tab of the agent's form.

The prompt can describe the subject, environment, lighting, perspective, style, or intended usage
scenario. More detailed prompts generally produce more accurate and consistent results.

After processing is complete, the generated image appears directly in the conversation window. If
the generated image does not match the intended result, the prompt can be refined and the image
regenerated.

.. image:: generate_images/image-generation.png
   :alt: An example conversation with the agent.

.. important::

   If text, branding, or logos are required in the generated image, these elements must be
   **explicitly** included in the prompt. Otherwise, generated images exclude visible text by
   default, according to the image generation instructions.

.. _ai/generate-image-website:

Generate an image on a webpage
==============================

To generate an image to add directly to a webpage, navigate to the :menuselection:`Website` app and
click :guilabel:`Edit`. Click an image in an existing block, or add a new block that contains an
image and click its image.

In the editing panel, under the :guilabel:`Image` section, click :guilabel:`Replace` next to the
:guilabel:`Media` field to open the :guilabel:`Select a media` pop-up. On the pop-up, click the |AI|
icon.

.. image:: generate_images/select-media.png
   :alt: The Select a media pop-up window.

On the resulting conversation window, either click one of the :doc:`default prompts
<default_prompts>`, or enter a custom :ref:`prompt <ai/effective-prompts>`.

.. tip::
   To insert a new image instead of replacing an existing one, type `/image` in the webpage to open
   the :guilabel:`Select a media` pop-up. See :ref:`website/elements/images` for more information.

.. _ai/generate-image-mailings:

Generate an image in a mailing
==============================

Images can also be generated while designing a mailing in the **Email Marketing** app, or an email
sent by a :ref:`Send Email <marketing_automation/activities/communicate>` activity in the
**Marketing Automation** app.

In the :ref:`Mail Body <email_marketing/mail_body>` tab of the mailing, click an existing image,
then, under the :guilabel:`Image` section of the sidebar, click :guilabel:`Replace` next to the
:guilabel:`Media` field. To add a new image, type `/image` in the email body instead. On the
:guilabel:`Select a media` pop-up, click the |AI| icon, then enter a :ref:`prompt
<ai/effective-prompts>`.

.. _ai/generate-image-shop:

Generate a product image from the shop page
===========================================

Product images can be generated directly from the eCommerce shop page. Navigate to the shop page of
the website, and click :guilabel:`Edit`. Click a product's image in the :ref:`product listing
<ecommerce/catalog/product-listing>`, then, under the :guilabel:`Image` section, click
:guilabel:`Replace` next to the :guilabel:`Media` field. On the :guilabel:`Select a media` pop-up,
click the |AI| icon, then enter a :ref:`prompt <ai/effective-prompts>`.

.. _ai/effective-prompts:

Write effective prompts
=======================

Prompts describe the subject and context of the generated image. More detailed prompts generally
produce more accurate and consistent results.

Effective prompts often include:

- The subject of the image.
- The environment or setting.
- The perspective or composition.
- The intended visual style.

For example, instead of using a short prompt such as, `Office Chair` a more descriptive prompt may
produce stronger results:

`Modern ergonomic office chair in a collaborative workspace with natural daylight and a side-angle
product photography composition`

When generating variations from an existing image, prompts work best when describing how the subject
should be presented or used, rather than redefining the subject itself.

How AI image generation works
=============================

AI image generation in Odoo is powered by the :guilabel:`Generate Image` tool, which is available to
|AI| agents, including *Odoo AI*. When a user asks for an image, the agent loads this tool and its
instructions, which interpret the prompt, generate the image, and apply the rules that guide image
quality, consistency, and behavior.

By default, generated images do not contain visible text, labels, logos, signage, or watermarks
unless these are explicitly requested in the prompt. This helps reduce unintended visual artifacts
and improves overall image consistency.

The image generation instructions also guide how the |AI| should preserve the identity of a subject,
how new environments should be generated, and how each image variation should remain visually
distinct from previous generations.

Together, these instructions ensure that generated images remain both visually coherent and
contextually relevant while still allowing for creative variation.
