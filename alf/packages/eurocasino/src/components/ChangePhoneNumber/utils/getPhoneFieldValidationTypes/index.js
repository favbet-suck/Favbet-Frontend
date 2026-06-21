import { FORM_VALIDATION_TYPES } from '@namespace/forms';

const getPhoneFielfValidationTypes = (countryId) =>
  countryId === 'RO'
    ? [
        {
          type: FORM_VALIDATION_TYPES.MIN_LENGTH_AND_CHECKPHONE_VALIDATOR,
          parameters: [3, 'validators.requiredValidator', (v) => v.number]
        }
      ]
    : [FORM_VALIDATION_TYPES.PHONE_ONLY_NUMBER];

export default getPhoneFielfValidationTypes;
