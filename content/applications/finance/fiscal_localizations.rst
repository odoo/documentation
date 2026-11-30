:show-content:

====================
Fiscal localizations
====================

Fiscal localizations are country-specific modules that allows for compliance with a country's fiscal
requirements. Most of these modules are related to the **Accounting** app, but they can also be
necessary for other apps such as **Point of Sale**, **eCommerce**, etc., depending on a country's
fiscal requirements.

.. seealso::
   :doc:`../hr/payroll/payroll_localizations` are documented separately.

.. _fiscal_localizations/packages:

Configuration
=============

Odoo should automatically install the fiscal localization's core modules based on the company's
country when the related app is installed. The rest can be manually :ref:`installed
<general/install>`. Refer to the :ref:`list of countries <fiscal_localizations/countries-list>` to
view the currently supported countries and access their specific documentation.

.. note::
   In a :doc:`multi-company <../general/companies/multi_company>` environment, each company can use
   different fiscal localization modules. However, :ref:`branches <accounting/branches>` always
   follow the parent company's localization. Therefore, entities operating in different countries
   should be set up as companies, not branches.

Verify the right package of modules is installed by going to :menuselection:`Accounting -->
Configuration --> Settings` and checking the :guilabel:`Package` field under the :guilabel:`Fiscal
Localization` section. Select another one if necessary.

.. warning::
   Selecting another package is only possible if no entry has been posted.

These packages require fine-tuning the chart of accounts, activating the taxes to be used,
configuring the country-specific statements and certifications, and sometimes more.

.. _fiscal_localizations/countries-list:

List of countries
=================

Fiscal localization modules are available for the countries listed below.

.. note::
   New countries are frequently added to this list and Odoo keeps expanding and improving existing
   localizations and the related documentation.

- Algeria
- :doc:`Argentina <fiscal_localizations/argentina>`
- :doc:`Australia <fiscal_localizations/australia>`
- :doc:`Austria <fiscal_localizations/austria>`
- Bangladesh
- :doc:`Belgium <fiscal_localizations/belgium>`
- Benin
- Bolivia
- :doc:`Brazil <fiscal_localizations/brazil>`
- Burkina Faso
- Bulgaria
- Cameroon
- :doc:`Canada <fiscal_localizations/canada>`
- Central African Republic
- Chad
- :doc:`Chile <fiscal_localizations/chile>`
- :doc:`China <fiscal_localizations/china>`
- :doc:`Colombia <fiscal_localizations/colombia>`
- Comoros
- Congo
- Costa Rica
- :doc:`Croatia <fiscal_localizations/croatia>`
- Cyprus
- Czech Republic
- Democratic Republic of the Congo
- :doc:`Denmark <fiscal_localizations/denmark>`
- :doc:`Dominican Republic <fiscal_localizations/dominican_republic>`
- :doc:`Ecuador <fiscal_localizations/ecuador>`
- :doc:`Egypt <fiscal_localizations/egypt>`
- Equatorial Guinea
- Estonia
- Ethiopia
- Finland
- :doc:`France <fiscal_localizations/france>`
- Gabon
- :doc:`Germany <fiscal_localizations/germany>`
- Guinea
- Greece
- :doc:`Guatemala <fiscal_localizations/guatemala>`
- Guinea-Bissau
- Honduras
- :doc:`Hong Kong <fiscal_localizations/hong_kong>`
- :doc:`Hungary <fiscal_localizations/hungary>`
- :doc:`India <fiscal_localizations/india>`
- :doc:`Indonesia <fiscal_localizations/indonesia>`
- :doc:`Italy <fiscal_localizations/italy>`
- Ivory Coast
- :doc:`Japan <fiscal_localizations/japan>`
- :doc:`Jordan <fiscal_localizations/jordan>`
- Kazakhstan
- :doc:`Kenya <fiscal_localizations/kenya>`
- Kuwait
- Latvia
- Lithuania
- :doc:`Luxembourg <fiscal_localizations/luxembourg>`
- Mali
- Malta
- Mauritius
- :doc:`Malaysia <fiscal_localizations/malaysia>`
- :doc:`Mexico <fiscal_localizations/mexico>`
- Mongolia
- Morocco
- Mozambique
- :doc:`Netherlands <fiscal_localizations/netherlands>`
- :doc:`New Zealand <fiscal_localizations/new_zealand>`
- Niger
- Nigeria
- Norway
- :doc:`Oman <fiscal_localizations/oman>`
- Pakistan
- Panama
- :doc:`Papua New Guinea <fiscal_localizations/papua_new_guinea>`
- :doc:`Peru <fiscal_localizations/peru>`
- :doc:`Philippines <fiscal_localizations/philippines>`
- :doc:`Poland <fiscal_localizations/poland>`
- Portugal
- Qatar
- :doc:`Romania <fiscal_localizations/romania>`
- Rwanda
- :doc:`Saudi Arabia <fiscal_localizations/saudi_arabia>`
- Senegal
- Serbia
- :doc:`Singapore <fiscal_localizations/singapore>`
- Slovakia
- Slovenia
- South Africa
- :doc:`South Korea <fiscal_localizations/south_korea>`
- :doc:`Spain <fiscal_localizations/spain>`
- Sweden
- :doc:`Switzerland <fiscal_localizations/switzerland>`
- :doc:`Taiwan <fiscal_localizations/taiwan>`
- Tanzania
- :doc:`Thailand <fiscal_localizations/thailand>`
- Tunisia
- :doc:`Türkiye <fiscal_localizations/turkiye>`
- Uganda
- Ukraine
- :doc:`United Arab Emirates <fiscal_localizations/united_arab_emirates>`
- :doc:`United Kingdom <fiscal_localizations/united_kingdom>`
- :doc:`United States of America <fiscal_localizations/united_states>`
- :doc:`Uruguay <fiscal_localizations/uruguay>`
- :doc:`Uzbekistan <fiscal_localizations/uzbekistan>`
- Venezuela
- :doc:`Vietnam <fiscal_localizations/vietnam>`
- Zambia

