==============
Bot protection
==============

Bots and crawlers, including search engine indexers, AI crawlers, and web scrapers, can generate a
large share of a website's traffic. Each request consumes server resources and can potentially slow
down the website and the database for visitors and internal users.

`Cloudflare's free plan <https://www.cloudflare.com/plans/>`_ filters out this unwanted traffic
before it reaches your Odoo database and includes permanent, unmetered :abbr:`DDoS (Distributed
Denial of Service)` protection.

.. seealso::
   - `Cloudflare's bots documentation <https://developers.cloudflare.com/bots/>`_
   - :doc:`spam_protection`
   - :doc:`Search engine optimization (robots.txt) <../structure/seo>`

.. _website/bot_protection/proxy:

Route traffic through Cloudflare
================================

To protect your Odoo website with Cloudflare, you must first route its traffic through Cloudflare's
network. To do so, follow these steps:

#. `Sign up and log in to Cloudflare <https://dash.cloudflare.com/sign-up>`_, then :ref:`add your
   domain name <domain-name/existing/naked/cloudflare>`.

   .. note::
      - Make sure to use `Cloudflare's new Application Security dashboard
        <https://developers.cloudflare.com/security/>`_.
      - On the free plan, your domain name must use Cloudflare's nameservers.

#. In the side panel, go to :menuselection:`DNS --> Records`, then edit the CNAME record that points
   to your Odoo database (e.g., `www.yourdomain.com` targeting `mycompany.odoo.com`). Set the
   :guilabel:`Proxy status` to :guilabel:`Proxied`. If the naked domain is redirected to the `www`
   subdomain, its CNAME record must also be proxied.

   .. note::
      Cloudflare can only filter traffic for proxied records. To stop using Cloudflare's
      protection, set the :guilabel:`Proxy status` back to :guilabel:`DNS only`.

#. In the side panel, go to :menuselection:`SSL/TLS --> Overview` and in the upper-right corner,
   click :guilabel:`Configure`. Then, keep the default :guilabel:`Automatic SSL/TLS (recommended)`,
   or select :guilabel:`Full (strict)` to always require a valid certificate from the Odoo
   database.

   .. warning::
      Never use the :guilabel:`Flexible` encryption mode. Odoo redirects all HTTP requests to HTTPS,
      which causes an infinite redirect loop when Cloudflare connects to the database over HTTP.

.. _website/bot_protection/paths:

Keep essential paths accessible
===============================

Some services must reach the Odoo database directly without being challenged or blocked. Before
configuring additional restrictions (e.g., :ref:`custom rules
<website/bot_protection/custom-rules>`, :ref:`Under Attack mode
<website/bot_protection/under-attack>`, :guilabel:`Always Use HTTPS`, or configuration rules), make
sure the following paths remain accessible.

