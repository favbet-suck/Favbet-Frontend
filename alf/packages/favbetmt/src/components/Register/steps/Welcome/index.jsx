import { useCallback } from 'react';
import { AText } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { getPasswordRulesList } from '../../../../constants/forms';

import styles from '../SecretQuestion/index.module.css';

const Welcome = ({ onStepSuccess, buttonValue, classNames = {} }) => {
  const { formClassName = '' } = classNames;
  const formData = useStepperCtxStore('formData');
  const { email = '', password = '' } = formData;
  const { t } = useI18n();

  const {
    isConfirmAge21Checked = true,
    isConfirmRulesAgreementsChecked = true,
    isConfirmProcessingPersonalDataChecked = true,
    isReceiveNotificationsChecked = true
  } = useOtherSettings();

  const defaultValues = {
    email,
    'new-password': password,
    confirmAge21: isConfirmAge21Checked,
    confirmRulesAgreements: isConfirmRulesAgreementsChecked,
    confirmProcessingPersonalData: isConfirmProcessingPersonalDataChecked,
    receiveNotifications: isReceiveNotificationsChecked
  };

  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;

  const CheckboxLabel = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements')}
        <AText
          data-role="register-link-agreement"
          breed="B"
          color="txt_link"
          component={LocalizedLink}
          to="/terms-and-conditions"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreements_2')}
        <AText
          data-role="register-link-conditions"
          breed="B"
          color="txt_link"
          component={LocalizedLink}
          to="/license"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_3')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreement_4')}
      </AText>
    );
  };
  const PrivacyPolicyCheckboxLabel = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements_5')}
        <AText
          data-role="register-link-agreement"
          breed="B"
          color="txt_link"
          component={LocalizedLink}
          to="/privacy_policy"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_6')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreements_7')}
      </AText>
    );
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.EMAIL_ASYNC
      ],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'new-password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      isOnChangeValidation: true,
      rulesList: getPasswordRulesList(() => watch('email')),
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabel />,
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmProcessingPersonalData',
      LabelComponent: <PrivacyPolicyCheckboxLabel />,
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmAge21',
      label: 'register.steps.welcome.age21',
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'receiveNotifications',
      label: 'register.steps.welcome.commercialMailing',
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: buttonValue || 'register.steps.continue',
      dataGmt: 'Registration-step-welcome',
      size: 'xl',
      classNames: { className: styles.buttonSpace }
    }
  ];

  const submit = useCallback(
    (fields) => onStepSuccess({ ...fields, password: fields['new-password'] }),
    [onStepSuccess]
  );
  return (
    <FormBuilder
      wrapperClassName={formClassName}
      components={componentsList}
      formMethods={formMethods}
      onSubmit={submit}
    />
  );
};

export default Welcome;
