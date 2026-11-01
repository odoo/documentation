============================
Social security declarations
============================

.. |ONSS| replace:: :abbr:`ONSS (National Social Security Office)`
.. |NISS| replace:: :abbr:`NISS (social security identification number)`
.. |DmfA| replace:: :abbr:`DmfA (multifunctional declaration)`
.. |DRS| replace:: :abbr:`DRS (social risk declaration)`

Belgian employers must report their employees and the salaries they pay to the National Social
Security Office (:abbr:`ONSS (Office national de sécurité sociale)` in French, :abbr:`RSZ
(Rijksdienst voor Sociale Zekerheid)` in Dutch, and NSSO in English). Odoo prepares these
declarations from the employee records and the payslips:

- :doc:`Dimona <social_security/dimona>`: The immediate declaration of the start and end of each
  employment.
- :doc:`DmfA <social_security/dmfa>`: The multifunctional declaration of the salaries, working time,
  and social contributions, sent every quarter.
- :doc:`DRS <social_security/drs>`: The social risk declarations, sent when an event (end of
  contract, temporary unemployment, illness, maternity, etc.) opens a right to benefits.
- :doc:`Flexi@Work <social_security/flexi_at_work>`: The declaration of the wages paid to flexi-job
  workers.

All these declarations are available under :menuselection:`Payroll app --> Reporting --> Belgium`.

.. toctree::
   :titlesonly:
   :hidden:

   social_security/dimona
   social_security/dmfa
   social_security/drs
   social_security/flexi_at_work

.. _payroll/l10n_be/onss-configuration:

Configuration
=============

The declarations use the administrative data of the employer, defined in the :ref:`company data
<payroll/l10n_be/configuration/company>` (|ONSS| registration number, employer category, company
number, etc.), and the data of each employee (|NISS|, joint committee, worker code, work location,
etc.).

To send the declarations directly from Odoo, the employer needs a technical user and a certificate
from the |ONSS|. Navigate to :menuselection:`Payroll app --> Configuration --> Settings`, and fill
in the :guilabel:`ONSS Certificate` setting in the *Belgian Localization* section:

- :guilabel:`ONSS Technical User Name`: The technical user registered on the |ONSS| portal, used to
  upload the files of the batch declarations.
- :guilabel:`ONSS Technical User Private Key`: The private key of this technical user.
- :guilabel:`ONSS Client ID`: The number of the sender, given by the |ONSS| when the service is
  registered for the technical user. It is also part of the name of the declaration files.
- :guilabel:`ONSS Certificate`: The certificate used to authenticate on the |ONSS| web services and
  to sign the declaration files.
- :guilabel:`NSSO Immatriculation Date`: The date the company was registered with the |ONSS|.
- :guilabel:`Dimona Environment`: The |ONSS| environment used for the Dimona declarations:

  - :guilabel:`Production`: The real declarations.
  - :guilabel:`Test`: The test environment of the |ONSS|.
  - :guilabel:`Sandbox`: Nothing is sent. Odoo simulates the answers of the |ONSS|, to train the
    users. In this mode, the :guilabel:`Fetch Declarations (Sandbox)` button is displayed under the
    setting.

.. image:: social_security/onss-certificate-settings.png
   :alt: The ONSS Certificate setting of the Belgian localization.

.. note::
   These settings are optional. Without them, Odoo still prepares all the declarations, and you file
   them on the `social security portal <https://www.socialsecurity.be>`_: Odoo guides you through
   the manual Dimona, generates a PDF with the |DmfA| data to encode, and lets you mark the |DRS|
   declarations as done.

   The technical prerequisites are described in the :ref:`next section
   <payroll/l10n_be/dimona_technical>`.

.. _payroll/l10n_be/dimona_technical:

Technical prerequisites (outside Odoo)
--------------------------------------

The IT department or the IT partner of the company usually handles the following prerequisites, as
they are not part of the Odoo configuration:

- A Belgian government compliant digital certificate, delivered by `GlobalSign
  <https://shop.globalsign.com/en/belgian-government-services>`_.