.. list-table::
   :header-rows: 1
   :stub-columns: 1

   * - Paths
     - Purpose
   * - `/.well-known/acme-challenge/`
     - Used by Let's Encrypt to issue and renew the :ref:`SSL certificate
       <domain-name/existing/db-map/ssl>` of your domain name. If these requests are blocked, the
       certificate cannot be renewed and visitors receive a security warning once it expires.
   * - `/payment/`
     - Used by payment providers to confirm transactions.
   * - `/*/webhook*` (e.g., `/stripe_issuing/webhook` or `/pos_worldline/webhook`)
     - Used by external services to notify Odoo of events.
   * - `/web/hook/`
     - Used by automation rules triggered by webhooks.
   * - `/xmlrpc`, `/jsonrpc`, and `/json/`
     - Used by external applications connecting to Odoo's API.
   * - `/iot/`
     - Used by IoT boxes to communicate with the database.
   * - `/websocket`
     - Used for real-time updates (e.g., Point of Sale, Discuss, and Live Chat). Make sure
       :guilabel:`WebSockets` is enabled in Cloudflare's :guilabel:`Network` settings.

.. note::
   This list is not exhaustive and only covers paths used by most databases. Other integrations,
   such as shipping connectors and messaging apps, may also send requests to the database. If an
   integration stops working, :ref:`check which requests were blocked
   <website/bot_protection/monitoring>` and add the relevant paths to the exclusions.

.. _website/bot_protection/settings:

Configure bot protection
========================

Once the domain is :ref:`set up <website/bot_protection/proxy>`, configure additional security
settings to reduce unwanted bot traffic while allowing legitimate visitors and services to access
the website.

.. _website/bot_protection/ai-crawlers:

Restrict AI crawlers
--------------------

Cloudflare provides features to control how AI crawlers and agents access website content. AI
training crawlers download website content to train AI models, which generates traffic without
bringing visitors to the website.

To configure the settings for AI crawlers, follow these steps:

#. In the side panel, go to :menuselection:`Security --> Settings`, click the :guilabel:`Filter by
   groups` search bar, and select :guilabel:`Bot traffic` from the dropdown menu.
#. Click the :guilabel:`AI Crawler and Agent access policies` setting, and review the current
   values, as defaults vary between domains:

   - :guilabel:`Search`: keep :guilabel:`Allow (do not block)` to remain visible in search engines.
   - :guilabel:`Training`: select :guilabel:`Disallow`.
   - :guilabel:`Agents`: select :guilabel:`Block` if AI agents should not browse the website.

     .. note::
        AI agents visit websites on behalf of their users. For example, someone might ask an AI
        assistant a question about a product or service, and the assistant may browse the website
        to gather information. Blocking them prevents these agents from gathering information from
        your website to answer these queries.

   - :guilabel:`Enable Bot Preference Sync`: by activating this feature, Cloudflare adds the
     corresponding directives to the website's `robots.txt` and blocks AI training crawlers.

#. Click :guilabel:`Save`.
#. Back in the :guilabel:`Bot traffic` filter results, enable :guilabel:`AI Labyrinth` to trap AI
   crawlers that ignore the `robots.txt` instructions.

.. seealso::
   - `Cloudflare's documentation on blocking AI bots
     <https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/>`_
   - `Cloudflare's documentation on AI Labyrinth
     <https://developers.cloudflare.com/bots/additional-configurations/ai-labyrinth/>`_

.. _website/bot_protection/custom-rules:

Custom rules
------------

The free plan allows you to create five custom rules, which are evaluated in order. Two new rules
are recommended:

- **Rule 1**: allows known bots, such as search engines, and :ref:`essential paths
  <website/bot_protection/paths>` to access the website.
- **Rule 2**: challenges requests that, in volume, could degrade performance for real website
  visitors and employees working on the backend.

To configure these rules, follow these steps for each rule:

#. In the side panel, go to :menuselection:`Security --> Security rules` and click :icon:`fa-plus`
   :guilabel:`Create rule`, then select :guilabel:`Custom rules`.
#. Enter a :guilabel:`Rule name`.

   .. tabs::

      .. group-tab:: Rule 1

         For example, `Allow known bots and Odoo services`.

      .. group-tab:: Rule 2

         For example, `Challenge shop filters`.

#. In the :guilabel:`When incoming requests match…` section, click :guilabel:`Edit expression`, and
   enter the following expression.

   .. tabs::

      .. group-tab:: Rule 1

         .. code-block:: text

            (cf.client.bot)
            or starts_with(http.request.uri.path, "/.well-known/acme-challenge/")
            or starts_with(http.request.uri.path, "/payment/")
            or http.request.uri.path wildcard "/*/webhook*"
            or starts_with(http.request.uri.path, "/web/hook/")
            or starts_with(http.request.uri.path, "/xmlrpc")
            or starts_with(http.request.uri.path, "/jsonrpc")
            or starts_with(http.request.uri.path, "/json/")
            or starts_with(http.request.uri.path, "/iot/")
            or starts_with(http.request.uri.path, "/websocket")
            or ip.src in {<your.ip.address/range>}

         Replace `<your.ip.address/range>` with the IP addresses or ranges of your stores and
         offices (e.g., where Point of Sale or IoT devices are used), separated by spaces, or remove
         the line if not needed.

      .. group-tab:: Rule 2

         .. code-block:: text

            starts_with(http.request.uri.path, "/shop")
            and (http.request.uri.query contains "attrib"
            or http.request.uri.query contains "order=")

#. Under :guilabel:`Then take action...`, select an action from the :guilabel:`Choose action`
   dropdown menu.

   .. tabs::

      .. group-tab:: Rule 1

         Select :guilabel:`Skip`. Under :guilabel:`WAF components to skip`, enable :guilabel:`All
         remaining custom rules` and :guilabel:`All rate limiting rules`. Then, expand the
         :guilabel:`More components to skip` :icon:`fa-caret-down` dropdown list, and select
         :guilabel:`Browser Integrity Check`.

      .. group-tab:: Rule 2

         Select :guilabel:`Managed Challenge`.

#. Click :guilabel:`Deploy`.

