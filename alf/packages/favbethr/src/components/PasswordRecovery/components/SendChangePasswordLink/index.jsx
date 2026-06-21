import { SendCodeToEmail } from '@namespace/auth';
import { FORM_VALIDATION_TYPES } from '@namespace/forms';

const EMAIL_FORMAT_RE = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+$/;

export const SendChangePasswordLink = (props) => {
  return (
    <SendCodeToEmail
      {...props}
      isClearErrorsOnChange={true}
      validationTypes={[
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [EMAIL_FORMAT_RE, 'register.error.emailvalidation']
        }
      ]}
    />
  );
};