- The certificate files generated from this certificate (`.pfx` file), to create the technical user
  (`.cer` file) and to authenticate on the ONSS services (`.pem` and `.key` files). On a UNIX
  system, use the following commands:

  - PFX → CRT: ``openssl pkcs12 -in my_cert.pfx -out my_cert.crt -nokeys -clcerts``
  - CRT → CER: ``openssl x509 -inform pem -in my_cert.crt -outform der -out my_cert.cer``
  - PFX → PEM: ``openssl pkcs12 -in my_cert.pfx -out my_cert.pem -nodes``
  - PFX → KEY: ``openssl pkcs12 -in my_cert.pfx -out my_cert.key -nocerts``

- An account on the social security services, with a technical user and an activated SFTP channel,
  created in the *Access management* online service. The whole procedure is described in the `ONSS
  documentation of the batch declarations
  <https://www.socialsecurity.be/site_fr/general/helpcentre/batch/sftp/previewstep.htm>`_ and in the
  `REST services documentation <https://www.rest-documentation.socialsecurity.be/>`_.
- At the end of the procedure, the ONSS gives an expeditor number. Enter it in the :guilabel:`ONSS
  Client ID` setting, with the name and the private key of the technical user, and the certificate
  (see above).

.. _payroll/l10n_be/onss-batch:

Batch declarations
==================

The |DmfA| (*batch* method), the |DRS|, and the Flexi@Work declarations are XML files uploaded to
the |ONSS|. They follow the same flow in Odoo.

Each declaration has an :guilabel:`Environment`:

- :guilabel:`Production`: The real declaration.
- :guilabel:`Circuit Test`: A test of the transmission circuit, with signed files.
- :guilabel:`Declaration Test`: A test of the content of the declaration. The file is not signed, so
  the |ONSS| certificate is not required.

Generate the file
-----------------

To generate the declaration file:

#. Check the *Validation Errors* tab of the declaration. It lists the missing or inconsistent data
   (invalid |NISS|, employee without Dimona, missing code, etc.), each with a link to the records to
   fix. As long as a blocking error (in red) remains, the generation button is disabled.
#. Click :guilabel:`Generate XML Report`. Odoo creates the files expected by the |ONSS|:

   - The declaration file, whose name starts with `FI` (for example,
     `FI.DMFA.123456.20261101.00001.R.1.1`).
   - The signature file, whose name starts with `FS`, signed with the |ONSS| certificate (not
     created in the :guilabel:`Declaration Test` environment).
   - The *go* file, whose name starts with `GO`, which tells the |ONSS| that the upload is complete.

Odoo then validates the declaration file against the XML schema published by the |ONSS|. If the file
does not match the schema, the declaration moves to the :guilabel:`Error` state, and the error is
displayed on the declaration. After fixing the data, click :guilabel:`Re-Generate XML Report`.

.. tip::
   To upload the file manually on the |ONSS| portal, download it from the declaration, or click the
   :icon:`download` :guilabel:`(Download)` icon on its line in the list view.

Send the file and follow up
---------------------------

To upload the files to the |ONSS| through :abbr:`SFTP (SSH File Transfer Protocol)`, with the
technical user of the company, click :guilabel:`Post ONSS Declaration`. The declaration moves to the
:guilabel:`Pending` state.

The |ONSS| then answers with an acknowledgment of receipt (the file can be processed or not), and
with a notification (the declaration is accepted or refused, with the list of anomalies). The *ONSS:
Fetch SFTP files* scheduled action downloads these answers every day and updates the state of the
declaration: :guilabel:`In Progress`, :guilabel:`Done`, or :guilabel:`Refused`. The answers are also
logged in the chatter of the declaration.

With the :ref:`developer mode <developer-mode>` activated, two additional menus give access to the
details of the exchanges with the ONSS:

- :menuselection:`Payroll app --> Reporting --> Belgium --> ONSS Declarations`: One line per upload,
  with its :guilabel:`Environment`, its state (:guilabel:`Posted`, :guilabel:`Received`,
  :guilabel:`Notified`, :guilabel:`Error`), the error message, and the related files. The
  :guilabel:`Test SFTP Connection` button checks the access of the technical user.
- :menuselection:`Payroll app --> Reporting --> Belgium --> ONSS Files`: All the files sent to and
  received from the |ONSS| (declarations, acknowledgments of receipt, notifications, signatures),
  with their type, the declaration they belong to, and their content.
