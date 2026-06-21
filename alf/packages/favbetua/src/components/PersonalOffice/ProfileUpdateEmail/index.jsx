import { Box } from '@alf/uikit';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import {
  EMAIL_FORMAT_VALIDATOR,
  emailFormatValidator
} from '../../../validators/checkEmail';
import { NewEmail } from './components/NewEmail';

import styles from './index.module.css';

export const ProfileUpdateEmail = () => {
  const formMethods = useFormMethods({ defaultValues: { email: '' } });

  const email = formMethods.watch('email');

  return (
    <Box padding="ms">
      <FormBuilder
        formMethods={formMethods}
        className={styles.formBuilder}
        validationMap={{ EMAIL_FORMAT_VALIDATOR: emailFormatValidator }}
      >
        <NewEmail
          email={email}
          hasFormComponent={true}
          validationTypes={[EMAIL_FORMAT_VALIDATOR]}
        />
      </FormBuilder>
    </Box>
  );
};
