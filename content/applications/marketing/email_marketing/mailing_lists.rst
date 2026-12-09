=============
Mailing lists
=============

In the **Email Marketing** app, mailing lists are used for both pre- and post-sales communications.
They provide sales teams with qualified lead lists, focus group participants, or current customers
that fulfill specific criteria.

Each mailing list contains *mailing contacts*. While mailing contacts are separate from contact
records in the **Contacts** app, they can still be linked to a **Contacts** record.

Mailing lists can be used in the following ways:

- Generate and export a mailing list as a downloadable file.
- Upload a mailing list via copy and paste or via file upload.
- Import a mailing list into the **Knowledge**, **Dashboard**, or **Spreadsheets** apps.

.. note::
   To target recipients with rules instead of a fixed list of contacts, use *dynamic lists*
   (:menuselection:`Email Marketing app --> Recipients --> Dynamic Lists`). Dynamic lists update
   themselves to include every record that matches their conditions.

.. _email_marketing/mailing_lists/create:

Create a mailing list
=====================

To create a mailing list, follow these steps:

#. Go to :menuselection:`Email Marketing app --> Recipients --> Mailing Lists`, and click
   :guilabel:`New`.
#. In the *Create a Mailing List* pop-up window, enter a name for the mailing list in the
   :guilabel:`List Name` field.
#. (optional) To let recipients manage their subscription to this list from the subscription
   management page, enable the :guilabel:`Show In Preferences` option.
#. (optional) Select a :guilabel:`Color` to tag the mailing list.
#. Click :guilabel:`Create Mailing List` to save the new mailing list, or :guilabel:`Discard` to
   cancel.

Odoo creates the mailing list and opens its *Mailing Contacts* page, where contacts can be
:ref:`added to the list <email_marketing/mailing_lists/contacts>`.

.. note::
   The :guilabel:`Show In Preferences` toggle controls where the mailing list is offered to
   recipients:

   - On the subscription management page, where recipients update their preferences.
   - In the :guilabel:`Newsletter Aside` website block, which shows a checkbox for each of these
     lists.
   - On the website, for visitors who are not logged in to the database. They can **only** subscribe
     to mailing lists that have this toggle enabled. See
     :ref:`email_marketing/mailing_lists/website`.

.. image:: mailing_lists/create-mailing-list-popup.png
   :alt: The Create a Mailing List pop-up window in the Email Marketing app.

.. _email_marketing/mailing_lists/manage-lists:

Manage mailing lists
====================

To open the form of a mailing list, go to :menuselection:`Email Marketing app --> Recipients -->
Mailing Lists`, click the :icon:`more_vert` :guilabel:`(Dropdown menu)` icon on the card of the
mailing list, and select :guilabel:`Edit`. The form shows the :guilabel:`Mailing List` name, the
:guilabel:`Show In Preferences` toggle, and the :guilabel:`Color`.

To add contacts to the list from its form, click :guilabel:`Import Contacts`.

Mailing list metrics
--------------------

A series of smart buttons at the top of the mailing list displays various engagement metrics for the
mailing list, including the following:

- :icon:`person` :guilabel:`Recipients`: The number of contacts subscribed to the mailing list.
- :icon:`mail` :guilabel:`Mailings`: The number of mailings sent to this mailing list.
- :icon:`swap_horiz` :guilabel:`% Bounce`: The percentage of mailings related to this mailing list
  that bounced back.
- :icon:`notifications_off` :guilabel:`% Opt-out`: The percentage of recipients that opted out of
  mailings from this mailing list.
- :icon:`block` :guilabel:`% Blacklist`: The percentage of recipients that blacklisted themselves
  from all mailings.

Send a mailing to a mailing list
--------------------------------

To send a mailing to a mailing list, follow these steps:

#. Go to :menuselection:`Email Marketing app --> Recipients --> Mailing Lists`.
#. On the card of the mailing list, click the :icon:`more_vert` :guilabel:`(Dropdown menu)` icon.

   .. image:: mailing_lists/mailing-list-card-menu.png
      :alt: The drop-down menu of a mailing list card, with the New Mailing and New SMS options.

