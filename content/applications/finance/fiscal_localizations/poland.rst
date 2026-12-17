======
Poland
======

.. _localizations/poland/modules:

Modules
=======

The following modules are installed automatically with the Polish localization:

.. list-table::
   :header-rows: 1
   :widths: 25 25 50

   * - Name
     - Technical name
     - Description
   * - :guilabel:`Poland - Accounting`
     - `l10n_pl`
     - Polish :ref:`fiscal localization package <fiscal_localizations/packages>`, complete with the
       local chart of accounts, taxes, tax report, and fiscal positions
   * - :guilabel:`Poland - Accounting Reports`
     - `l10n_pl_reports`
     - Accounting reports for Poland
   * - :guilabel:`Polish - E-Invoicing FA (3)`
     - `l10n_pl_edi`
     - Integration module for KSeF to support Polish e-Invoicing requirements
   * - :guilabel:`Poland - Taxable Supply Date`
     - `l10n_pl_taxable_supply_date`
     - Support for taxable supply dates
   * - :guilabel:`Poland - Accounting - Bank Account Verification`
     - `l10n_pl_bank_verification`
     - Verification of the VAT/Bank account number combination for PL-to-PL payments exceeding
       15,000 PLN
   * - :guilabel:`Poland - JPK FA Reports`
     - `l10n_pl_reports_jpk_fa`
     - Module to generate JPK_FA XML reports for Poland
   * - :guilabel:`Poland - JPK_VAT PoS Enterprise`
     - `l10n_pl_reports_pos_jpk`
     - Integration module for PoS information in the Polish JPK report
   * - :guilabel:`Poland - SAFT Income Tax Report (JPK KR PD)`
     - `l10n_pl_reports_account_saft`
     - Module to generate the JPK_KR_PD XML report for Poland

.. note::
   In some cases, such as when upgrading to a version with additional modules, it is possible that
   modules may not be installed automatically. Any missing modules can be manually :ref:`installed
   <general/install>`.

.. _localizations/poland/ksef:

E-invoicing with KSeF
=====================

`KSeF <https://ksef.podatki.gov.pl/>`_ is Poland's mandatory, centralized electronic invoicing
system used to issue, transmit, and store electronic invoices according to national regulations.

To link KSeF with your Odoo database, you must first :ref:`generate a KSeF certificate
<localizations/poland/ksef-generate>`.

.. seealso::
   `KSeF platform video tutorials of the Polish Ministry of Finance <https://www.youtube.com/watch?v=V6E1fGUFPw4&list=PLGj5OAFBHLKX0cEVGjcGplnbX6LpDFF38&index=1>`_

.. _localizations/poland/ksef-generate:

KSeF certificate
----------------

.. tip::
   To test the integration before going live, generate the certificate on the `KSeF test
   environment <https://ap-test.ksef.mf.gov.pl/web/>`_ instead, and :ref:`switch Odoo to the test
   environment <localizations/poland/ksef-test>`.

Odoo authenticates with KSeF using a certificate and its private key, both issued by the KSeF
platform. To generate them:

#. Go to the `KSeF portal <https://ap.ksef.mf.gov.pl/web/>`_, log in using your company's
   :abbr:`NIP (Numer Identyfikacji Podatkowej)` and click :guilabel:`Przejdź dalej` (Next).
#. Select a method of authentification to access the platform.
#. Go to :menuselection:`Certyfikaty --> Wnioskuj o certyfikat` (Certificates --> Request a
   certificate).
#. In :guilabel:`Nazwa certyfikatu` (Certificate name), enter a certificate name that makes it easy
   to identify.
#. In :guilabel:`Hasło` (Password) and :guilabel:`Powtórz hasło` (Repeat password), enter a
   password that meets the requirements displayed on the form.
