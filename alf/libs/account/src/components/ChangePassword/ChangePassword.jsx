import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import { compareValidator } from '@alf/validators';
import { CommonLoader } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../common';
import { useChangePassword } from '../../hooks/useChangePassword';

import styles from './index.module.css';

const defaultValues = {
  currentPassword: '',
  newPassword: '',
  repeatNewPassword: ''
};

const ChangePassword = ({
  rulesList,
  isShowRulesOnChange = false,
  styles: stylesProps = {},
  withStandardRules = false,
  getPasswordRulesList = () => [],
  config = {}
}) => {
  const email = useUserStore('email');
  const formMethods = useFormMethods({ defaultValues });
  const {
    watch,
    formState: { errors }
  } = formMethods;
  const {
    formStyles = '',
    fieldWrapStyles = '',
    rulesListWrapper = '',
    rulesListContent = '',
    wrapperClassName = ''
  } = stylesProps;
  const { buttonSize = 'l' } = config;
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
  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      inputType: 'password',
      name: 'currentPassword',
      label: 'personalOffice.profile.changePassword.currentPassword',
      placeholder:
        'personalOffice.profile.changePassword.currentPasswordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: clsx(styles.fieldWrap, fieldWrapStyles)
      },
      isOnChangeValidation: true,
      'data-role': 'change-password-current-password'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'newPassword',
      label: 'personalOffice.profile.changePassword.newPassword',
      placeholder:
        'personalOffice.profile.changePassword.newPasswordPlaceholder',
      rules: {
        validate: newPasswordValidator
      },
      withStandardRules,
      classNames: {
        rulesListWrapper,
        rulesListContent,
        wrapperClassName: clsx(styles.fieldWrap, fieldWrapStyles)
      },
      isOnChangeValidation: true,
      showRulesOnChange: isShowRulesOnChange,
      'data-role': 'change-password-new-password',
      rulesList: withStandardRules
        ? undefined
        : rulesList || getPasswordRulesList(() => email)
    },
    {
      type: FORM_COMPONENTS_TYPES.REPEAT_PASSWORD,
      inputType: 'password',
      name: 'repeatNewPassword',
      label: 'personalOffice.profile.changePassword.repeatPassword',
      placeholder:
        'personalOffice.profile.changePassword.repeatPasswordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: clsx(styles.fieldWrap, fieldWrapStyles)
      },
      isOnChangeValidation: true,
      'data-role': 'change-password-repeat-password'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.profile.changePassword.save',
      classNames: {
        className: clsx(styles.saveBtn, fieldWrapStyles)
      },
      'data-role': 'change-password-submit',
      size: buttonSize,
      disabled: !watch('repeatNewPassword') || !isEmpty(errors)
    }
  ];

  const { savePassword, isFetching } = useChangePassword();

  return (
    <Box
      component={PersonalOfficeWrapper}
      align="start"
      justify="between"
      wrapperClassName={wrapperClassName}
    >
      {isFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <Box className={clsx(styles.form, formStyles)} direction="column">
        <FormBuilder
          components={componentsList}
          onSubmit={savePassword}
          formMethods={formMethods}
          formProps={{ isLoading: isFetching }}
        />
      </Box>
    </Box>
  );
};

export default ChangePassword;