#. Select one of the following options:

   - :guilabel:`New Mailing`: Opens a new email mailing. Follow the steps in the :doc:`Email
     Marketing <../email_marketing>` documentation.
   - :guilabel:`New SMS`: Opens a new SMS mailing. Follow the steps in the :doc:`Create SMS messages
     <../sms_marketing/create_sms>` documentation.

.. note::
   The :guilabel:`New SMS` option **only** appears if the **SMS Marketing** app is installed.

Merge mailing lists
-------------------

Multiple mailing lists can be merged into the one with the most recipients (or the most mailings). A
merge performs the following actions:

- Duplicate contacts are merged into one contact.
- Mailings sent to the other lists are linked to the remaining list.
- The opt-out status of a contact on the remaining list is kept. If the contact was not on the
  remaining list and opted out of any of the other lists, they stay opted out.
- The other lists are emptied and archived.

To combine several mailing lists into one, follow these steps:

#. Go to :menuselection:`Email Marketing app --> Recipients --> Mailing Lists`, and switch to the
   :icon:`reorder` :guilabel:`(List)` view.
#. Select the checkboxes of the mailing lists to merge.
#. Click :guilabel:`Merge`.

.. warning::
   Merging mailing lists **cannot** be undone. Review the selected lists before clicking
   :guilabel:`Merge`.

.. _email_marketing/mailing_lists/contacts:

Add contacts to a mailing list
==============================

Contacts can be :ref:`imported into a mailing list <email_marketing/mailing_lists/import>`,
:ref:`added from existing mailing contacts <email_marketing/mailing_lists/existing-contacts>`, or
:ref:`added from the Contacts app <email_marketing/mailing_lists/contacts-app>`. Website visitors
can also subscribe themselves through a :ref:`newsletter block
<email_marketing/mailing_lists/website>`.

.. _email_marketing/mailing_lists/import:

Import contacts
---------------

To import contacts into a mailing list, click :guilabel:`Import Contacts` on the card or the form of
a mailing list. Then, on the *Import Mailing Contacts* pop-up window, follow these steps:

#. In the :guilabel:`Import contacts in` field, check that the right mailing list is selected, or
   select one or more mailing lists.
#. In the :guilabel:`Contact List` field, write or paste the email addresses to import, one per
   line.
#. Click :guilabel:`Import`.

.. image:: mailing_lists/import-mailing-contacts-popup.png
   :alt: The Import Mailing Contacts pop-up window with email addresses in the Contact List field.

Alternatively, to create a single contact manually, click the card of the mailing list to open its
*Mailing Contacts* page, and click :guilabel:`New` to configure a new contact.

.. tip::
   To import more details such as a country or company name, click :guilabel:`Upload a file` at the
   bottom of the pop-up window, or :guilabel:`Upload` on the *Mailing Contacts* page, and import a
   spreadsheet file instead.

.. _email_marketing/mailing_lists/existing-contacts:

Add existing mailing contacts
-----------------------------

To add existing mailing contacts to one or more mailing lists at once, follow these steps:

#. Go to :menuselection:`Email Marketing app --> Recipients --> Mailing Contacts`.
#. Select the checkboxes of the contacts.
#. Click :guilabel:`Add to List`.
#. On the *Add Mailing Contacts to a Mailing List* pop-up window, in the :guilabel:`Mailing Lists`
   field, select one or more mailing lists.
#. Click :guilabel:`Add to Lists`.

Alternatively, to add a single contact to a mailing list from its form, follow these steps:

#. Open the contact from the *Mailing Contacts* page.
#. In the *Subscriptions* tab, click :guilabel:`Add a line`.
#. In the :guilabel:`Mailing List` column, select the mailing list.
#. Click the :icon:`fa-cloud-upload` :guilabel:`(Save manually)` icon.