.. toctree::
   :titlesonly:

   fiscal_localizations/argentina
   fiscal_localizations/australia
   fiscal_localizations/austria
   fiscal_localizations/belgium
   fiscal_localizations/brazil
   fiscal_localizations/canada
   fiscal_localizations/chile
   fiscal_localizations/china
   fiscal_localizations/colombia
   fiscal_localizations/croatia
   fiscal_localizations/denmark
   fiscal_localizations/dominican_republic
   fiscal_localizations/ecuador
   fiscal_localizations/egypt
   fiscal_localizations/france
   fiscal_localizations/germany
   fiscal_localizations/guatemala
   fiscal_localizations/hong_kong
   fiscal_localizations/hungary
   fiscal_localizations/india
   fiscal_localizations/indonesia
   fiscal_localizations/italy
   fiscal_localizations/japan
   fiscal_localizations/jordan
   fiscal_localizations/kenya
   fiscal_localizations/luxembourg
   fiscal_localizations/malaysia
   fiscal_localizations/mexico
   fiscal_localizations/netherlands
   fiscal_localizations/new_zealand
   fiscal_localizations/oman
   fiscal_localizations/papua_new_guinea
   fiscal_localizations/peru
   fiscal_localizations/philippines
   fiscal_localizations/poland
   fiscal_localizations/romania
   fiscal_localizations/saudi_arabia
   fiscal_localizations/singapore
   fiscal_localizations/south_korea
   fiscal_localizations/spain
   fiscal_localizations/switzerland
   fiscal_localizations/taiwan
   fiscal_localizations/thailand
   fiscal_localizations/turkiye
   fiscal_localizations/united_arab_emirates
   fiscal_localizations/united_kingdom
   fiscal_localizations/united_states
   fiscal_localizations/uruguay
   fiscal_localizations/uzbekistan
   fiscal_localizations/vietnam