#. For :guilabel:`Czy certyfikat ma umożliwiać działanie wyłącznie w zakresie jednego
   identyfikatora?` (Should the certificate only allow operating within the scope of a single
   identifier?), select:

   - :guilabel:`Tak` (Yes) to restrict the certificate to the identifier (NIP or PESEL) it is issued
     for. This option is recommended when the certificate is issued for the company and is only used
     for that company.
   - :guilabel:`Nie` (No) to allow using the certificate in other contexts, i.e., for other
     companies for which the certificate owner has KSeF permissions. For example, an accountant can
     use a single certificate for several companies.

#. Click :guilabel:`Generuj` (Generate). The **private key** file is downloaded automatically
   under the certificate name.

   .. important::
      - Make sure the private key is correctly saved on your device. For security reasons, KSeF
        does not store the private key, which **cannot be downloaded again**. If the private key
        or its password is lost, revoke the related certificate on the KSeF portal and request a
        new one.

#. Under :guilabel:`Przeznaczenie certyfikatu` (Certificate purpose), select
   :guilabel:`Uwierzytelnienie w systemie KSeF` (Authentication in the KSeF system). Odoo uses this
   certificate to authenticate with KSeF.

   .. note::
      The :guilabel:`Podpis linku do weryfikacji wystawcy` (Signature of the issuer verification
      link) option generates a certificate used for invoices issued in offline mode, which cannot
      be used to authenticate with KSeF. A single certificate cannot cover both purposes.

#. If needed, in the :guilabel:`Certyfikat ważny od` (Certificate valid from) field, change the
   date from which the certificate becomes valid. The date cannot be in the past. The certificate
   is valid for two years from that date.
#. Click :guilabel:`Wyślij wniosek o wydanie certyfikatu` (Send the certificate issuance request).
#. Click :guilabel:`Odśwież` (Refresh). Once the message :guilabel:`Zakończono pomyślnie`
   (Completed successfully) is displayed, click :guilabel:`Pobierz certyfikat` (Download
   certificate) and save the **certificate** file.

   .. tip::
      If the certificate was not downloaded, click :guilabel:`Lista certyfikatów` (Certificate
      list) to download it again. Unlike the private key, the certificate can be downloaded at any
      time.

You now have two files: the **certificate** and its **private key**. Both are required to link
Odoo to KSeF.

.. _localizations/poland/linking-ksef:

Link Odoo to KSeF
~~~~~~~~~~~~~~~~~

Before linking Odoo to KSeF, make sure the company's :guilabel:`VAT` (Tax ID) field contains the
NIP with the `PL` prefix (e.g., `PL1234567890`). To check, go to :menuselection:`Settings --> Users
& Companies --> Companies` and open the company.

First, upload the private key:

#. Open the :guilabel:`Settings` app, scroll down to the :guilabel:`Certificates and Keys` section
   and click :guilabel:`Keys`.
#. Enter a :guilabel:`Name`, then click :guilabel:`Upload your file` in the :guilabel:`Key file`
   field and select the private key (`.key`) file obtained from the KSeF portal.
#. In the :guilabel:`Private key password` field, enter the password created when generating the
   certificate on the KSeF platform.
#. Click :icon:`fa-cloud-upload` :guilabel:`(Save)`.

Then, upload the certificate:

#. Open the :guilabel:`Settings` app, scroll down to the :guilabel:`Certificates and Keys` section
   and click :guilabel:`Certificates`.
#. Enter a :guilabel:`Name`, then click :guilabel:`Upload your file` in the :guilabel:`Certificate`
   field and select the certificate file downloaded from KSeF. Leave the :guilabel:`Certificate
   Password` field empty.
#. In the :guilabel:`Private Key` field, select the same private key previously obtained from the
   KSeF platform.
#. Click :guilabel:`Save`.

Finally, enable the KSeF integration:

#. Open the :guilabel:`Accounting` app, scroll down to the :guilabel:`Polish Localization` section,
   and enable :guilabel:`Allow KSeF integration`.
#. In the :guilabel:`KSeF Certificate` field, select the certificate uploaded previously.
#. Click :guilabel:`Save`. Odoo connects to KSeF to authenticate the company using the certificate.

.. _localizations/poland/ksef-test:

Test environment
~~~~~~~~~~~~~~~~

By default, Odoo connects to the KSeF **production** environment, where all submitted invoices are
legally binding. To use the KSeF test environment instead:

#. :ref:`Activate the developer mode <developer-mode>`.
#. Go to :menuselection:`Settings --> Technical --> System Parameters` and click :guilabel:`New`.
#. Enter `l10n_pl_edi_ksef.mode` as the :guilabel:`Key` and `test` as the :guilabel:`Value`.
#. Click :guilabel:`Save`.
#. Use a certificate and private key generated on the `KSeF test environment
   <https://ap-test.ksef.mf.gov.pl/web/>`_.

