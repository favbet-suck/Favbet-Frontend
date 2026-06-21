import { useCallback, useContext, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { registerComponentsMap } from '@namespace/auth';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import {
  usePhoneCode,
  useReferenceStore,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_ERRORS_TYPES,
  FormBuilder,
  setFormErrors,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { useLogin, useLoginSuccessRedirectLink } from '@namespace/user';
import { passwordRulesList } from '../../../../constants/forms';
import { initiateForgotPassword } from '../../api';
import { registerComponentsMap as customRegisterComponentsMap } from '../../constants';
import { useCheckPhoneExist } from '../../hooks/useCheckPhoneExist';
import { useExistingEmailReset } from '../../hooks/useExistingEmailReset';
import { useExistingPhoneReset } from '../../hooks/useExistingPhoneReset';
import { useRegistrationSubmit } from '../../hooks/useRegistrationSubmit';
import { useRegisterSuccessRedirectLink } from '../../useRegisterSuccessRedirectLink';
import {
  buildEmailOnlyComponents,
  buildExistingFormComponents,
  buildPhoneToggleComponents,
  buildRegistrationFormComponents
} from './componentBuilders';
import { ERROR_CODES, ERROR_CODES_RECOVERY_BY_EMAIL } from './constants';
import { RegistrationTypeRadio } from './RegistrationTypeRadio';
import { useRegistrationType } from './useRegistrationType';

import styles from './index.module.css';

const Single = ({ classNames = {}, ...props }) => {
  const [showExistingForm, setShowExistingForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { defaultCountryCode = '' } = props;
  const { formClassName = '' } = classNames;
  const { t, language } = useI18n();
  const formData = useStepperCtxStore('formData');
  const phoneValidationCache = useRef({});
  const [settings = {}] = useContext(SiteSettingsContext);
  const { redirectUrl } = useSearchParams();

  const {
    isoCode: phoneIsoCodeFromParams,
    number: phoneNumberFromParams,
    code: phoneCodeFromParams,
    email: emailFromParams,
    from: locationFrom
  } = useSearchParams();

  const { otherSettings = {}, siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const {
    isPasswordRecoveryFlowDuringRegistration = false,
    isRegistrationCheckboxAutofill = true,
    postConversionType,
    emailDomainValidation,
    registration = {}
  } = otherSettings;

  const {
    isPhoneRegistrationEnabled = false,
    defaultRegistrationType = 'email',
    supportedCountryCodes
  } = registration;

  const {
    secretQuestionAnswer = '',
    secretQuestion,
    phone: phoneFormData,
    promo = ''
  } = formData;

  const phoneDefaultValues = useMemo(
    () =>
      phoneFormData?.number
        ? phoneFormData
        : {
            isoCode: phoneIsoCodeFromParams || defaultCountryCode,
            number: phoneNumberFromParams || '',
            code: phoneCodeFromParams || ''
          },
    [
      phoneFormData,
      phoneIsoCodeFromParams,
      phoneNumberFromParams,
      phoneCodeFromParams,
      defaultCountryCode
    ]
  );

  const { login: loginPage } = useGeneralRoutes();
  const { login } = useLogin();
  const phoneCodes = useReferenceStore('phoneCodes');
  const { authConfig = {} } = useOtherSettings();
  const { domains, isEnabled } = emailDomainValidation;

  const supportedPhoneCodes = supportedCountryCodes?.length
    ? phoneCodes.filter(({ iso1Code }) =>
        supportedCountryCodes.includes(iso1Code)
      ) || phoneCodes
    : phoneCodes;

  const defaultPhoneCode = usePhoneCode(defaultCountryCode);

  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: phoneIsoCodeFromParams || defaultCountryCode,
        code: phoneCodeFromParams || defaultPhoneCode,
        number: phoneNumberFromParams || defaultPhoneCode
      }
    }),
    [
      defaultCountryCode,
      defaultPhoneCode,
      phoneIsoCodeFromParams,
      phoneNumberFromParams,
      phoneCodeFromParams
    ]
  );

  const defaultValues = useMemo(
    () => ({
      secretQuestionAnswer,
      secretQuestion,
      phone: phoneDefaultValues,
      promo,
      confirmAge21: isRegistrationCheckboxAutofill,
      confirmRulesAgreements: isRegistrationCheckboxAutofill,
      confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
      receiveNotifications: isRegistrationCheckboxAutofill,
      email: emailFromParams
    }),
    [
      secretQuestionAnswer,
      secretQuestion,
      phoneDefaultValues,
      promo,
      isRegistrationCheckboxAutofill,
      emailFromParams
    ]
  );

  const formMethods = useFormMethods({ defaultValues });
  const { setError, trigger, clearErrors, reset } = formMethods;

  const successLoginRedirectLink = useLoginSuccessRedirectLink();
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();

  const clearForm = useCallback(() => {
    reset({
      ...defaultValues,
      existingPhoneNote: '',
      existingEmailNote: '',
      phone: {
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: defaultPhoneCode
      },
      email: '',
      password: ''
    });
  }, [reset, defaultValues, defaultPhoneCode, defaultCountryCode]);

  const { registrationType, onRegistrationTypeChange } = useRegistrationType({
    clearErrors,
    clearForm,
    defaultType: defaultRegistrationType,
    isEnabled: isPhoneRegistrationEnabled,
    setShowExistingForm,
    useUrl: true
  });

  const { checkPhoneExist } = useCheckPhoneExist({
    formMethods,
    setShowExistingForm
  });

  const resetEmailPasswordFieldsHandler = useCallback(() => {
    logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY_GET_CODE);
    const { email } = formMethods.getValues();
    initiateForgotPassword({
      email
    })
      .then(() => {
        setShowExistingForm(true);
        logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY_GET_CODE_SUCCESS);
      })
      .catch((error) => {
        logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY_GET_CODE_FAILED, {
          errorCode: error.errorCode,
          errorMessage: error.errorMessage
        });
      });
  }, [formMethods, setShowExistingForm]);

  const handleAuthViaSocialValidation = async () => {
    clearErrors();

    const isValidForm = await trigger([
      'confirmAge21',
      'confirmRulesAgreements',
      'receiveNotifications'
    ]);

    return isValidForm;
  };

  const handleAuthViaSocialSuccess = async (data) => {
    const { newReg } = data || {};

    try {
      login({
        nextPage: newReg
          ? successRegisterRedirectLink
          : successLoginRedirectLink,
        withAutoLogin: false
      });

      if (newReg) {
        logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
          country: defaultCountryCode,
          promoCode: 'no code',
          location: locationFrom || '',
          language
        });
      }
    } catch (error) {
      logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
    }
  };

  const handleAuthViaSocialError = (error) => {
    setFormErrors({
      errors: [
        {
          key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
          error: true,
          message: t('web.login.error.socialloginerror')
        }
      ],
      setError
    });

    logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

    console.error(error);
  };

  const { handleSendChangePasswordLinkToExistingEmail } = useExistingEmailReset(
    {
      formMethods,
      setIsLoading,
      setShowExistingForm,
      clearForm,
      errorCodes: {
        EXISTING_PASSWORD: ERROR_CODES_RECOVERY_BY_EMAIL.bff_error_9,
        WRONG_CODE: ERROR_CODES_RECOVERY_BY_EMAIL.bff_error_10
      }
    }
  );

  const { handleSendCodeToExistingPhone } = useExistingPhoneReset({
    formMethods,
    setIsLoading,
    setShowExistingForm,
    errorCodes: {
      WRONG_CODE: ERROR_CODES.WRONG_CODE,
      BLOCKED: ERROR_CODES.BLOCKED,
      EXISTING_PASSWORD: ERROR_CODES_RECOVERY_BY_EMAIL['pds_-24']
    }
  });

  const { submit } = useRegistrationSubmit({
    formMethods,
    language,
    defaultCountryCode,
    defaultCurrency,
    registrationType,
    isPhoneRegistrationEnabled,
    locationFrom,
    postConversionType,
    successRegisterRedirectLink,
    isPasswordRecoveryFlowDuringRegistration,
    checkPhoneExist,
    resetEmailPasswordFieldsHandler
  });

  const getRegistrationComponents = () => {
    return isPhoneRegistrationEnabled
      ? buildPhoneToggleComponents({
          registrationType,
          phoneValidationCache,
          defaultPhoneCode,
          supportedPhoneCodes,
          dynamicPhoneValues,
          styles,
          domains,
          isEnabled
        })
      : buildEmailOnlyComponents({
          domains,
          isEnabled,
          styles,
          isAutoFocus: Boolean(emailFromParams)
        });
  };

  const getExistingFormComponents = () =>
    buildExistingFormComponents({
      registrationType,
      isLoading,
      handleSendCodeToExistingPhone,
      handleSendChangePasswordLinkToExistingEmail
    });

  const componentsList = showExistingForm
    ? getExistingFormComponents()
    : buildRegistrationFormComponents({
        getRegistrationComponents,
        passwordRulesList,
        authConfig,
        handleAuthViaSocialSuccess,
        handleAuthViaSocialValidation,
        handleAuthViaSocialError,
        loginPage,
        styles,
        isPasswordFieldAutofocus: Boolean(
          phoneNumberFromParams || emailFromParams
        ),
        redirectUrl
      });

  const handleSubmit = useCallback(
    async (data) => {
      if (!showExistingForm) {
        await submit(data);
      }
    },
    [submit, showExistingForm]
  );

  return (
    <>
      {isPhoneRegistrationEnabled && (
        <Box className={styles.registrationTypeRadioWrapper}>
          <RegistrationTypeRadio
            type={registrationType}
            onChange={onRegistrationTypeChange}
          />
        </Box>
      )}
      <FormBuilder
        wrapperClassName={clsx(
          formClassName,
          isPhoneRegistrationEnabled &&
            styles.formClassNameWithPhoneRegistration
        )}
        componentsMap={{
          ...registerComponentsMap,
          ...customRegisterComponentsMap
        }}
        components={componentsList}
        onSubmit={handleSubmit}
        formMethods={formMethods}
        formProps={{
          isShowPhoneMask: true,
          defaultCountryCode,
          ...props
        }}
      />
    </>
  );
};

export default Single;
