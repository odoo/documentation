=========
Documents
=========

**Odoo Documents** allows you to store, view, and manage files within Odoo.

Folders and documents are organized into sections accessible from the tree on the left. The
following sections are available:

- :guilabel:`All`: displays all folders and files the user has access to.
- :icon:`fa-building` :guilabel:`Company`: contains folders and files shared across the company.
  Access is determined by the :ref:`access rights <documents/access-rights>` defined for the folder
  and file.
- :icon:`fa-hdd-o` :guilabel:`My Drive`: the user's personal workspace for organizing and accessing
  files and folders they own or have uploaded.
- :icon:`fa-users` :guilabel:`Shared with me`: includes files that have been shared with the user
  but are not part of any parent folder they have access to.
- :icon:`fa-clock-o` :guilabel:`Recent`: shows recently modified files the user has permission
  to view or edit.
- :icon:`fa-trash` :guilabel:`Trash`: stores :ref:`deleted files and folders <documents/deletion-delay>`.

Click a section in the tree to view its contents. Select a folder to open it, :ref:`manage it
<documents/folders>`, and access its files.

Click a file to open it and :ref:`take available actions <documents/documents>`. To close the file,
press **Esc** or click the :icon:`fa-remove` (:guilabel:`close`) icon. You can also drag and drop a
file or folder to move it to another folder or section.

.. tip::
   - Use the :ref:`search bar <search/values>` to quickly find specific items.
   - The :doc:`chatter <discuss/chatter>` tracks changes to folders and files and allows
     communication with internal users and external contacts. Open the :ref:`Details panel
     <documents/details-panel>` to access it.

.. seealso::
   :doc:`Sign documentation <sign>`

Configuration
=============

.. _documents/deletion-delay:

Deletion delay
--------------

By default, items moved to the trash remain there for 30 days before being permanently deleted. To
adjust this delay, go to :menuselection:`Documents --> Configuration --> Settings` and edit the
:guilabel:`Deletion delay (days)` field.

.. note::
   - When file centralization is enabled for an app, deleting the attachment from the record or
     deleting the record itself moves its associated attachment to the :guilabel:`Trash` in the
     Documents app. It does not affect attachments added before file centralization was enabled.
   - Deleting a file from the folder or subfolder of the Documents app does not affect the
     associated record.

.. important::
   Deleting a file from the :guilabel:`Trash` also deletes the corresponding document from the
   record's chatter.

.. _documents/file-centralization:

File centralization
-------------------

File centralization automatically organizes all files associated with a specific app into dedicated
folders. It is enabled by default for each app upon installation. To disable file centralization,
modify the default folder, or configure the tags to be added to the app-specific files, go to
:menuselection:`Documents --> Configuration --> Settings`, and edit the relevant setting under the
:guilabel:`File Centralization` section.

.. tip::
   - File centralization cannot be disabled for :guilabel:`Accounting` documents. A sub-folder is
     automatically created for each journal type (e.g., Sales, Purchase, Bank, etc.), and the
     journal name is added as a tag on each document.
     To edit the list of journals to synchronize and define their corresponding folders and tags.In
     the settings of the Documents app, click :guilabel:`Journals` under the
     :guilabel:`Accounting` section.
   - For :guilabel:`Human Resources` files,  file centralization automatically creates a subfolder
     for each employee and assigns tags to documents based on their type (e.g.,
     :guilabel:`Contracts`, :guilabel:`Payslips`, etc.). Additional :guilabel:`Employee Subfolders`
     can be created for each employee by entering the desired folder names in the
     :guilabel:`Employee subfolders` field. To create multiple employee subfolders at once,
     separate eache folder name with a comma.

.. note::
   Changing the folder or tags only affects new files. Existing files remain unchanged.

.. _documents/folders:

Folders
=======

You can organize files in folders available in the :icon:`fa-building` :guilabel:`Company` or
:icon:`fa-hdd-o` :guilabel:`My Drive` sections.

To create a folder, select the desired section in the tree, click :guilabel:`New`, and select
:guilabel:`Folder`. In the pop-up, enter the folder's :guilabel:`Name` and click :guilabel:`Save`.
To create a sub-folder, select the parent folder first, then follow the same steps.

.. note::
   - Folders created without selecting any section in the tree are found in the :guilabel:`My Drive`
     section.
   - Some folders and sub-folders are created automatically based on the :ref:`file centralization
     settings <documents/file-centralization>`.

