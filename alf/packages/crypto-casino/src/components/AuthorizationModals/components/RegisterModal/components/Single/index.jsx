import { useCallback, useContext, useMemo, useState } from 'react';
import { useLocation } from 'react-router';
import { defaults } from 'lodash-es';
import { AText } from '@alf/uikit';
import { abTestActions, getABTestWithAdd } from '@namespace/ab-test';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  AUTH_VIA_SOCIAL_AUTH_TYPES,
  RECAPTCHA_PLACE,
  RECAPTCHA_VERSION,
  reCaptchaHeaders,
  registerComponentsMap,
  useReCaptcha
} from '@namespace/auth';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { getDeviceInfoOptions, useDeviceStore } from '@namespace/device';
import {
  FORM_COMPONENTS_TYPES,
  FORM_ERRORS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  setFormErrors,
  structuringErrors,
  useFormMethods
} from '@namespace/forms';
import {
  asyncAttempt,
  COOKIES_KEYS,
  getCookie,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  MODAL_QUERY_PARAMETER_NAME,
  removeLocalStorageItem
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  useAuthorizationModal,
  useIsAuthInModalOpened
} from '@namespace/page-in-modal';
import {
  parseRedirectUrlParams,
  useHistory,
  useURLParams
} from '@namespace/router';
import { getBlockErrorMessage, useLogin, useSaveUser } from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { getPasswordRulesList } from '../../../../../../constants/forms';
import { REGISTRATION_LOG_TYPES } from '../../../../../../constants/registrationLogTypes';
import { useGetDefaultCurrencyByCountry } from '../../../../../../hooks/useGetDefaultCurrencyByCountry';
import { MobileTitle } from '../../../MobileTitle';
import {
  FORM_FIELDS,
  SIGN_UP_COMPONENTS_TYPE,
  signUpComponentsMap
} from './constants';

import styles from './index.module.css';

const isEmailDuplicated = (errors) => {
  const EMAIL_DUPLICATION_ERROR_CODE = 1599;
  const emailError = errors.find?.((i) => i.key === 'email');

  return emailError?.errorCode === EMAIL_DUPLICATION_ERROR_CODE;
};

const { SET_AB_TEST } = abTestActions;

