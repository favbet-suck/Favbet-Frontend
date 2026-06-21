import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES } from '../../../../constants/formComponents';

export const CARD_HOLDER_NAME_FORM_COMPONENT = {
  type: PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.CARD_HOLDER_NAME,
  name: 'cardHolderName',
  label: 'web.balance.label.cardholder',
  placeholder: 'web.balance.placeholder.cardholder',
  'data-role': 'cardholder-input',
  validationTypes: [
    {
      type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
      parameters: [
        /^[a-zA-Z\s'`\-]+$/,
        'web.balance.regexp.validator.cardholder'
      ]
    },
    FORM_VALIDATION_TYPES.REQUIRED,
    {
      type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
      parameters: [32]
    }
  ]
};
