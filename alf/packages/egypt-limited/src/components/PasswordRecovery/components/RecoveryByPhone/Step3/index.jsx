import { useCallback } from 'react';
import { Box } from '@alf/uikit';
import { CancelButton } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { passwordRecoverySet, setNewPassword } from '@namespace/user';
import { getPasswordRulesList } from '../../../../../constants/forms';

import styles from './index.module.css';

const defaultValues = {
  newPassword: '',
  repeatNewPassword: ''
};

const ERROR_CODES_TO_KEYS_MAP = {
  pds_1805: 'web.forgotpassword.phone.errorwrongcode',
  pds_1807: 'pds_1807',
  'pds_-24': 'pds_-24'
};

export const Step3 = ({ onGoFirst, onStepError, onStepSuccess }) => {
  const { t } = useI18n();
  const formMethods = useFormMethods({ defaultValues });
  const formData = useStepperCtxStore('formData');
  const { errorNotification, successNotification } = useNotifications();
  const { push } = useHistory();
  const { login } = useGeneralRoutes();

  const handleSubmit = useCallback(
    async ({ newPassword }) => {
      if (formData.token) {
        const [error] = await asyncAttempt(setNewPassword, {
          token: formData.token,
          password: newPassword
        });

        if (error) {
          const pds = 'pds_-';
          const errorCode = error.errorCode?.startsWith(pds)
            ? error.errorCode.replace(pds, '')
            : error.errorCode;
          onStepError({
            errorCode: Math.abs(errorCode)
          });
          return;
        }

        onStepSuccess();
        return;
      }

      const [error] = await asyncAttempt(passwordRecoverySet, {
        password: newPassword,
        code: formData.code
      });

      const errorCode = error?.errorCode;

      if (error) {
        if (errorCode === 'pds_1805') {
          onStepError({
            errorCode: `${errorCode}:password`,
            error: true
          });

          return;
        }

        const defaultErrorKey = 'web.forgotpassword.phone.errorinternal';
        const errorKey = ERROR_CODES_TO_KEYS_MAP[errorCode] ?? defaultErrorKey;

        errorNotification(t(errorKey));

        return;
      }

      onStepSuccess();
    },
    [
      errorNotification,
      formData.code,
      formData.token,
      login,
      onStepError,
      onStepSuccess,
      push,
      successNotification,
      t
    ]
  );

  const passwordRulesList = getPasswordRulesList();

  const components = [
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'newPassword',
      label: 'personalOffice.profile.changePassword.newPassword',
      placeholder:
        'personalOffice.profile.changePassword.newPasswordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: passwordRulesList,
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      isOnChangeValidation: true,
      showRulesOnChange: true,
      size: 'm',
      'data-role': 'change-password-new-password'
    },
    {
      type: FORM_COMPONENTS_TYPES.REPEAT_PASSWORD,
      inputType: 'password',
      name: 'repeatNewPassword',
      compareTo: 'newPassword',
      label: 'personalOffice.profile.changePassword.repeatPassword',
      placeholder:
        'personalOffice.profile.changePassword.repeatPasswordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      size: 'm',
      isOnChangeValidation: true,
      'data-role': 'change-password-repeat-password'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      size: 'l',
      value: 'personalOffice.profile.changePassword.save'
    }
  ];

  return (
    <Box
      direction="column"
      align="center"
      padding="0"
      top="m"
      gap="ms"
      className={styles.step}
    >
      <FormBuilder
        components={components}
        onSubmit={handleSubmit}
        formMethods={formMethods}
        wrapperClassName={styles.form}
      />
      <CancelButton
        className={styles.backButton}
        onCancel={onGoFirst}
        label={t('web.forgotpassword.phone.buttoncancel')}
      />
    </Box>
  );
};