const Single = ({
  classNames = {},
  setActiveBonusId,
  activeBonusId,
  ...props
}) => {
  const { formClassName = '' } = classNames;
  const { t, language, timezone } = useI18n();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const {
    'promo-code': promoCode,
    from: locationFrom,
    redirectUrl
  } = useURLParams();
  const { minMaxUserPasswordLength, authConfig } = useOtherSettings();
  const [settings = {}] = useContext(SiteSettingsContext);
  const cookieCountry = getCookie(COOKIES_KEYS.COUNTRY_ID, '');
  const { otherSettings = {} } = settings;
  const { isRegistrationCheckboxAutofill = true, isEnableWelcomePack = true } =
    otherSettings;
  const [captchaRetryCount, setCaptchaRetryCount] = useState(0);
  const [showReCaptchaSection, setShowReCaptchaSection] = useState(false);
  const { bTag: { affiliateId } = {} } = useUserSettings(['bTag']);
  const { isDesktop } = useDeviceStore();

  const deviceId = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.AB_TEST_DEVICE_ID,
    ''
  );

  const {
    login: loginModal,
    loginPage,
    offerAgreement,
    privacyPolicy,
    deposit
  } = useGeneralRoutes();
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const defaultCurrencyByCountry = useGetDefaultCurrencyByCountry();
  const { postConversionType } = useOtherSettings();
  const saveUser = useSaveUser();
  const isAuthInModal = useIsAuthInModalOpened();
  const { close: closeModal } = useAuthorizationModal();

  const nextPageUrl = useMemo(() => {
    const searchParameters = new URLSearchParams({
      isAfterRegistration: 'true',
      [MODAL_QUERY_PARAMETER_NAME]: deposit
    });

    if (redirectUrl) {
      const redirectParams = parseRedirectUrlParams(redirectUrl);

      Object.entries(redirectParams).forEach(([key, value]) => {
        searchParameters.append(key, value);
      });
    }

    return `${pathname}?${searchParameters.toString()}`;
  }, [pathname, deposit, redirectUrl]);

  const onSuccess = useCallback(() => {
    closeModal(true);
    push(nextPageUrl);
  }, [closeModal, nextPageUrl, push]);

  const { login } = useLogin({
    onSuccess,
    shouldSetLocalStorageLoginValue: true
  });

  const defaultValues = {
    secretQuestionAnswer: '',
    phone: { isoCode: '', number: '', code: '' },
    promo: promoCode || '',
    confirmAge21: isRegistrationCheckboxAutofill,
    confirmRulesAgreements: isRegistrationCheckboxAutofill,
    confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
    receiveNotifications: isRegistrationCheckboxAutofill
  };

  const formMethods = useFormMethods({ defaultValues });
  const { setError, clearErrors, trigger } = formMethods;

  const options = getDeviceInfoOptions();

  const CheckboxLabel = () => {
    return (
      <AText
        component="span"
        size="s"
        color="txt_color_1"
        className={styles.checkboxLabel}
      >
        {`${t('register.steps.welcome.confirmRulesAgreements')} `}
        <AText
          data-role="register-link-agreement"
          breed="R"
          size="s"
          color="txt_link"
          component={LocalizedLink}
          to={offerAgreement}
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1.link_1')}
        </AText>
        &nbsp;
        <AText component="span" size="s" color="txt_color_1">
          {t('register.steps.welcome.confirmRulesAgreement_1.conjunctive')}
        </AText>
        &nbsp;
        <AText
          data-role="register-link-agreement"
          breed="R"
          size="s"
          color="txt_link"
          component={LocalizedLink}
          to={privacyPolicy}
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1.link_2')}
        </AText>
        {` ${t('register.steps.welcome.confirmRulesAgreements_2')}`}
      </AText>
    );
  };

  const onFocus = useCallback((field) => {
    logAction(LOG_ACTIONS.REGISTRATION_LOG, { type: `${field}_focus` });
  }, []);

  const onBlur = useCallback(
    async (fieldName) => {
      await formMethods.trigger(fieldName);
      const fieldError = formMethods.formState.errors?.[fieldName];

      if (fieldError) {
        const errorMessage = fieldError.message || `Invalid ${fieldName}`;
        logAction(LOG_ACTIONS.REGISTRATION_LOG, {
          type: `${fieldName}_error_after_blur`,
          error: errorMessage
        });

        return;
      }

      logAction(LOG_ACTIONS.REGISTRATION_LOG, { type: `${fieldName}_blur` });
    },
    [formMethods]
  );

  const onSubmitClick = useCallback(async () => {
    const isFormValid = await formMethods.trigger([
      FORM_FIELDS.EMAIL,
      FORM_FIELDS.PASSWORD
    ]);

    const { errors } = formMethods.formState;

    if (!isFormValid) {
      logAction(LOG_ACTIONS.REGISTRATION_LOG, {
        type: REGISTRATION_LOG_TYPES.SUBMIT_WITH_ERRORS,
        email_error: errors.email
          ? errors.email
          : t('validators.requiredValidator'),
        password_error: errors.password
          ? errors.password
          : t('validators.requiredValidator'),
        confirmRulesAgreements_error: errors.confirmRulesAgreements,
        confirmProcessingPersonalData_error:
          errors.confirmProcessingPersonalData
      });
    }
  }, [formMethods, t]);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: FORM_FIELDS.EMAIL,
      placeholder: 'register.steps.welcome.emailPlaceholder',
      iconLeft: <Icon name="icons/general/item/email" />,
      variant: 'compact',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.EMAIL,
          parameters: ['register.error.emailValidation']
        }
      ],
      'data-role': 'register-email-input',
      size: 'm',
      onFocus: () => onFocus(FORM_FIELDS.EMAIL),
      onBlur: () => onBlur(FORM_FIELDS.EMAIL),
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.PASSWORD_FIELD,
      name: FORM_FIELDS.PASSWORD,
      placeholder: 'register.steps.welcome.passwordPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      rulesList: getPasswordRulesList(minMaxUserPasswordLength),
      iconLeft: <Icon name="icons/general/item/lock" />,
      passIconSize: 's',
      variant: 'compact',
      'data-role': 'register-password-input',
      showRulesOnChange: true,
      hideRulesOnBlur: true,
      size: 'm',
      onFocus: () => onFocus(FORM_FIELDS.PASSWORD),
      onBlur: () => onBlur(FORM_FIELDS.PASSWORD),
      isOnChangeValidation: true
    },

    {
      type: SIGN_UP_COMPONENTS_TYPE.BONUS_SELECT,
      setActiveBonusId,
      activeBonusId,
      affiliateId,
      isEnableWelcomePack,
      showLabel: false
    },
    {
      type: SIGN_UP_COMPONENTS_TYPE.PROMO_CODE,
      isPrefilled: !!promoCode,
      isEnableWelcomePack
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabel />,
      size: 's',
      'data-role': 'register-checkbox-privacy',
      classNames: {
        checkboxRootClassName: styles.checkboxRootClassName
      },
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
      size: 's',
      'data-role': 'register-checkbox-confirm-mailing',
      classNames: {
        labelClassName: styles.labelClassName,
        checkboxRootClassName: styles.checkboxRootClassName
      }
    },
    ...(showReCaptchaSection
      ? [
          {
            count: captchaRetryCount,
            type: FORM_COMPONENTS_TYPES.RE_CAPTCHA,
            isOnChangeValidation: true,
            action: RECAPTCHA_PLACE.REGISTER,
            name: 'reCaptchaToken'
          }
        ]
      : []),
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'shortReg.register',
      'data-role': 'register-submit-button',
      size: isDesktop ? 'l' : 'xl',
      classNames: { className: styles.submitButtonClass },
      onClick: onSubmitClick
    }
  ];

  const assignABTest = async () => {
    // Add array of tests names as second parameter to assign
    const newAbTests = await getABTestWithAdd(deviceId);

    SET_AB_TEST(newAbTests);
  };

  const { reCaptchaConfig = {} } = useOtherSettings();
  const { reCaptchaRegexErrors = [] } = reCaptchaConfig;

  const submit = useCallback(
    async (fields) => {
      const reCaptchaData = await loadCaptchaToken();
      const { reCaptchaToken } = fields;
      const reCaptchaParams = reCaptchaHeaders(
        reCaptchaToken,
        RECAPTCHA_PLACE.REGISTER,
        RECAPTCHA_VERSION.V2
      );
      const input = {
        ...fields,
        language,
        reCaptchaData: showReCaptchaSection ? reCaptchaParams : reCaptchaData,
        phone: fields.phone,
        confirmAge:
          fields.confirmAge21 &&
          fields.confirmRulesAgreements &&
          fields.confirmProcessingPersonalData,
        secretQuestionAnswer: fields.phone.number,
        options,
        country: cookieCountry || 'TD',
        ...defaultCurrencyByCountry,
        ...(activeBonusId && { welcomePackId: String(activeBonusId) })
      };
      const validInput = defaults(input, shortRegisterRestData);
      const [error, data] = await asyncAttempt(saveUser, validInput);
      if (error) {
        if (isEmailDuplicated(error)) {
          setFormErrors({
            errors: [
              {
                key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
                error: true,
                message: t('web.error.email_already_used')
              }
            ],
            setError
          });

          return error;
        }

        const errorsArray = Array.isArray(error) ? error : [];
        const hasErrorsArray = errorsArray.length > 0;

        if (
          hasErrorsArray &&
          reCaptchaRegexErrors?.some((code) =>
            errorsArray.some(
              (item) => item.message && item.message.includes(code)
            )
          )
        ) {
          setCaptchaRetryCount((state) => state + 1);
          setShowReCaptchaSection(true);
        }

        if (
          hasErrorsArray &&
          reCaptchaRegexErrors?.some((code) =>
            errorsArray.some(
              (item) => item.message && item.message.includes(code)
            )
          )
        ) {
          setCaptchaRetryCount((state) => state + 1);
          setShowReCaptchaSection(true);
        }

        if (
          hasErrorsArray &&
          errorsArray.find((item) => item.key === 'countryId')
        ) {
          setFormErrors({
            errors: [
              {
                key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
                error: true,
                message: t('regForm.globalError.countryId.error')
              }
            ],
            setError
          });

          logAction(LOG_ACTIONS.REGISTRATION_LOG, {
            type: 'failed_country_id',
            message: `Not supported country ${cookieCountry}`
          });

          return errorsArray;
        }

        console.log('error', error);
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

        const currentError = errorsArray[0] || error;

        const fallbackMessage =
          currentError?.message ||
          currentError?.error ||
          'Unknown backend error';

        const fallbackCode =
          currentError?.code ||
          currentError?.status ||
          currentError?.errorCode ||
          'unknown';

        logAction(LOG_ACTIONS.REGISTRATION_LOG, {
          type: REGISTRATION_LOG_TYPES.BACKEND_ERROR,
          message: fallbackMessage,
          code: fallbackCode
        });

        const finalErrors = hasErrorsArray
          ? errorsArray
          : [
              {
                key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
                error: true,
                message: t(fallbackMessage)
              }
            ];

        setFormErrors({
          errors: finalErrors,
          setError,
          inputsFieldsMap: { phoneNumber: 'phone' }
        });

        return errorsArray;
      }

      const { userInfo = {} } = data;

      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country || 'TD',
        promoCode: fields.promo || 'no code',
        location: locationFrom || '',
        userId: userInfo.id,
        label: 'email',
        language
      });

      assignABTest();

      removeLocalStorageItem(
        LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_CLOSED
      );

      login({
        username: fields.email,
        password: fields.password,
        withAutoLogin: false
      });

      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );

      return data;
    },
    [
      saveUser,
      language,
      setError,
      login,
      push,
      t,
      loadCaptchaToken,
      cookieCountry,
      locationFrom,
      postConversionType,
      defaultCurrencyByCountry,
      assignABTest,
      activeBonusId
    ]
  );

  const onAuthViaSocialSuccessHandler = useCallback(
    (response, type) => {
      const { newReg } = response || {};

      try {
        login({
          showReCaptchaSection: false,
          nextPage: newReg ? nextPageUrl : undefined,
          withAutoLogin: false
        });

        if (newReg) {
          logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
            country: cookieCountry || 'TD',
            promoCode: 'no code',
            socialType: type,
            location: locationFrom || '',
            language,
            affiliate_id: affiliateId
          });
        }
      } catch (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
      }
    },
    [cookieCountry, deposit, language, locationFrom, login]
  );

  const onAuthViaSocialErrorHandler = useCallback(
    (error) => {
      if (error?.errorCode === 'pds_1815') {
        setFormErrors({
          errors: [
            {
              key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
              error: true,
              message: t('web.login.socialmedia.emailrequired')
            }
          ],
          setError
        });
      } else if (error?.data) {
        const { blockCode, mainAccountEmail } = error.data;

        const blockErrorMessage = blockCode
          ? getBlockErrorMessage({
              blockCode,
              mainAccountEmail,
              t
            })
          : undefined;

        setFormErrors({
          errors: structuringErrors(
            { ...error, error: 'yes' },
            'accountingMessages.',
            blockErrorMessage
          ),
          setError
        });
      } else {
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
      }

      logAction(LOG_ACTIONS.LOGIN_FAILED, { error: 'Social login error' });
    },
    [setError, t]
  );

  const onAuthViaSocialValidateHandler = useCallback(async () => {
    clearErrors();

    const isValidForm = await trigger([
      'confirmAge21',
      'confirmRulesAgreements',
      'receiveNotifications'
    ]);

    return isValidForm;
  }, [clearErrors, trigger]);

  if (authConfig?.isAuthViaSocialsEnabled) {
    componentsList.push({
      type: SIGN_UP_COMPONENTS_TYPE.AUTH_VIA_SOCIAL,
      'data-role': 'register-via-social',
      authType: AUTH_VIA_SOCIAL_AUTH_TYPES.REGISTRATION,
      onSuccess: onAuthViaSocialSuccessHandler,
      onError: onAuthViaSocialErrorHandler,
      country: cookieCountry || 'TD',
      onValidate: onAuthViaSocialValidateHandler,
      language,
      timezone
    });
  }

  return (
    <>
      <MobileTitle title={t('register.title')} className={styles.mobileTitle} />
      <FormBuilder
        wrapperClassName={formClassName}
        componentsMap={{
          ...registerComponentsMap,
          ...signUpComponentsMap
        }}
        components={componentsList}
        onSubmit={submit}
        formMethods={formMethods}
        formProps={{
          isShowPhoneMask: true,
          defaultCountryCode: 'TD',
          ...props
        }}
      >
        <HaveAnAccount
          classNames={{ haveAnAccountClassName: styles.haveAnAccountClassName }}
          to={
            isAuthInModal
              ? `${loginModal}?from=registration-page${
                  redirectUrl
                    ? `&redirectUrl=${encodeURIComponent(redirectUrl)}`
                    : ''
                }`
              : loginPage
          }
          linkReplace={true}
          text="register.steps.welcome.haveAnAccount"
          textColor="txt_color_1"
          textSize="m"
          linkText="register.steps.welcome.login"
          linkSize="m"
          linkColor="txt_link"
          linkBreed="R"
        />
      </FormBuilder>
    </>
  );
};

export default Single;
