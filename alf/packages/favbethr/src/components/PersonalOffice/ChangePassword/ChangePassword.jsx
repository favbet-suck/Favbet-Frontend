import { useMemo } from 'react';
import { Box, Overlay } from '@alf/uikit';
import { compareValidator } from '@alf/validators';
import { PersonalOfficeWrapper, useChangePassword } from '@namespace/account';
import { CommonLoader } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useUserStore } from '@namespace/user/src/store';
import { passwordRulesList } from '../../../constants/forms';
import { CHANGE_PASSWORD_COMPONENTS_MAP } from './constants';

import styles from './index.module.css';

const ChangePassword = ({ classNames = {} }) => {
  const { savePassword } = useChangePassword();
  const formMethods = useFormMethods();
  const {
    formState: { isSubmitting },
    watch
  } = formMethods;
  const email = useUserStore('email');
  const {
    inputClassName = '',
    labelClassName = '',
    disabledButtonClassName = '',
    buttonClassName = ''
  } = classNames;

  const defaultValues = {
    currentPassword: '',
    newPassword: '',
    repeatNewPassword: ''
  };

  const newPasswordValidator = (value) => {
    if (!value) {
      return 'validators.requiredValidator';
    }
    return compareValidator(
      () => watch('currentPassword'),
      'accountingMessages.accounting_error_153',
      true
    ).validate(value);
  };

  const componentsList = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        inputType: 'password',
        name: 'currentPassword',
        label: 'personalOffice.profile.changePassword.currentPassword',
        placeholder:
          'personalOffice.profile.changePassword.currentPasswordPlaceholder'
      },
      {
        type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
        name: 'newPassword',
        label: 'register.steps.welcome.password',
        placeholder: 'register.steps.welcome.passwordPlaceholder',
        withStandardRules: true,
        isOnChangeValidation: false,
        rules: {
          validate: newPasswordValidator
        },
        isClearErrorsOnChange: true
      },
      {
        type: CHANGE_PASSWORD_COMPONENTS_MAP.REPEAT_PASSWORD,
        inputType: 'password',
        name: 'repeatNewPassword',
        label: 'register.steps.welcome.confirmPassword',
        placeholder: 'register.steps.welcome.confirmPasswordPlaceholder'
      },

      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        name: 'submit',
        value: 'personaloffice.profile.changepassword.save',
        disabled: isSubmitting
      }
    ],
    [isSubmitting]
  );

  const extendedComponentsList = useMemo(
    () => ({
      currentPassword: {
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          wrapperClassName: styles.fieldWrap
        },
        isOnChangeValidation: true
      },
      newPassword: {
        classNames: {
          inputClassName,
          labelClassName,
          wrapperClassName: styles.fieldWrap
        },
        rulesList: passwordRulesList,
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.PASSWORD_ASYNC,
            parameters: [email]
          }
        ]
      },
      repeatNewPassword: {
        classNames: {
          inputClassName,
          labelClassName,
          wrapperClassName: styles.fieldWrap
        },
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        isOnChangeValidation: true
      },
      submit: {
        classNames: {
          className: `${styles.button} ${buttonClassName}`,
          disabledClassName: disabledButtonClassName
        }
      }
    }),
    [
      buttonClassName,
      disabledButtonClassName,
      inputClassName,
      labelClassName,
      email
    ]
  );

  const modifiedComponentsList = useMemo(
    () =>
      componentsList.map((item) => ({
        ...item,
        ...extendedComponentsList[item.name]
      })),
    [componentsList, extendedComponentsList]
  );

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {isSubmitting && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <div className={styles.form}>
        <FormBuilder
          components={modifiedComponentsList}
          onSubmit={savePassword}
          formMethods={formMethods}
          formConfig={{ defaultValues }}
          formProps={{ isLoading: isSubmitting }}
        />
      </div>
    </Box>
  );
};

export default ChangePassword;
