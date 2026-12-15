:industry_module: headhunter
:knowledge_xmlid: headhunter.welcome_article

.. _industries/headhunter:

==================
Talent acquisition
==================

The **Talent Acquisition** industry package helps recruitment agencies manage client assignments,
job intake, talent pools, interviews, CV sharing, placements, and billing in Odoo. It connects each
client’s hiring requirements with the candidates and applications considered for the role.

Use the package to maintain talent pools, follow each application separately, and give client hiring
teams access to the profiles shared with them. Opportunities, jobs, and sales orders remain linked
as the assignment progresses.

.. _industries/headhunter/basics:

Basics
======

The main dashboard provides access to every installed app in the database.

* The **CRM** app: Follow client discussions and create recruitment assignments.
* The **Sales** app and the **Invoicing** app: Quote recruitment services and invoice the agreed
  placements.
* The **Website** app: Publish open roles and collect applications.
* The **Recruitment** app: Manage jobs, talent pools, applications, and shared CVs.
* The **Appointments** app: Let candidates book interview times with recruiters.
* The **Sign** app: Collect electronic signatures on preliminary agreements.

.. note::
   The Odoo mobile app provides access to the database from a phone.

.. _industries/headhunter/agree-on-the-recruitment-assignment:

Agree on the recruitment assignment
===================================

.. _industries/headhunter/client-requirements:

Client requirements
-------------------

Create an opportunity in the **CRM** app, or configure the website's :guilabel:`Contact Us` form to
create one. Record the target profile, salary range, job description, and client requirements. Keep
meeting notes and follow-up activities on the opportunity.

Click :guilabel:`Create New Job` to create the linked position in the **Recruitment** app. The
position starts in :guilabel:`Draft`, so it is not yet available for publication or applications.

.. _industries/headhunter/quotation-and-approval:

Quotation and approval
----------------------

Create the quotation from the opportunity or job position. Add the recruitment services, payment
terms, and assignment details, then send it to the client for online signature.

Confirm the accepted quotation as a sales order and change the job's status to :guilabel:`Open` to
begin sourcing. Opportunities, sales orders, and job positions can also be linked manually when the
assignment starts through a different route.

Configure service products for recruitment work. For placement-based billing, use an invoicing
policy based on delivered quantities. If an order covers three hires, update the delivered quantity
as each placement is completed, then create the corresponding invoice from the order according to
the agreement.

:doc:`Create and send recruitment quotations
<../../applications/sales/sales/sales_quotations/create_quotations>`

.. _industries/headhunter/configure-job-positions:

Configure job positions
=======================

The job's status controls the recruitment workflow:

* :guilabel:`Draft`: The job awaits client approval and cannot yet be published or receive
  applicants.
* :guilabel:`Open`: The job is active and can be published.
* :guilabel:`Done`: The job is fulfilled or inactive, hidden from the website, and filtered out of
  the main job view.

Set :guilabel:`Recruitment Type` to :guilabel:`Internal` for the agency's own hiring or
:guilabel:`External` for a client assignment. For an external job, select the customer and the
:guilabel:`Hiring Team Contact`. The hiring contacts receive the CV-sharing emails and can be
granted portal access.

Define the required skills, job description, and hiring target. The remaining target decreases as
successful hires are recorded. Once the job is :guilabel:`Open`, publish it and arrange its website
description.

Configure an email alias to create applicants from incoming application emails. Publish that address
on external job listings when applications should arrive through email.

.. tip::
   Create an **Open Application** position for candidates who want to contact the agency without
   applying to a specific vacancy.

.. _industries/headhunter/build-talent-pools:

Build talent pools
==================

Create talent pools to group candidates outside an active vacancy. Add profiles manually or move
suitable applicants from a job into a pool.

To explore the workflow, submit an application for **Open Application** on the website. Open the
application in the **Recruitment** app and click :guilabel:`Add to Pool`. The resulting talent
record can then be considered for other open positions.

Use :guilabel:`Apply Job` on a talent record to create a linked application for the selected job.
Shared candidate information, such as availability, stays synchronized across the talent and
applications, while each application follows its own recruitment stages.

For proactive client outreach, share a profile directly or create a **Spontaneous Outreach** job for
the target client to organize the proposed candidates.

.. _industries/headhunter/follow-applications-and-interviews:

Follow applications and interviews
==================================

Applicants enter through the job's website page, its email alias, a talent pool, or manual entry in
the job pipeline. Review the CV and update skills, experience, and other relevant information.

Set the applicant's availability to :guilabel:`Available` or :guilabel:`Unavailable`, or specify
:guilabel:`Available From`. Configure stage emails for the messages needed during the recruitment
process.

Keep internal working files with the applicant's chatter. Upload the CV intended for client sharing
to :guilabel:`Shared CV`; that field supplies the files sent to hiring contacts and shown in the
client portal.

.. note::
   :guilabel:`Resume Digitization (OCR)` in the Recruitment settings extracts information from
   uploaded
   CVs. Enable it when the service is needed and credits are available.

Configure the **Appointments** app with each recruiter's availability. The demonstration's
:guilabel:`First Interview` stage sends a booking link to the candidate; adapt the stage email and
appointment configuration to the agency's interview process.

If a preliminary agreement is required, prepare the document in the **Sign** app and send it to the
candidate for electronic signature.

.. _industries/headhunter/share-candidates-with-clients:

Share candidates with clients
=============================

Click :guilabel:`Send CV` on the application to send the :guilabel:`Shared CV` documents to the
hiring contacts. The action adds the candidate to :menuselection:`Recruitment --> Reporting --> Cv
sent Report`.

Clients with portal access can view their sales orders, invoices, and shared
:guilabel:`Applications`. Candidate availability updates are reflected in the portals where that
profile was shared.

Use :guilabel:`Unpublish` from the sent-CV report, talent record, or applicant view when a profile
should be removed from the client's view.

.. note::
   In a demonstration database, use the client portal to see which applications have been
   shared with the client.

.. _industries/headhunter/complete-placements-and-billing:

Complete placements and billing
===============================

Record the successful hires and update the delivered quantities on the recruitment sales order.
Create, review, and send the invoice according to the agreed billing terms. Mark the job
:guilabel:`Done` when the assignment is completed or no longer active.

.. _industries/headhunter/go-further:
.. _industries/headhunter/additional-apps:

Additional apps
===============

Client payment follow-up and the agency’s internal documents can be managed alongside recruitment
assignments:

* Use the **Accounting** app to manage client reminders, vendor payments, bank synchronization, and
  reporting.
* Use the **Documents** app to organize internal files and client documents used during assignments.
* Use the **Sign** app to extend electronic-signature workflows to customer and agency agreements.

For further training, explore `Odoo Tutorials
<https://www.odoo.com/slides/tag/odoo-tutorials-9?prevent_redirect=True>`__.

:doc:`Accounting <../../applications/finance/accounting>`

:doc:`Documents <../../applications/productivity/documents>`

:doc:`Request agreement signatures <../../applications/productivity/sign/request_signatures>`

.. note::
   `Contact Odoo <https://www.odoo.com/contactus>`__ to discuss the setup or request a
   demonstration.
