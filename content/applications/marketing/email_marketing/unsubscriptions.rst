==================================
Manage unsubscriptions (blacklist)
==================================

In many countries, allowing recipients to unsubscribe from mailing lists is a legal requirement that
protects recipients from spam and data privacy violations. The **Email Marketing** app allows
recipients to unsubscribe from specific mailing lists. Additionally, they can also blacklist their
email addresses from **all** mailing lists.

Configuration
=============

By default, when unsubscribing from a mailing list, recipients receive the option to blacklist their
email addresses from all future mailings. This means they will not receive *any* future mailings
from the Odoo database.

To disable this feature, navigate to :menuselection:`Email Marketing app --> Configuration -->
Settings` and deselect the :guilabel:`Blacklist Option when Unsubscribing` feature. Finally, click
:guilabel:`Save`.

.. image:: unsubscriptions/blacklist-feature.png
   :alt: View of the blacklist feature in the Settings page of the Odoo Email Marketing app.

Unsubscribe and blacklist
=========================

By default, all mailing templates (excluding the *Start from Scratch* template) include an
*Unsubscribe* link in the footer. When a recipient clicks the link, a :guilabel:`Mailing
Subscriptions` page opens, where they can manage their subscriptions.

To unsubscribe, the recipient must deselect one or more mailing lists, then click :guilabel:`Apply
Changes`.

.. warning::
   The *Unsubscribe* link does **not** appear by default if the *Start From Scratch* template is
   used to create a mailing. The user must manually add the `/unsubscribe_from_list` link in the
   body of the email, or click the *Footers* block in the website builder and select a footer
   containing the link.

.. image:: unsubscriptions/mailing-subscriptions-page.png
   :alt: The Mailing Subscriptions page that appears when 'Unsubscribe' link in mailing is clicked.

Beneath that, Odoo asks the former subscriber to :guilabel:`Please let us know why you updated your
subscription`, and the user can proceed to choose the appropriate opt-out reason from a series of
options presented to them.

.. note::
   The opt-out answer options can be created and modified by navigating to :menuselection:`Email
   Marketing app --> Configuration --> Optout Reasons`.

Once they've chosen the appropriate opt-out reason from the options presented to them, they can
click the :guilabel:`Send` button. Odoo then logs their reasoning for unsubscribing in the *Email
Marketing* app for future analysis.

Blacklist
---------

For a recipient to remove (i.e. blacklist) themselves from **all** marketing emails during the
unsubscription process, on the :guilabel:`Mailing Subscriptions` page, they must click
:guilabel:`Exclude Me`.

Upon clicking :guilabel:`Exclude Me`, Odoo informs the recipient they have been successfully
blacklisted, with a message reading: :guilabel:`✔️ Email added to our blocklist`.

.. image:: unsubscriptions/mailing-subscriptions-blocklist-question.png
   :alt: The blocklist question on the Mailing Subscriptions page that recipients see.

Beneath that, Odoo asks the former subscriber to :guilabel:`Please let us know why you want to be
added to our blocklist`, and the user can proceed to choose the appropriate reason from a series of
options presented to them.

Once they've chosen the appropriate reason from the options presented to them, they can click the
:guilabel:`Send` button. Odoo then logs their reasoning for blacklisting themselves in the *Email
Marketing* app for future analysis.

Blacklisted email addresses
===========================

To view a complete list of all blacklisted email addresses, navigate to :menuselection:`Email
Marketing app --> Configuration --> Blacklisted Email Addresses`.

.. image:: unsubscriptions/blacklisted-email-addresses.png
   :alt: View of the blacklisted email addresses page in Odoo Email Marketing.

When a blacklisted record is selected from this list, Odoo reveals a separate page with the
recipient's contact information, along with the provided :guilabel:`Reason` why they chose to
blacklist themselves.

.. image:: unsubscriptions/blacklisted-contact-form.png
   :alt: View of a blacklisted contact detail form in Odoo Email Marketing.

In the *chatter* of the blacklisted record page, there's a time-stamped message, informing the user
when the recipient blacklisted themselves (via a :guilabel:`Mail Blacklist created` log note).

.. note::
   Blacklisted emails are excluded from all marketing mailings, however, these emails can still
   receive transactional emails, such as order confirmations, shipping notifications, etc.

Unblacklist contacts
====================

To *Unblacklist* contacts, click the :guilabel:`Unblacklist` button in the upper-left corner of a
blacklisted record's page to remove the contact from the blacklist, allowing them to receive
mailings once again.

When :guilabel:`Unblacklist` is clicked, an :guilabel:`Are you sure you want to unblacklist this
Email Address?` pop-up window appears.

In this pop-up window, the email address of the selected blacklisted record is shown, and there's a
:guilabel:`Reason` field, in which a reason can be entered, explaining why this particular contact
was removed from the blacklist.

.. image:: unsubscriptions/unblacklist-popup.png
   :alt: View of the unblacklist pop-up window in the Odoo Email Marketing application.

After filling in the fields, click :guilabel:`Confirm` to officially remove that particular contact
from the blacklist.

.. seealso::
   - :doc:`../email_marketing`
   - :doc:`mailing_lists`
