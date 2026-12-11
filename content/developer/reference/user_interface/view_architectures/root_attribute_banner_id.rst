.. attribute:: banner_id
   :noindex:

   The ID of the :ref:`banner view <reference/view_architectures/banner>` displayed above the
   renderer of the view (key figures, shortcuts to filters...). The banner is a standalone view
   record, so the same banner can be shared by several views of the same model.

   .. example::
      .. code-block:: xml

         <list banner_id="%(my_module.my_model_banner)d">
             <field name="name"/>
         </list>

   :requirement: Optional
   :type: int (view id)
   :default: `''`