.. important::
   - Make sure Rule 1 (:guilabel:`Skip`) stays first in the list.
   - Rule 2 is an example. Crawlers following every product filter and sorting combination of the
     e-commerce generate repetitive traffic that takes resources away from real visitors, and keeps
     even legitimate bots busy indexing pages of little value. Adapt the expression to target the
     pages receiving the most bot traffic. Managed challenges are usually solved automatically for
     human visitors.
   - Known bots skip Rule 2. To keep search engines from crawling every filter combination, it is
     recommended to also disallow these URLs in the :doc:`robots.txt <../structure/seo>` file
     (e.g., `Disallow: /shop?*attrib` and `Disallow: /shop?*order=`). Bots that ignore the
     `robots.txt` instructions are challenged by this custom rule instead.

.. _website/bot_protection/rate-limiting:

Rate limiting
-------------

The free plan allows you to create one rate limiting rule. It is recommended to use it to limit the
number of requests a single IP address can send within 10 seconds.

To add a rate limiting rule, follow these steps:

#. In the side panel, go to :menuselection:`Security --> Security rules` and click :icon:`fa-plus`
   :guilabel:`Create rule`, then select :guilabel:`Rate limiting rules`.
#. Enter a :guilabel:`Rule name`, e.g., `Request limit`.
#. In the :guilabel:`When incoming requests match…` section, click :guilabel:`Edit expression`, and
   enter the following expression:

   .. code-block:: text

      starts_with(http.request.uri.path, "/shop") and not cf.bot_management.verified_bot

#. In the :guilabel:`When rate exceeds…` section, set the number of :guilabel:`Requests`, e.g.,
   `50`, per :guilabel:`Period`, e.g., `10 seconds`.
#. Under :guilabel:`Then take action...`, select :guilabel:`Managed Challenge` from the
   :guilabel:`Choose action` dropdown menu.
#. Click :guilabel:`Deploy`.

.. tip::
   Start with a high limit and lower it progressively while :ref:`monitoring
   <website/bot_protection/monitoring>` the challenged requests.

.. _website/bot_protection/additional:

Additional protection options
=============================

The following Cloudflare features provide additional mechanisms to protect websites against
unwanted automated traffic.

.. warning::
   These additional modes are **not** recommended as part of the standard configuration. They can
   interfere with essential Odoo services and should only be used when necessary.

.. _website/bot_protection/bot-fight-mode:

Bot Fight Mode
--------------

Cloudflare's `Bot Fight Mode <https://developers.cloudflare.com/bots/get-started/bot-fight-mode/>`_
detects and challenges all requests that look automated, including API calls.

.. important::
   This mode cannot be skipped for specific paths on the free plan. It may therefore block payment
   confirmations, integrations, and SSL certificate renewals. Enable it only if none of the
   :ref:`essential paths <website/bot_protection/paths>` are used.

To enable this mode, follow these steps:

#. In the side panel, go to :menuselection:`Security --> Settings`.
#. Click the :guilabel:`Filter by groups` search bar, and select :guilabel:`Bot traffic` from the
   dropdown menu.
#. In the :guilabel:`Status` column, switch :guilabel:`Bot Fight Mode` on.

.. _website/bot_protection/under-attack:

Under Attack mode
-----------------

Cloudflare's `Under Attack mode
<https://developers.cloudflare.com/fundamentals/reference/under-attack-mode/>`_ provides an
additional layer of protection during a :abbr:`DDoS (Distributed Denial of Service)` attack. It
challenges every visitor before granting access to the website by displaying a non-interactive
challenge while Cloudflare verifies that the request is legitimate.

.. important::
   Only enable it temporarily when your website is experiencing an active attack or an unusually
   high volume of suspicious traffic that affects its availability or performance. Disable it again
   as soon as the attack is over, as it also blocks the :ref:`essential paths
   <website/bot_protection/paths>`.

To enable it, follow these steps:

#. Navigate to the domain's :guilabel:`Overview`.
#. In the right-hand panel, locate the :guilabel:`Quick Actions` section.
#. Enable the :guilabel:`Under Attack mode` switch.

.. _website/bot_protection/monitoring:

Monitor the results
===================

After configuring Cloudflare, monitor its security events to make sure that legitimate requests are
not being challenged or blocked.

To review the results, go to :menuselection:`Security --> Analytics`. Then, navigate to the
:guilabel:`Events` tab to see which requests were challenged or blocked, and by which rule.

If payments, webhooks, integrations, or the SSL certificate stop working after a change, check the
events for the related paths and adjust or disable the most recent rule. If the issue persists,
contact `Odoo Support <https://www.odoo.com/help>`_.

.. note::
   SSL certificates are renewed periodically, so a rule blocking `/.well-known/acme-challenge/` may
   not cause an immediate issue. The problem may only become apparent weeks later, when the
   certificate renewal is due and the validation request is blocked.