To manage a folder or sub-folder:

Click the folder or subfolder, and below the name of the view, click the
:icon:`fa-ellipsis-v` :guilabel:`vertical ellipsis` icon. The following options are available:

- :icon:`fa-downlaod` :guilabel:`Export`: Export the documents from the selected folder in an excel
  file, excluding the subfolders and their content.
- :guilabel:`Action`: Define the server action(s) available as
  button(s) for the files in the folder. Click an action to add or remove it. Click
  :guilabel:`Edit Actions` to :ref:`create a new one <reference/actions/server>`.
- :guilabel:`Automations`: Create :doc:`automation rules
  </applications/studio/automated_actions>`.
- :guilabel:`AI Auto-sort`: Use Odoo AI to automatically organize the files in the folder and
  trigger actions based on the provided AI prompt. Add the corresponding actions for your prompt in
  the lower section of the popup. This option requires the **Odoo AI** app to be installed.
- :guilabel:`Spreadsheet`.
- :guilabel:`Dashboard`.
- :guilabel:`Knowledge`.

  .. important::
     Setting up automation rules requires activating :doc:`/applications/studio`, which may impact
     your `pricing plan <https://www.odoo.com/pricing>`_.


Select the folder or sub-folder and click the :icon:`fa-ellipsis-v` (:guilabel:`vertical ellipsis`)
icon, or right-click them. The following options are available in the menu:

- :guilabel:`New Folder`: Create a new folder or sub-folder
- :guilabel:`Download`: Download the folder as a .zip file, including its files
  and sub-folders.
- :icon:`fa-share-alt` :guilabel:`Share`: :ref:`Share the folder and manage its access rights
  <documents/access-rights>`.
- :guilabel:`Rename`: Modify the folder's name.
- :guilabel:`Move`: Move a folder to another section or to another folder.
- :guilabel:`Duplicate`: Duplicate a folder in a desired section or folder.
- :icon:`fa-star-o` :guilabel:`Add star`: Mark a folder as a favorite for quicker access. This
  setting is user-specific and does not affect other users' workspaces. You can then use the
  :ref:`Starred filter <search/favorites>` to navigate to your favorite folders quickly.
- :guilabel:`Create shortcut`: Create a shortcut of the selected folder in another section or
  folder.
- :icon:`fa-paperclip`:guilabel:`Copy link`: to use the link and access the folder depending on its
  :ref:`access rights <documents/access-rights>`.
- :guilabel:`Search in Folder`: To search into the folder and its content
- :icon:`fa-trash` :guilabel:`Trash`: Move the folder and its content to :ref:`Trash
  <documents/deletion-delay>`.

.. tip::
   Switch to the list view to:

   - Manage multiple folders at once.
   - :icon:`fa-upload` :guilabel:`Export` or :icon:`oi-view-list` :guilabel:`Insert in spreadsheet`
     one or multiple folders.
   - Quickly perform actions on subfolders and files by hovering over the corresponding line and
     clicking the relevant icon that appears at the end of the line, such as:

     - :icon:`fa-search` :guilabel:`Search in Folder`,
     - :icon:`fa-share-alt` :guilabel:`Share`
     - :icon:`fa-download` :guilabel:`Download`,
     - :icon:`fa-pencil` :guilabel:`Rename`,
     - :icon:`fa-info-circle` :guilabel:`Details`,
     - :icon:`fa-sign-in` :guilabel:`Go inside` to enter a folder or subfolder.

.. _documents/documents:

Files
=====

To upload a file, select the desired folder in the tree, click :guilabel:`New`, and select
:icon:`fa-upload` :guilabel:`Upload`.

.. tip::
   - On Odoo Online and Odoo.Sh databases, each uploaded file must not exceed 64MB.
   - You can also drag and drop a file from your computer to the desired folder within the Documents
     app.

.. note::
   Files uploaded without selecting a specific section, folder or subfolder automatically goes to
   the :guilabel:`My Drive` folder.

URL links
---------

To make a link accessible from a folder:

- Click :guilabel:`New`, then click :guilabel:`Link`.
- Enter the :guilabel:`URL`.
- Add a :guilabel:`Name`.
- Select the appropriate :guilabel:`Folder`.

.. note::

   If a folder was selected before clicking :guilabel:`New`, the folder is automatically selected
   in the :guilabel:`Add Url` pop-up window.

