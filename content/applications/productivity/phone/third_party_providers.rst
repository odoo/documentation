.. meta::
   :description: Connect a third-party VoIP provider, such as Axivox, DIDWW, or OnSIP, to the Odoo
                 Phone app. This page covers the requirements, the provider and user settings in
                 Odoo, the provider-specific settings, and the errors that appear when the
                 connection fails.

.. |VOIP| replace:: :abbr:`VoIP (Voice over Internet Protocol)`
.. |SIP| replace:: :abbr:`SIP (Session Initiation Protocol)`

==============================
Connect a third-party provider
==============================

Odoo Phone Service is the main |VOIP| provider for the **Phone** app. If your company already has an
account with another provider, you can connect that account to Odoo instead.

:doc:`Call flows <configuration/call_flows>`, extensions, and the call forwarding settings in Odoo
only work with Odoo Phone Service. With a third-party provider, set up call routing, queues, and
voicemail boxes in the provider's portal.

.. _phone/third_party_providers/requirements:

Requirements
============

Before you connect a provider, check that it meets the following requirements:

- It gives access to a |SIP| server through a WebSocket connection.
- It supports the WebRTC protocol.
- It covers the countries of your company and of the people you call.
- It can take over your existing phone numbers, if you want to keep them.

.. note::
   Odoo cannot guarantee compatibility with every provider that meets these requirements.

You also need the |SIP| username and password of each person who makes calls. The provider's portal
lists them.

.. _phone/third_party_providers/configure-provider:

Configure the provider
======================

#. Open the **Settings** app, scroll to the *Integrations* section, and click :icon:`east`
   :guilabel:`Manage Providers` under the :guilabel:`Phone` checkbox.
#. Click the provider in the list. If it is not listed, click :guilabel:`New`, and enter a name.
#. Fill in the following fields:

   - :guilabel:`WebSocket`: The URL of the provider's WebSocket server.
   - :guilabel:`PBX Server IP`: The domain or IP address of the provider's |SIP| server.
   - :guilabel:`VoIP Environment`: Select :guilabel:`Production`.

#. Save the changes.

.. important::
   Third-party providers are set to :guilabel:`Demo` by default. In this mode, calls are simulated
   and no device rings.

The following providers are already in the list. Replace `YOURACCOUNT` with the name of your account
at the provider.

.. list-table::
   :header-rows: 1
   :widths: auto

   * - Provider
     - WebSocket
     - PBX Server IP
   * - Axivox
     - `wss://pabx.axivox.com:3443`
     - `YOURACCOUNT.axivox.com`
   * - Telnyx
     - `wss://sip.telnyx.com:7443`
     - `sip.telnyx.com`
   * - DIDWW
     - `wss://sip.phone.systems`
     - `sip.phone.systems`
   * - OnSIP
     - `wss://edge.sip.onsip.com`
     - `YOURACCOUNT.onsip.com`
   * - Phonestar
     - `wss://YOURACCOUNT.sip.phonestar.ch:5065`
     - `YOURACCOUNT.sip.phonestar.ch`

Some of these providers need :ref:`extra settings
<phone/third_party_providers/provider-specific-settings>` in their own portal.

.. _phone/third_party_providers/user-credentials:

Add the credentials of each user
================================

Repeat these steps for every person who makes calls with the provider:

#. Go to :menuselection:`Settings app --> Users & Companies --> Users`, and select the user.
#. Open the *Phone* tab.
#. In the *Credentials* section, fill in the following fields:

   - :guilabel:`Provider`: The third-party provider.
   - :guilabel:`Username`: The user's |SIP| username at the provider.
   - :guilabel:`Secret`: The user's |SIP| password at the provider.

#. Save the changes.

To test the connection, ask the user to refresh Odoo and make a call from the :doc:`Phone widget
<phone_widget>`.

.. _phone/third_party_providers/provider-specific-settings:

Provider-specific settings
==========================

Axivox
------

To find the domain, |SIP| username, and |SIP| password, log in to the `Axivox portal
<https://manage.axivox.com/>`_, go to :menuselection:`Users --> Edit`, and open the *SIP
Identifiers* tab.

Type the password in the :guilabel:`Secret` field in Odoo. A pasted password can cause a `401`
error.

DIDWW
-----

DIDWW connects to Odoo through its *phone.systems* PBX, which is a paid option. In DIDWW:

#. Contact DIDWW to allow SRTP media encryption and TLS transport for your account. Both are
   disabled by default.
#. Open :guilabel:`Cloud Phone System`, and click :guilabel:`Launch admin UI`.
#. Under :guilabel:`Contact Methods`, add a *SIP Device Route* with these settings:

   - :guilabel:`Allowed Codecs`: `OPUS`, `PCMU`, `PCMA`, `telephone-event`, `g722`, `g729`.
   - :guilabel:`Allowed media types`: `SRTP-DTLS`.
   - :guilabel:`Default media type`: `SRTP-DTLS`.
   - :guilabel:`Transport protocol`: `UDP`, `TCP`, `WSS`, `TLS`.

#. In the *Inbound Calls* section of the route, check that your phone number is selected. If no
   number is available, go to :guilabel:`My Numbers` in the DIDWW dashboard, and set the
   :guilabel:`Inbound voice trunk` of the number to :guilabel:`phone.systems`.

To find the username and password of a user, go to :menuselection:`Contact Methods --> SIP Accounts`
in the admin UI, and edit the account.

OnSIP
-----

OnSIP is available in the United States only. To find the credentials of a user, log in to OnSIP as
an administrator, select the user, and open the *Phone Settings* tab.

The :guilabel:`Username` and :guilabel:`Auth Username` in OnSIP must be identical, because Odoo has
a single field for both. If they are different, change the primary SIP address in the user's
information in OnSIP.

.. _phone/third_party_providers/troubleshooting:

Troubleshooting
===============

- *Calls seem to work, but no device rings*: The provider is in demo mode. Set its :guilabel:`VoIP
  Environment` to :guilabel:`Production`.
- *PBX or WebSocket address is missing*: Fill in the :guilabel:`WebSocket` and :guilabel:`PBX Server
  IP` fields of the :ref:`provider <phone/third_party_providers/configure-provider>`.
- *Your login details to use the phone are not set in your user preferences*: Add the
  :ref:`credentials of the user <phone/third_party_providers/user-credentials>`.
- *The user agent could not be started*: Check the :guilabel:`WebSocket` URL of the provider.
- *Registration rejected: 401*: Check the :guilabel:`PBX Server IP` of the provider, then type the
  user's :guilabel:`Username` and :guilabel:`Secret` again.
- *Received: 488*: The provider and Odoo do not agree on codecs or encryption. Check these settings
  in the provider's portal.

For problems with the provider's portal, phone numbers, or billing, contact the provider's support
team.

.. seealso::
   :ref:`Phone widget troubleshooting <phone/phone_widget/troubleshooting>`
