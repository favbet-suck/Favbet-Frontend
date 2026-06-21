import { useCallback, useMemo, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_ERRORS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useHistory } from '@namespace/router';
import { initBlockedEmailChange, useLogout } from '@namespace/user';
import { getLobbyErrorMessage } from '../../../../utils/getLobbyErrorMessage';

import styles from './index.module.css';

export const ChangeEmailForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { push } = useHistory();

  const formMethods = useFormMethods();
  const { home, changeBlockedEmailPending } = useGeneralRoutes();

  const onSuccess = useCallback(() => {
    push(changeBlockedEmailPending);
  }, [changeBlockedEmailPending, push]);

  const { logout } = useLogout(onSuccess);

  const { setError } = formMethods;

  const onSkipEmailChange = useCallback(() => {
    push(home);
  }, [home, push]);

  const components = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
        inputType: 'emao;',
        'data-role': 'new-email',
        name: 'newEmail',
        label: 'web.login.newemail.field',
        placeholder: 'web.login.newemail.placeholder',
        size: 'm',
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.EMAIL
        ]
      },
      {
        type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
        name: 'password',
        'data-role': 'new-password',
        label: 'web.login.currentpassword.field',
        placeholder: 'web.login.password.placeholder',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        showRulesOnChange: false,
        rulesList: [],
        size: 'm'
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'web.login.change.button',
        size: 'xl'
      },
      {
        type: FORM_COMPONENTS_TYPES.GLOBAL_ERROR,
        classNames: {
          wrapper: styles.globalErrorClassName
        }
      },
      {
        type: FORM_COMPONENTS_TYPES.BUTTON,
        value: 'web.login.newemail.button',
        size: 'xl',
        intent: 'quaternary',
        actionType: 'color3',
        onClick: onSkipEmailChange
      }
    ],
    [onSkipEmailChange]
  );

  const onSubmit = useCallback(
    async ({ newEmail, password }) => {
      setIsLoading(true);

      const [error] = await asyncAttempt(initBlockedEmailChange, {
        newEmail,
        password
      });

      setIsLoading(false);

      if (error) {
        const { errorCode } = error;

        setFormErrors({
          errors: [
            {
              key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
              error: true,
              message: getLobbyErrorMessage(errorCode)
            }
          ],
          setError
        });
      } else {
        logout();
      }
    },
    [logout, setError]
  );

  return (
    <FormBuilder
      components={components}
      formMethods={formMethods}
      formProps={{ isLoading }}
      onSubmit={onSubmit}
      wrapperClassName={styles.wrapper}
    />
  );
};
