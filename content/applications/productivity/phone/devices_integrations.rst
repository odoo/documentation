========================
Devices and integrations
========================

The **Phone** widget works on computers and mobile devices. Other devices, such as softphones and
desk phones, can also make and receive calls if they use a :abbr:`SIP (Session Initiation Protocol)`
client that meets the Odoo Phone Service requirements. Odoo recommends :ref:`Linphone
<phone/devices_integrations/linphone>` for this purpose.

Use Odoo Phone on a computer
============================

To open the **Phone** widget from any browser on a computer, click the :icon:`oi-voip`
:guilabel:`(Phone)` icon at the top of the screen. The first time you make a call, allow the browser
to use the microphone.

.. seealso::
   :doc:`phone_widget`

Use Odoo Phone on a mobile device
=================================

The **Phone** widget is also available on mobile devices, from a mobile browser or from the
:doc:`Odoo progressive web app (PWA) <../../../administration/mobile>`.

In your preferences, the :guilabel:`Default phone app` field of the *Phone* tab sets which app opens
when you tap a phone number in Odoo:

- :guilabel:`Always Ask`: Odoo asks which app to use for each call.
- :guilabel:`Odoo Phone`: The call is made from the **Phone** widget.
- :guilabel:`Phone's Default App`: The call is made from the device's own phone app.

.. important::
   The **Phone** widget does not reliably ring on a mobile device. When the PWA is installed,
   incoming calls trigger a push notification, but the call can still be missed. To stay reachable
   on a mobile device, use :ref:`Linphone <phone/devices_integrations/linphone>`.

.. _phone/devices_integrations/linphone:

Linphone
========

`Linphone <https://www.linphone.org>`_ is an open-source softphone for computers and mobile devices.
It stays connected in the background, so it rings on incoming calls even when Odoo is closed.
Linphone is tested and recommended by Odoo.

Connect Linphone to Odoo Phone Service
--------------------------------------

If your provider is Odoo Phone Service, Odoo configures Linphone for you:

#. Install Linphone on your device.
#. In Odoo, click your avatar at the top of the screen, and select :guilabel:`My Preferences`.
#. Go to the *Phone* tab.
#. In the *Credentials* section, go to the :guilabel:`Provisioning` field, and click :guilabel:`Show
   QR code`.
#. Connect Linphone:

   - On a mobile device: scan the QR code from Linphone. If Odoo is open on the same mobile device,
     tap the QR code instead.
   - On a computer: copy the :guilabel:`Provisioning Link`, and paste it in the remote provisioning
     setting of Linphone.

Linphone downloads its configuration from Odoo, and is then ready to make and receive calls.

.. important::
   Linphone on a mobile device holds a single account. Connecting it to Odoo Phone Service replaces
   the account already configured in Linphone on that device.

Connect Linphone to a third-party provider
------------------------------------------

If your provider is not Odoo Phone Service, add a SIP account in Linphone with the username,
password, and domain given by your provider. For details, see the provider's documentation.

.. _phone/devices_integrations/other-sip-devices:

Other SIP devices
=================

Other softphones and desk phones can connect to Odoo Phone Service if they support every setting in
the :ref:`generic configuration <phone/devices_integrations/generic-configuration>`. Many desk
phones do not support the required media encryption.

.. note::
   Odoo does not guarantee the compatibility of devices other than Linphone.

To connect a device, enter the generic configuration, then the :ref:`credentials of the user
<phone/devices_integrations/user-credentials>` who uses it.

.. _phone/devices_integrations/generic-configuration:

Generic configuration
---------------------

The following settings are the same for every user of Odoo Phone Service. Setting names vary from
one device to another.

.. list-table::
   :header-rows: 1
   :widths: auto

   * - Setting
     - Value
   * - Domain, registrar
     - `sip.odoo.com`
   * - Outbound proxy
     - `sip:sip.odoo.com;transport=tls`
   * - Transport
     - TLS
   * - Media encryption
     - DTLS-SRTP, mandatory
   * - NAT traversal
     - ICE, with the STUN server `stun.l.google.com:19302`
   * - :abbr:`AVPF (Audio-Visual Profile with Feedback)`
     - Enabled
   * - RTCP multiplexing (rtcp-mux)
     - Enabled
   * - :abbr:`DTMF (Dual-Tone Multi-Frequency)`
     - RFC 2833, with SIP INFO disabled
   * - Registration expiration
     - 3600 seconds
   * - Audio codecs
     - G.711 (PCMA and PCMU), G.722, Opus

.. _phone/devices_integrations/user-credentials:

User credentials
----------------

Each user of Odoo Phone Service has their own SIP username and password. Only administrators can
export them:

#. Go to :menuselection:`Settings app --> Users & Companies --> Users`.
#. Select the users whose credentials you need.
#. Click :icon:`settings` :guilabel:`Actions`, and select :icon:`download` :guilabel:`Export`.
#. In the *Export Data* pop-up window, disable the :guilabel:`Updatable fields only` toggle.
#. Add the following fields from :guilabel:`Settings`:

   - :guilabel:`VoIP username`
   - :guilabel:`VoIP secret`

#. Click :guilabel:`Export`.

.. warning::
   The exported file contains the SIP passwords in clear text. Anyone with the file can make calls
   charged to your company. Delete the file once the devices are configured.

On the device, enter the :guilabel:`VoIP username` as the username and authentication ID, and the
:guilabel:`VoIP secret` as the password.

.. seealso::
   :ref:`essentials/export_import_data/export-data`

Troubleshooting
---------------

Calls connect, but there is no audio
   Check that ICE is enabled with the STUN server, and that media encryption is set to DTLS-SRTP.
   SRTP with SDES is not supported.

Calls fail with a `488 Not Acceptable Here` error
   The device and Odoo Phone Service do not agree on encryption or codecs. Check that DTLS-SRTP and
   AVPF are enabled, and that at least one of the listed audio codecs is enabled.

Keypad tones do not work in voice menus
   Set DTMF to RFC 2833, and disable SIP INFO.