To go back to the production environment, set the parameter's :guilabel:`Value` to `prod` (or delete
the parameter), and replace the certificate and private key with ones generated on the KSeF
production environment.

.. seealso::
   `KSeF test and pre-production environments <https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-20/>`_

.. _localizations/poland/company-and-contacts:

Company and customers
~~~~~~~~~~~~~~~~~~~~~

The KSeF invoicing workflow requires address information related to the company that sends the
invoices and the customers who receive them:

#. Go to :menuselection:`Settings --> Users & Companies --> Companies` and select the company that
   will use KSeF.
#. Fill in the :guilabel:`Company Name`, :guilabel:`VAT` (Tax ID), and :guilabel:`Country`. If
   desired, fill in additional optional fields such as :guilabel:`Street`, :guilabel:`City`,
   :guilabel:`State`, and :guilabel:`ZIP`.

   .. important::
      - The :guilabel:`Country` must be set to :guilabel:`Poland`.
      - The company must have a valid Polish VAT (**NIP**) number.

#. Open the **Accounting** app, and go to :menuselection:`Customers --> Customers`.
#. For each customer whose invoices will be sent to KSeF, click on the customer to open the form
   view, and complete the :guilabel:`Country` and :guilabel:`VAT`. If desired, fill in additional
   optional fields such as :guilabel:`Street`, :guilabel:`City`, :guilabel:`State`, and
   :guilabel:`ZIP`.

.. _localizations/poland/sending-invoices:

Sending invoices to KSeF via Odoo
---------------------------------

Once you have :ref:`linked your company with KSeF <localizations/poland/linking-ksef>` and
:ref:`configured your company and contacts <localizations/poland/company-and-contacts>`, you can
send invoices to KSeF directly through Odoo:

#. Open the **Accounting** app, go to :menuselection:`Customers --> Invoices`, and select a posted
   invoice.
#. Click :guilabel:`Send`.
#. In the pop-up window, check :guilabel:`Send via KSeF (e-Faktura)` and click :guilabel:`Send`.

When an invoice is sent, Odoo automatically:

- Generates the invoice in the required FA(3) XML format.
- Submits the file to KSeF for validation.
- Saves a copy of the XML file in the invoice's chatter.

You can also manually export the FA(3) XML and check the invoice's processing status:

#. Open a posted invoice.
#. Click :guilabel:`Export FA(3) XML` to download the invoice as an XML file to your browser's
   download folder.
#. To check its processing status, click :guilabel:`Check invoice status` next to the export option.
#. The live status is displayed on the invoice under the :guilabel:`eInvoice status` field.

Once the Polish government officially registers the invoice on the KSeF platform, it assigns an
**Official Receipt Certificate (UPO)**. To view it, open the invoice and click
:guilabel:`Check invoice UPO`.

.. _localizations/poland/ksef-import:

Automatic bill import
~~~~~~~~~~~~~~~~~~~~~

By default, the Polish localization automatically fetches vendor bills from KSeF every three hours.
To adjust this frequency or toggle the feature:

#. With :doc:`developer mode <../../general/developer_mode>` activated, open the **Settings** app
   and go to :menuselection:`Technical --> Scheduled Actions`.
#. Search for and open :guilabel:`Polish eInvoice: Download vendor bills from KSeF`.
#. Use the :guilabel:`Execute Every` field to change the frequency.
