import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import { withPlusPrefix } from '../../../../utils/phoneFormField';

const getRegPhoneValidationTypes = ({ loading } = {}) => {
  const result = [];

  if (!loading) {
    result.push({
      type: FORM_VALIDATION_TYPES.PHONE_NUMBER,
      parameters: [
        'validators.phoneNumberFormatValidator',
        (value) => withPlusPrefix(value.number)
      ]
    });
  }

  return result;
};

export default getRegPhoneValidationTypes;
