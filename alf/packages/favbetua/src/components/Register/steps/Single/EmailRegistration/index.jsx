import { useCallback, useContext } from 'react';
import { defaults, isUndefined, omitBy } from 'lodash-es';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  useLogAmplitude
} from '@namespace/analytics';
import {
  RECAPTCHA_PLACE,
  registerComponentsMap,
  useReCaptcha
} from '@namespace/auth';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { HTMLSnippet } from '@namespace/snippets';
import { useLogin, useSaveUser } from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { passwordRulesList } from '../../../../../constants/forms';
import { setGoogleAuthFormErrors } from '../../../../../utils/setGoogleAuthFormErrors';
import { REGISTER_COMPONENTS_TYPES } from '../../../constants';
import { AuthViaSocial } from '../../components/AuthViaSocial';
import { HaveAnAccountField } from '../../components/HaveAnAccountField';
import { CheckboxLabel } from '../CheckboxLabel';
import { useRegistrationHandlers } from '../hooks/useRegistrationHandlers';
import { useGetGoogleAuthComponent } from './hooks/useGetGoogleAuthComponent';

import styles from './index.module.css';

export const EmailRegistration = ({ classNames = {}, ...props }) => {
  const { defaultCountryCode = '', isShowNeedHelp } = props;
  const { formClassName = '' } = classNames;
  const { language, t } = useI18n();
  const formData = useStepperCtxStore('formData');
  const [settings = {}] = useContext(SiteSettingsContext);
  const { otherSettings = {}, welcomePacks = [] } = settings;
  const { isRegistrationCheckboxAutofill = true, isEnableWelcomePack = true } =
    otherSettings;
  const { successNotification } = useNotifications();

  const { secretQuestionAnswer = '', secretQuestion, promo = '' } = formData;
  const { login: loginPage } = useGeneralRoutes();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const { authConfig = {}, emailDomainValidation } = useOtherSettings();
  const saveUser = useSaveUser();
  const { bTag = {} } = useUserSettings(['bTag']);
  const { affiliateId } = bTag;

  const { domains, isEnabled } = emailDomainValidation;

  const { login } = useLogin();

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    promo,
    confirmAge21: isRegistrationCheckboxAutofill,
    confirmRulesAgreements: isRegistrationCheckboxAutofill,
    confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
    receiveNotifications: isRegistrationCheckboxAutofill,
    ...(isEnableWelcomePack && welcomePacks.length
      ? { welcomePackId: String(welcomePacks[0]?.welcomePackId) }
      : {})
  };

  const formMethods = useFormMethods({ defaultValues });
  const { setError, getFieldState, getValues, clearErrors, trigger } =
    formMethods;
  const logAmplitude = useLogAmplitude();

  const registrationHandlers = useRegistrationHandlers({
    defaultCountryCode,
    login,
    onError: (errors) => {
      setFormErrors({
        errors,
        setError
      });
    }
  });

  const googleAuthElement = useGetGoogleAuthComponent({
    formMethods: { clearErrors, trigger, setFormErrors, setError },
    login,
    isRegistration: true,
    onSuccess: ({ newReg }) => {
      const shouldShowUserExistToast = !newReg;

      if (shouldShowUserExistToast) {
        successNotification(
          t('web.login.socialmedia.notification.accountexists')
        );
      } else {
        registrationHandlers.onSuccess();
      }
    },
    onError: (error) => {
      setGoogleAuthFormErrors({
        data: error[0].data,
        setFormErrors,
        setError,
        t
      });
      registrationHandlers.onError();
    }
  });

  const analyticsCallback = () => {
    const {
      promo: currentPromoValue,
      password,
      email,
      confirmAge21,
      confirmRulesAgreements,
      confirmProcessingPersonalData,
      receiveNotifications
    } = getValues();
    const { invalid: invalidEmail } = getFieldState('email');
    const { invalid: invalidPassword } = getFieldState('password');

    logAmplitude({
      actionName: LOG_ACTIONS.REGISTRATION_FILL,
      attributes: {
        ...(email && { email_address: invalidEmail ? 'invalid' : 'valid' }),
        ...(password && { password: invalidPassword ? 'invalid' : 'valid' }),
        ...(currentPromoValue && { promocode: Boolean(currentPromoValue) }),
        confirm_21yrs_not_ludoman_pep: confirmAge21,
        agree_terms_and_cond: confirmRulesAgreements,
        consent_personal_data: confirmProcessingPersonalData,
        agree_receive_commercials: receiveNotifications
      }
    });
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'register.steps.welcome.email',
      placeholder: 'register.steps.welcome.emailPlaceholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ],
      'data-role': 'register-email-input',
      size: 'm',
      analyticsCallback,
      isClearErrorsOnChange: true,
      domains,
      isDomainValidationEnabled: isEnabled
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: 'password',
      label: 'register.steps.welcome.password',
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      classNames: { rulesListWrapper: styles.rulesListWrapper },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: passwordRulesList,
      'data-role': 'register-password-input',
      showRulesOnChange: true,
      size: 'm',
      analyticsCallback,
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      label: 'register.steps.secretQuestion.promo',
      placeholder: 'register.steps.secretQuestion.promo',
      'data-role': 'register-promo-input',
      size: 'm',
      analyticsCallback
    },
    {
      type: FORM_COMPONENTS_TYPES.WELCOME_PACK_RADIO_SELECT,
      name: 'welcomePackId',
      'data-role': 'welcome-pack-radio-select',
      SnippetComponent: HTMLSnippet,
      affiliateId,
      isEnableWelcomePack
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      'data-role': 'register-submit-button',
      size: 'xl'
    },
    ...(authConfig?.isAuthViaSocialsEnabled ? [googleAuthElement] : []),
    {
      type: REGISTER_COMPONENTS_TYPES.HAVE_AN_ACCOUNT,
      link: `${loginPage}?from=${ACTION_LOCATIONS.REGISTRATION_PAGE}`,
      analyticAction: () => {
        logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_CLICK_LOGIN });
        logAmplitude({
          actionName: LOG_ACTIONS.LOGIN_OPEN,
          attributes: {
            entry_point: 'registration'
          }
        });
      }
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
      ],
      analyticsCallback
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabel />,
      size: 'm',
      'data-role': 'register-checkbox-privacy',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ],
      analyticsCallback
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmProcessingPersonalData',
      label: 'register.steps.welcome.processingPersonalData',
      size: 'm',
      'data-role': 'register-checkbox-personal-info',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ],
      analyticsCallback
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'receiveNotifications',
      label: 'register.steps.welcome.commercialMailing',
      size: 'm',
      'data-role': 'register-checkbox-confirm-mailing',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ],
      analyticsCallback
    }
  ];

  if (isShowNeedHelp) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.NEED_HELP,
      needHelpText: 'web.register.needhelp.link',
      'data-role': 'register-need-help'
    });
  }

  const submit = useCallback(
    async (fields) => {
      logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_CLICK_REGISTER });
      logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_SUBMIT });
      const reCaptchaData = await loadCaptchaToken();
      const input = {
        ...fields,
        language,
        reCaptchaData,
        confirmAge:
          fields.confirmAge21 &&
          fields.confirmRulesAgreements &&
          fields.confirmProcessingPersonalData,
        secretQuestionAnswer: '-',
        country: defaultCountryCode,
        welcomePackId:
          isEnableWelcomePack && welcomePacks.length
            ? fields.welcomePackId
            : undefined
      };
      const validInput = omitBy(
        defaults(input, shortRegisterRestData),
        isUndefined
      );
      const [error, data] = await asyncAttempt(saveUser, validInput);
      if (error) {
        registrationHandlers.onError(error);
        return;
      }

      registrationHandlers.onSuccess({
        fields,
        userId: data?.userInfo.id
      });
    },
    [
      logAmplitude,
      loadCaptchaToken,
      language,
      defaultCountryCode,
      isEnableWelcomePack,
      welcomePacks.length,
      saveUser,
      registrationHandlers
    ]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{
        ...registerComponentsMap,
        [REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL]: AuthViaSocial,
        [REGISTER_COMPONENTS_TYPES.HAVE_AN_ACCOUNT]: HaveAnAccountField
      }}
      components={componentsList}
      onSubmit={submit}
      formMethods={formMethods}
      placeErrorAfterSubmit={true}
      clearOnlyGlobalError={true}
      formProps={{
        isShowPhoneMask: true,
        defaultCountryCode,
        ...props
      }}
    />
  );
};