.. _documents/spreadsheet:

Spreadsheets
------------

To create a spreadsheet, click :guilabel:`New` and select :guilabel:`Spreadsheet`.

.. seealso::
   :doc:`Spreadsheet documentation <spreadsheet>`

Managing files
--------------

Several buttons are available in the top bar when opening a file:

- :guilabel:`AI` button: `Ask AI`
- The :icon:`fa-cog` :guilabel:`Actions` menu, which includes the options described below
- :guilabel:`Sort With AI`
- :guilabel:`Download`
- :guilabel:`Share`: to :ref:`share the file and manage its access rights <documents/access-rights>`
- :guilabel:`More`: shows any :ref:`buttons defined for the folder <documents/folders>`

The following options are available in the :icon:`fa-cog` :guilabel:`Actions` menu:

- :guilabel:`Rename`
- :guilabel:`Move`: Move the file to another folder. In the popup, select or create the destination
  folder, then click :guilabel:`Move to` *destination folder's name*.
- :guilabel:`Duplicate`: Create a copy of the file. In the popup, select or
  create the destination folder, then click :guilabel:`Duplicate in` *destination folder's name*.
- :icon:`fa-star-o` :guilabel:`Add star`: Mark a file as a favorite for quicker access
- :guilabel:`Create shortcut`: A shortcut is a pointer to a file,
  allowing access from multiple folders without duplicating the file. In the popup, select or
  create the destination folder, then click :guilabel:`Create a shortcut in` *destination
  folder's name*.
- :icon:`fa-link` :guilabel:`Copy Links`: Copy the file's URL for sharing. Access is controlled
  based on the file's :ref:`access rights <documents/access-rights>`.
- :guilabel:`Split PDF`: :ref:`Split a PDF file <documents/pdfs>`.
- :guilabel:`Manage versions`: View all versions of the file in upload order,
  download a specific version, or upload a new one as needed.
- :guilabel:`Lock`: Protect the file from any modifications.
- :icon:`fa-trash` :guilabel:`Trash`: Move the file to the :ref:`trash
  <documents/deletion-delay>`.

.. tip::
   - Right-click on a file to access the :guilabel:`Action` menu.
   - Use folder-specific :ref:`email aliases <documents/email-aliases>` to automatically
     save files sent to the alias into the corresponding folder.
   - Switch to the list view to:

     - Manage multiple files at once.
     - :icon:`fa-upload` :guilabel:`Export` or :icon:`oi-view-list` :guilabel:`Insert in spreadsheet`
       one or multiple files.
     - Quickly perform actions such as :guilabel:`Share`, :guilabel:`Download`, :guilabel:`Rename`,
       etc. Hover over a file line and click the corresponding icon at the end of the line to
       perform the desired action.
   - Click the :icon:`fa-info-circle` :guilabel:`Info & tags` icon to view the file's
     :ref:`details <documents/details-panel>` and chatter.

.. _documents/pdfs:

Splitting and merging PDFs
--------------------------

To divide a PDF into individual or groups of pages, open the PDF, click the :icon:`fa-cog`
:guilabel:`Actions` button, and select :guilabel:`Split PDF`. Click the :icon:`fa-scissors`
(:guilabel:`scissors`) icon between pages to remove a split if needed, then
click :guilabel:`Split` to confirm.

.. image:: documents/split-pdf.png
   :alt: Split a PDF

To merge PDF files, follow these steps:

#. Navigate to the folder containing the files you want to merge.
#. Hold down **Ctrl** and click the relevant files.
#. Click the :icon:`fa-cog` :guilabel:`Actions` button and select :guilabel:`Merge PDFs`.
#. If needed, click :guilabel:`Add file` to browse and select a PDF file from your computer.
#. Click the :icon:`fa-scissors` (:guilabel:`scissors`) icon between the files.
#. Click :guilabel:`Split` to merge them.

.. note::
   - The original PDFs are replaced by the merged version.
   - Spreadsheets and images can not be merged.

.. tip::

   - Press **Shift + S**  or **Ctrl + A** to select all the pages then press **Ctrl + S** to add or
     remove all splits between pages.
   - To delete a specific page, select the page, then click the :icon:`fa-trash` (:guilabel:`trash`)
     icon to :guilabel:`Delete` the page.

.. _documents/request:

Requesting files
----------------

Request files from users as a reminder for them to upload specific files. To do so, follow these
steps:

