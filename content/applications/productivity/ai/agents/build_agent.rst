.. meta::
   :description: Odoo AI agents can configure themselves with the self-update tool. Learn how to
                 describe a task in natural language, approve the instructions, skills, and triggers
                 the agent proposes, and test and monitor the agent.

===========================
Build a self-updating agent
===========================

.. |AI| replace:: :abbr:`AI (artificial intelligence)`
.. |IAP| replace:: :abbr:`IAP (In-app purchases)`

Odoo |AI| agents can configure themselves using the *self-update* tool. When given a task in natural
language, an agent can generate its own instructions, request the skills and tools it needs, and
propose triggers to automate its execution.

The self-update tool is available by default on newly created agents.

.. note::
    Although the agent can propose configuration changes, each change **must** be approved before it
    is applied.

Configuration
=============

An agent's configuration consists of the following building blocks:

.. list-table::
   :header-rows: 1
   :widths: 20 45 35

   * - Building block
     - Description
     - Self-update behavior
   * - **Instructions**
     - Defines the agent's role, responsibilities, and expected behavior, including its audience and
       response style.
     - Generates instructions based on the task description.
   * - **Sources**
     - Provides information the agent can use, such as web pages, Knowledge articles, documents, and
       links.
     - Sources can be added manually as needed.
   * - **Skills and tools**
     - Defines the actions the agent can perform, such as creating records.
     - Requests the skills and permissions required to perform the task.
   * - **Triggers**
     - Defines when the agent runs automatically, such as on a schedule or following an automated
       action.
     - Proposes triggers based on the task description.

.. important::
   Before configuring an agent, prepare a description of its intended task. Include the expected
   behavior, execution frequency, desired results, and any required information or fields.

Create an agent using self-update
=================================

#. Navigate to the **AI** app and :ref:`create a new agent <ai/create-agent>`. The agent is created
   with a detault name and without instructions, skills, sources, or triggers. The self-update tool
   is available by default.
#. In the agent's chat, describe the task the agent is designed to complete. Include the objective,
   execution frequency, and any requirements for the results.

   .. example::
      To create an agent that identifies potential customers for custom office furniture, the
      instructions may include the following:

      *Run every Monday morning. Search the web for businesses in the United States that are
      opening, relocating, expanding or renovating a space, such as offices, hotels, restaurants,
      retail stores and coworking spaces. Also include interior design firms, architects and
      commercial contractors that are working on these projects. Prioritize projects announced in
      the last three months. Create up to five opportunities per run, and skip any company already
      in the CRM. For each opportunity, include the company name, website, city, the project (for
      example, a new headquarters or a hotel renovation), a contact name, if available, an email
      address or phone number, and one sentence about the furniture or services they're likely to
      need.*

#. Answer any clarifying questions from the agent. The agent may request additional information to
   determine how to configure the task. For example, specify the maximum number of opportunities it
   should create per run.
#. Review the proposed self-update. Based on the task description, the agent may propose
   configuration changes, which can include:

   - A name and description.
   - Instructions describing how to perform the task.
   - Skills and tools required to execute the task, such as permission to create new records.

#. Review the proposed changes and approve them to apply the configuration. Changes are **not**
   applied without approval.
#. Review the agent's configuration. Open the agent to verify its name, description, instructions,
   and selected skills. Edit any settings as needed.
#. Review and approve the proposed trigger. If the task requires automatic execution, the agent can
   propose a trigger.
#. :ref:`Test <ai/agents/build_agent/test>` the agent. If prompted, run the automation immediately
   to verify its behavior without waiting for the next scheduled execution.

.. _ai/agents/build_agent/test:

Test and monitor an agent
=========================

After configuring the agent, verify that it performs the task as expected and monitor its subsequent
executions.

#. Review triggered conversations. In the agent's chat, use the conversation switcher to view
   conversations initiated by triggers separately from manually started conversations. Triggered
   conversations are initiated by OdooBot using the description configured in the automated action.
#. Allow time for execution. Tasks involving web searches can take time to complete, as the agent
   must browse relevant pages and check for existing records.
#. Verify created records. Check the relevant application, such as CRM, to confirm that the agent
   created the expected records and included the required contact information.
#. Monitor configuration changes and activity. Agents operate using the access rights of the user
   executing them. Changes made by an agent are reflected in the corresponding tracked fields,
   allowing administrators to review what changed and when.

Best practices
==============

- **Schedule** long-running tasks. Tasks involving web searches or other time-consuming operations
  are better suited to scheduled actions than interactive conversations.
- **Provide** specific instructions. Include execution frequency, the maximum number of results, and
  any required fields or conditions. The agent uses this information to generate its instructions.
- **Start** a new conversation for unrelated tasks. Separate conversations help keep task-specific
  context organized.
- **Use** pre-approval cautiously. The chat menu includes an option to pre-approve operations. Only
  enable it for tasks and instructions that have been thoroughly reviewed and tested.
- **Consider** access rights. Agents cannot access information or perform actions beyond the
  permissions of the user executing them.