.. _email_marketing/mailing_lists/contacts-app:

Add contacts from the Contacts app
----------------------------------

Contacts from the **Contacts** app can be added to mailing lists without importing them. To do so,
follow these steps:

#. Go to the **Contacts** app, and open a contact, or select the checkboxes of several contacts in
   the list view.
#. Click the :icon:`more_vert` :guilabel:`(Actions)` icon, and select :guilabel:`Add to Mailing
   List`.
#. On the *Add to Mailing List* pop-up window, in the :guilabel:`Mailing Lists` field, select one or
   more mailing lists.
#. Click :guilabel:`Add to Lists`.

.. image:: mailing_lists/add-to-mailing-list-popup.png
   :alt: The Add to Mailing List pop-up window opened from the Contacts app.

Odoo finds the existing mailing contact with the same email address, or creates one, and links it to
the contact. A notification then shows how many contacts were added, already subscribed, opted out,
or ignored because they have no email address.

Once a contact is linked to a mailing contact, a :guilabel:`Mailing Contact` smart button appears on
the contact form to open the linked mailing contact.

.. note::
   Up to 500 contacts can be added to mailing lists at once.

.. _email_marketing/mailing_lists/manage-contacts:

Manage mailing contacts
=======================

To configure a mailing contact, go to :menuselection:`Email Marketing app --> Recipients --> Mailing
Contacts`, and select a contact, or click :guilabel:`New` to create one.

At the top of the form, the following smart buttons show the contact's engagement with past
mailings: :guilabel:`Mailings`, :guilabel:`Received`, :guilabel:`Opened`, :guilabel:`Clicked`, and
:guilabel:`Replied`.

The form also includes the following fields:

- :guilabel:`Contact Name`: The name of the mailing contact.
- :guilabel:`Contact`: The contact record from the **Contacts** app that is linked to this mailing
  contact.
- :guilabel:`Email`: The email address of the mailing contact.
- :guilabel:`Phone`: The phone number of the mailing contact, used for SMS mailings. This field
  **only** appears if the **SMS Marketing** app is installed.
- :guilabel:`Tags`: Tags used to organize mailing contacts.
- :guilabel:`Company Name`: The company of the mailing contact.
- :guilabel:`Country`: The country of the mailing contact.

Manage subscriptions
--------------------

The *Subscriptions* tab of the mailing contact form lists the mailing lists the contact belongs to.
The :guilabel:`Subscription Date` column shows when the contact was added to each mailing list. The
:guilabel:`Unsubscription Date` column shows when the contact opted out of a mailing list, if
applicable.

To remove a contact from a mailing list without deleting the subscription, follow these steps:

#. In the *Subscriptions* tab, click the :icon:`tune` :guilabel:`(Optional columns)` icon, and
   select :guilabel:`Opt Out` and :guilabel:`Reason`.
#. On the line of the mailing list, select the :guilabel:`Opt Out` checkbox.
#. (optional) Select a :guilabel:`Reason` why the contact opted out.
#. Click the :icon:`fa-cloud-upload` :guilabel:`(Save manually)` icon.

.. image:: mailing_lists/subscriptions-tab.png
   :alt: The Subscriptions tab of a mailing contact, with the Opt Out and Reason columns shown.

Alternatively, to delete the subscription completely, click the :icon:`delete` :guilabel:`(Delete
row)` icon on its line.

.. seealso::
   :doc:`unsubscriptions`

.. _email_marketing/mailing_lists/website:

Let visitors subscribe from the website
=======================================

Mailing lists can be linked to the website built with the **Website** app, letting visitors
subscribe through a newsletter block.

Add a newsletter block
----------------------

To add a newsletter block to a website page, open the website editor, and :ref:`add a building
block <website/building_blocks/add>` from the :guilabel:`Contact & Forms` category. In the *Insert a
block* pop-up window, search for `Newsletter` to show only the newsletter blocks.

.. image:: mailing_lists/newsletter-block-search.png
   :alt: The Insert a block pop-up window filtered on Newsletter blocks.

Each newsletter block is tagged with one of the following labels:

- :guilabel:`Newsletter`: Sections of varying layouts allowing visitors to subscribe to the mailing
  list, including the following:

  - A section with a subscription form allowing visitors to subscribe to one or more mailing lists
    with the :guilabel:`Show In Preferences` toggle enabled.
  - A section to collect sign-ups for a waiting list.
  - A section letting visitors subscribe with their phone number. This block **only** appears if the
    **SMS Marketing** app is installed.

- :guilabel:`Newsletter Popup`: Pop-up windows appearing in the section where the block is placed,
  letting visitors subscribe by entering their email address.

Configure the newsletter block
------------------------------

To :ref:`edit a newsletter block <website/building_blocks/edit>`, select it on the page, and click
the *Style* tab. The following options are specific to newsletter blocks:

- :guilabel:`Template`: The type of subscription form. Select :guilabel:`Email Subscription` for an
  email field, :guilabel:`SMS Subscription` for a phone number field, or :guilabel:`Form
  Subscription` for a form with :guilabel:`Name`, :guilabel:`Email`, :guilabel:`Subscribe to`, and
  :guilabel:`I agree to receive updates` fields. The :guilabel:`SMS Subscription` option **only**
  appears if the **SMS Marketing** app is installed.

  .. note::
     The :guilabel:`Template` field is only available on the block with the *Subscribe to our
     newsletter* heading and the email field listed side-by-side. When this block is selected, its
     options appear under :guilabel:`Newsletter Block` in the *Style* tab.

- :guilabel:`Newsletter`: The mailing list that visitors subscribe to.
- :guilabel:`Display Thanks Message`: When enabled, shows the message that appears after a visitor
  subscribes.

.. image:: mailing_lists/newsletter-block-options.png
   :alt: The Newsletter Block options in the Style tab of the website editor.

After configuration, visitors can then subscribe to the mailing list via the website. They are also
added as a contact for that mailing list in the **Email Marketing** app.

.. note::
   If the mailing list linked to a block is archived or deleted, a warning appears on the block in
   the website builder: *This block is not linked to an active Newsletter. Pick one or remove this
   block.* Remove the block or select another mailing list in the :guilabel:`Newsletter` option.

.. important::
   Visitors who are not logged in can only subscribe to mailing lists with the :ref:`Show In
   Preferences <email_marketing/mailing_lists/create>` toggle enabled. Otherwise, they see an
   *Invalid mailing list* error.

Subscribe visitors with a form
------------------------------

To collect more information or let visitors choose between several mailing lists, use a :doc:`form
block <../../websites/website/web_design/building_blocks/forms>` with the :guilabel:`Subscribe to
Newsletter` :ref:`action <building_blocks/forms/action>`. To do so, follow these steps:

#. Open the website editor, and :ref:`add a building block <website/building_blocks/add>` from the
   :guilabel:`Contact & Forms` category. In the *Insert a block* pop-up window, select a block
   tagged :guilabel:`Form`.
#. Select a field of the form, and click the *Style* tab.
#. In the *Form* section, select :guilabel:`Subscribe to Newsletter` in the :guilabel:`Action`
   field.

.. note::
   The :guilabel:`Action` field does not appear on the forms included in newsletter blocks. These
   forms already subscribe visitors to a mailing list.

When this action is selected, the form fields are replaced with the following fields:

- :guilabel:`Your Name`: The name of the visitor.
- :guilabel:`Your Email`: The email address of the visitor.
- :guilabel:`Subscribe to`: A checkbox for each mailing list with the :guilabel:`Show In
  Preferences` toggle enabled. Visitors **must** select at least one mailing list.

When a visitor submits the form, Odoo creates a mailing contact, and subscribes it to the selected
mailing lists.

.. seealso::
   - :doc:`../email_marketing`
   - :doc:`../marketing_automation`
   - :doc:`../../websites/website/web_design/building_blocks`