#. Click :guilabel:`New` and select :guilabel:`Request`.
#. Enter a :guilabel:`Document Name` and select the contact to request it from in the
   :guilabel:`Request To` field.
#. If needed, set a :guilabel:`Due Date In`, edit the :guilabel:`Folder` where the file should be
   added, add :guilabel:`Tags`, and write a :guilabel:`Message`.
#. Click :guilabel:`Request`.

A placeholder for the missing file is created in the selected folder. Once the file is available,
click the placeholder to upload it.

.. tip::
   You can also request a document from the :ref:`list of scheduled activities <activities/all>`.

To see the list of all requested files, switch to the :guilabel:`Activity` view of the Documents app
and go to the :guilabel:`Document` column. Click a requested file to view its details:

- Upload a file using the :icon:`fa-upload` (:guilabel:`upload`) button.
- Edit the activity using the :icon:`fa-pencil` (:guilabel:`edit`) button.

.. image:: documents/request-activity.png
   :alt: Activity view

.. _documents/details-panel:

Details panel
=============

to view a folder's or a file's information, first click the :icon:`fa-info-circle`
(:guilabel:`Info & Tags`) icon in the upper-right corner next to the view icons, then click the
folder or the file.

The details panel allows the following:

- Change the file's or the folder's name.
- View the file's or folder's size and the folder's item count.
- Change the file's or folder's owner and contact. By default, the person who creates a file or
  folder is set as its owner and granted full access rights to it. To change it, select the
  required user from the dropdown list. The contact is a person who only has :guilabel:`Viewer`
  :ref:`access rights <documents/access-rights>` to the file or folder, e.g., an existing supplier
  in the database.
- Access the :doc:`chatter </applications/essentials/activities>` of the file or the folder.

To close the details panel, click the :icon:`fa-remove` (:guilabel:`remove`) button in the
upper-right corner.

  .. note::
     To view a file from their user profile, a user must be set as the contact and have at least
     :guilabel:`Viewer` :ref:`access <documents/access-rights>`.

.. _documents/email-aliases:

Email aliases
-------------

You can use an email alias to automatically save files sent to the email alias into a specific
folder. To set up an email alias for a folder, follow these steps:

#. Make sure a :ref:`custom alias domain <email-inbound-custom-domain>` is configured in the
   :guilabel:`General Settings`.
#. Select the folder where files should be saved.
#. Click the :icon:`fa-info-circle` (:guilabel:`Info & Tags`) in the upper-right corner next to the
   view icons.
