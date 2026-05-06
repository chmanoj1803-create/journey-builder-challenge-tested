import type { BlueprintGraph } from '../types/graph';

const commonForm = {
  name: 'Customer Intake Form',
  description: 'Reusable customer onboarding form',
  is_reusable: false,
  field_schema: {
    type: 'object',
    properties: {
      button: { avantos_type: 'button', title: 'Button', type: 'object' },
      dynamic_checkbox_group: {
        avantos_type: 'checkbox-group',
        items: { enum: ['foo', 'bar', 'foobar'], type: 'string' },
        type: 'array',
        uniqueItems: true
      },
      dynamic_object: { avantos_type: 'object-enum', title: 'Dynamic Object', type: 'object' },
      email: { avantos_type: 'short-text', format: 'email', title: 'Email', type: 'string' },
      id: { avantos_type: 'short-text', title: 'ID', type: 'string' },
      multi_select: {
        avantos_type: 'multi-select',
        items: { enum: ['foo', 'bar', 'foobar'], type: 'string' },
        type: 'array',
        uniqueItems: true
      },
      name: { avantos_type: 'short-text', title: 'Name', type: 'string' },
      notes: { avantos_type: 'multi-line-text', title: 'Notes', type: 'string' }
    },
    required: ['id', 'name', 'email']
  }
};

export const fallbackGraph: BlueprintGraph = {
  id: 'bp_01jk766tckfwx84xjcxazggzyc',
  name: 'Onboard Customer 0',
  description: 'Automated test action',
  nodes: [
    {
      id: 'form-47c61d17-62b0-4c42-8ca2-0eff641c9d88',
      type: 'form',
      position: { x: 120, y: 260 },
      data: {
        id: 'bp_c_form_a',
        component_key: 'form-47c61d17-62b0-4c42-8ca2-0eff641c9d88',
        component_type: 'form',
        component_id: 'f_common_customer',
        name: 'Form A',
        prerequisites: [],
        input_mapping: {}
      }
    },
    {
      id: 'form-a4750667-d774-40fb-9b0a-44f8539ff6c4',
      type: 'form',
      position: { x: 430, y: 150 },
      data: {
        id: 'bp_c_form_b',
        component_key: 'form-a4750667-d774-40fb-9b0a-44f8539ff6c4',
        component_type: 'form',
        component_id: 'f_common_business',
        name: 'Form B',
        prerequisites: ['form-47c61d17-62b0-4c42-8ca2-0eff641c9d88'],
        input_mapping: {}
      }
    },
    {
      id: 'form-7c26f280-7bff-40e3-b9a5-0533136f52c3',
      type: 'form',
      position: { x: 430, y: 370 },
      data: {
        id: 'bp_c_form_c',
        component_key: 'form-7c26f280-7bff-40e3-b9a5-0533136f52c3',
        component_type: 'form',
        component_id: 'f_common_verification',
        name: 'Form C',
        prerequisites: ['form-47c61d17-62b0-4c42-8ca2-0eff641c9d88'],
        input_mapping: {}
      }
    },
    {
      id: 'form-0f58384c-4966-4ce6-9ec2-40b96d61f745',
      type: 'form',
      position: { x: 760, y: 150 },
      data: {
        id: 'bp_c_form_d',
        component_key: 'form-0f58384c-4966-4ce6-9ec2-40b96d61f745',
        component_type: 'form',
        component_id: 'f_common_customer',
        name: 'Form D',
        prerequisites: ['form-a4750667-d774-40fb-9b0a-44f8539ff6c4'],
        input_mapping: {}
      }
    },
    {
      id: 'form-e15d42df-c7c0-4819-9391-53730e6d47b3',
      type: 'form',
      position: { x: 760, y: 370 },
      data: {
        id: 'bp_c_form_e',
        component_key: 'form-e15d42df-c7c0-4819-9391-53730e6d47b3',
        component_type: 'form',
        component_id: 'f_common_verification',
        name: 'Form E',
        prerequisites: ['form-7c26f280-7bff-40e3-b9a5-0533136f52c3'],
        input_mapping: {}
      }
    },
    {
      id: 'form-bad163fd-09bd-4710-ad80-245f31b797d5',
      type: 'form',
      position: { x: 1080, y: 260 },
      data: {
        id: 'bp_c_form_f',
        component_key: 'form-bad163fd-09bd-4710-ad80-245f31b797d5',
        component_type: 'form',
        component_id: 'f_common_customer',
        name: 'Form F',
        prerequisites: [
          'form-0f58384c-4966-4ce6-9ec2-40b96d61f745',
          'form-e15d42df-c7c0-4819-9391-53730e6d47b3'
        ],
        input_mapping: {}
      }
    }
  ],
  edges: [
    { source: 'form-47c61d17-62b0-4c42-8ca2-0eff641c9d88', target: 'form-a4750667-d774-40fb-9b0a-44f8539ff6c4' },
    { source: 'form-47c61d17-62b0-4c42-8ca2-0eff641c9d88', target: 'form-7c26f280-7bff-40e3-b9a5-0533136f52c3' },
    { source: 'form-a4750667-d774-40fb-9b0a-44f8539ff6c4', target: 'form-0f58384c-4966-4ce6-9ec2-40b96d61f745' },
    { source: 'form-7c26f280-7bff-40e3-b9a5-0533136f52c3', target: 'form-e15d42df-c7c0-4819-9391-53730e6d47b3' },
    { source: 'form-0f58384c-4966-4ce6-9ec2-40b96d61f745', target: 'form-bad163fd-09bd-4710-ad80-245f31b797d5' },
    { source: 'form-e15d42df-c7c0-4819-9391-53730e6d47b3', target: 'form-bad163fd-09bd-4710-ad80-245f31b797d5' }
  ],
  forms: [
    { id: 'f_common_customer', ...commonForm },
    { id: 'f_common_business', ...commonForm, name: 'Business Details Form' },
    { id: 'f_common_verification', ...commonForm, name: 'Verification Form' }
  ]
};