#. In the details panel, enter the desired email alias.
#. Optionally, specify an :guilabel:`Activity type` and assignee to create an :doc:`activity
   </applications/essentials/activities>` when a file is received via the alias.
#. Optionally, select the :ref:`Tags <documents/tags>` to automatically apply to the files
   created through the alias.

.. note::
   Emails sent to the alias without attachments are converted into files, using the email subject as
   the file name, or the name and email address of the sender if there is no subject.

.. seealso::
   :doc:`/applications/general/email_communication/email_servers_inbound`

.. _documents/tags:

Tags
----

Tags help organize and categorize files, making it easier to search and filter them.
To configure tags for files, go to :menuselection:`Documents --> Configuration --> Tags`. Click
:guilabel:`New` to create a new tag. Enter the :guilabel:`Tag Name`, select a :guilabel:`Color`.

To add tags to a file, click the :icon:`fa-info-circle` :guilabel:`Info & Tags` icon, then open the
file. In the details panel, select a tag from the :guilabel:`Tags` dropdown menu (identifiable by
its placeholder :guilabel:`Add tags`).

.. note::
  :ref:`Alias tags <documents/email-aliases>` can also be used to automatically apply tags to
  files created through the alias.

Linked records
--------------

To link the file to a specific record, click :icon:`fa-info-circle` :guilabel:`Info & Tags` icon,
then open the file, then select the appropriate model from the :guilabel:`Linked to` dropdown menu
(identifiable by its placeholder :guilabel:`No linked model`), then select the desired record.

.. note::
   If :ref:`file centralization <documents/file-centralization>` is enabled for a specific app,
   adding a file to the Documents app by uploading an attachment automatically adds the
   corresponding record in the :guilabel:`Linked to field` of the file.

.. _documents/access-rights:

Access rights to shared links
=============================

.. note::
   You can only share folders and files and edit their access rights if you have editing rights.

Access rights can be set on:

- Folders: Hover over the folder, click the :icon:`fa-ellipsis-v` (:guilabel:`vertical ellipsis`)
  icon next to the name of the folder, and select :guilabel:`Share`.
- Files: Open the file and click :guilabel:`Share` in the top bar.

.. tip::
   Switch to the list view to share or manage the access rights of multiple filers or folders at
   once by selecting multiple files or folders and clicking the :icon:`fa-share` :guilabel:`Share`
   icon when hovering over a line.

To grant access to specific users or contacts, follow these steps:

#. In the :icon:`fa-user-plus` (:guilabel:`Add People`) field, select the users or contacts you
   want to grant access to from the dropdown menu or enter their email address.
#. Or, select :guilabel:`Add Groups` and select the groups you want to grant access to from the
   dropdown menu in the :icon:`fa-user-plus` (:guilabel:`Add Groups`) field.



#. Set the :guilabel:`Role` field to :guilabel:`Viewer` or :guilabel:`Editor`.
#. Click :guilabel:`Share`.
#. If desired, toggle the :guilabel:`Notify` switch off to avoid sending a notification email.
#. Click :guilabel:`Share` and grant access (with or without a notification) or :guilabel:`Copy
   Links` to copy the sharing link to the clipboard.
#. Click :guilabel:`Done`.

.. tip::
   To remove a permission or set an expiration date for it, hover the mouse over the relevant
   contact and click the :icon:`fa-remove` (:guilabel:`remove`) or :icon:`fa-calendar`
   (:guilabel:`calendar`) button, respectively.

   .. image:: documents/remove-permission.png
      :alt: Hover the mouse over a permission to reveal the buttons.

To configure :guilabel:`General access` for :guilabel:`Internal users` or :guilabel:`Access through
link` for external user, select:

- :guilabel:`Viewer` to let the user view the file or the folder,
- :guilabel:`Editor` to let the user view and edit the folder, or,
- :guilabel:`None` to completely restrict access.

In the :guilabel:`Discoverable` field, select :guilabel:`Yes` or :guilabel:`No`, depending on
whether you want the file to be accessible to external users or hidden from them when they access
other shared files in the same folder.

- :guilabel:`Yes`: The file is discoverable. This means that when an external user accesses a shared
  link to another file in the same folder, this file can also appear in the shared folder's contents.

- :guilabel:`No` : The file is not discoverable. This means that when an external user accesses a
  shared link to another file in the same folder, this specific file remains hidden and is not
  displayed in the shared contents.

:guilabel:`Save` to apply the changes, then :guilabel:`Copy Links` to copy the sharing link to the
clipboard.

.. note::
   - Each folder and file has its own access rights, which are automatically applied when its link
     is shared. When a folder is shared via a link, recipients are redirected to a dedicated portal
     where they can view the folder, its sub-folders and files they have permission to access.
     Items with restricted access are not visible to recipients.

   - :doc:`Portal users </applications/general/users/user_portals>` can access folders and files
     they have permission to view or edit through their customer portal by signing in and clicking
     the :guilabel:`Documents` card.

Managing files across apps
==========================

You can save files to the Documents apps or attach existing files in the Documents app, from any
record.

- To save an attachment to the Documents app, hover over an attachment in the record's chatter
  and click the folder icon to :guilabel:`Add to Documents`.

- To attach a file to a record's chatter from the Documents app, click the
  :guilabel:`Add from Documents` icon, select the desired file by click on its name, and click
  :guilabel:`Add as attachment(s)` to add the raw file, or :guilabel:`Add as link(s)` to insert a
  link to the file (and preserve the document's :ref:`access rights <documents/access-rights>`).

- To insert a file from Documents app into the :doc:`Odoo rich-text editor
  </applications/essentials/html_editor>`, open the full composer, type `/file`, then select the
  desired file, and click :guilabel:`Add link(s)` to insert a link to the file (and preserve the
  document's :ref:`access rights <documents/access-rights>`).

.. _documents/file-digitization:

File digitization with AI
=========================

Files available in the :guilabel:`Finance` folder can be digitized. Click the file, click the
:guilabel:`Vendor Bill`, :guilabel:`Vendor Refund`, :guilabel:`Customer Invoice` or
:guilabel:`Customer Credit Note` smart button, depending on the journal type of the document.

.. seealso::
   :doc:`AI-powered document digitization <../finance/accounting/vendor_bills/invoice_digitization>`
