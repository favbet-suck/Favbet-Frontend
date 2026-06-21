import { useCallback, useContext, useMemo, useRef, useState } from 'react';
import { defaults, isUndefined, omitBy } from 'lodash-es';
import { AlertNotification } from '@alf/uikit';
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
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import FieldLabel from '@namespace/auth/src/components/Register/components/FieldLabel';
import { shortRegisterRestData } from '@namespace/auth/src/components/Register/constants';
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
import { useDeviceStore } from '@namespace/device';
import {
  CheckboxField,
  EmailInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  NeedHelp,
  PasswordField,
  RegPhoneField,
  setFormErrors,
  SubmitButton,
  useFormMethods,
  useStrictPhoneCodeChange,
  WelcomePackRadioSelect
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { HTMLSnippet } from '@namespace/snippets';
import { useLogin, useSaveUser } from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { setGoogleAuthFormErrors } from '../../../../../utils/setGoogleAuthFormErrors';
import { REGISTER_COMPONENTS_TYPES } from '../../../constants';
import { AuthViaSocial } from '../../components/AuthViaSocial';
import { HaveAnAccountField } from '../../components/HaveAnAccountField';
import { useGetGoogleAuthComponent } from '../hooks/useGetGoogleAuthComponent';
import { useRegistrationHandlers } from '../hooks/useRegistrationHandlers';
import { PromoCode } from '../PromoCode';

import styles from './index.module.css';

const numberWithoutCode = (phone) => phone.number.replace(phone.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

export const RegisterForm = ({ tabIndex, classNames = {}, ...props }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isUserSaved, setIsUserSaved] = useState(false);
  const [validationErrorMessage, setValidationErrorMessage] = useState('');

  const phoneInputRef = useRef(null);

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
  const { authConfig = {}, emailDomainValidation } = useOtherSettings();
  const { domains, isEnabled } = emailDomainValidation;
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const saveUser = useSaveUser();
  const { bTag = {} } = useUserSettings(['bTag']);
  const { affiliateId } = bTag;

  const { login } = useLogin();
  const strictPhoneCodeChange = useStrictPhoneCodeChange({
    inputRef: phoneInputRef
  });

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    promo,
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
  const { isDesktop } = useDeviceStore();

  const phoneCodes = useReferenceStore('phoneCodes');

  const uaPhoneCode = phoneCodes.filter((i) => i.iso1Code === 'UA');

  const defaultPhoneCode = usePhoneCode(defaultCountryCode);
  const phoneValidationCache = useRef({});

  const dynamicPhoneValues = useMemo(
    () => ({
      phone: {
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: defaultPhoneCode
      }
    }),
    [defaultCountryCode, defaultPhoneCode]
  );
  const mapPhoneWithoutCode = (v) => ({
    ...v,
    number: numberWithoutCode(v)
  });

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
      setValidationErrorMessage('');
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
    },
    onValidationError: (errorMessage) => {
      setValidationErrorMessage(errorMessage);
    }
  });

  const analyticsCallback = () => {
    const {
      promo: currentPromoValue,
      password,
      email,
      phone,
      confirmRulesAgreements,
      confirmProcessingPersonalData
    } = getValues();
    const { invalid: invalidEmail } = getFieldState('email');
    const { invalid: invalidPassword } = getFieldState('password');
    const { invalid: invalidPhone } = getFieldState('phone');
    let baseAmplitudeAttributes = {
      ...(password && { password: invalidPassword ? 'invalid' : 'valid' }),
      ...(currentPromoValue && { promocode: Boolean(currentPromoValue) }),
      confirm_21yrs_not_ludoman_pep_terms_and_cond: confirmRulesAgreements,
      consent_personal_data_recieve_commercials: confirmProcessingPersonalData
    };

    if (tabIndex === 0) {
      baseAmplitudeAttributes = {
        ...baseAmplitudeAttributes,
        ...(email && { email_address: invalidEmail ? 'invalid' : 'valid' })
      };
    } else {
      baseAmplitudeAttributes = {
        ...baseAmplitudeAttributes,
        ...(phone && { mobile_number: invalidPhone ? 'invalid' : 'valid' })
      };
    }

    logAmplitude({
      actionName: LOG_ACTIONS.REGISTRATION_FILL,
      attributes: baseAmplitudeAttributes
    });
  };

  const performSaving = useCallback(
    async (fields) => {
      logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_CLICK_REGISTER });
      logAmplitude({ actionName: LOG_ACTIONS.REGISTRATION_SUBMIT });
      const reCaptchaData = await loadCaptchaToken();
      const confirmAge =
        fields.confirmRulesAgreements && fields.confirmProcessingPersonalData;
      const input = {
        language,
        reCaptchaData,
        confirmAge,
        password: fields.password,
        promo: fields.promo,
        receiveNotifications: fields.receiveNotifications,
        secretQuestion: fields.secretQuestion,
        secretQuestionAnswer: '-',
        country: defaultCountryCode,
        welcomePackId:
          isEnableWelcomePack && welcomePacks.length
            ? fields.welcomePackId
            : undefined
      };

      if (tabIndex === 0) {
        input.email = fields.email;
      } else {
        input.phone = fields.phone;
      }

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
        userId: data?.userInfo?.id,
        isLogin: !data.newReg
      });

      setIsUserSaved(true);
    },
    [
      logAmplitude,
      loadCaptchaToken,
      language,
      defaultCountryCode,
      isEnableWelcomePack,
      welcomePacks.length,
      tabIndex,
      saveUser,
      registrationHandlers
    ]
  );

  const handleSubmit = useCallback(
    async (data) => {
      setIsSaving(true);

      await performSaving(data);

      setIsSaving(false);
    },
    [performSaving]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{
        ...registerComponentsMap,
        [REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL]: AuthViaSocial,
        [REGISTER_COMPONENTS_TYPES.HAVE_AN_ACCOUNT]: HaveAnAccountField
      }}
      onSubmit={handleSubmit}
      formMethods={formMethods}
      placeErrorAfterSubmit={true}
      clearOnlyGlobalError={true}
      formProps={{
        isShowPhoneMask: true,
        defaultCountryCode,
        ...props
      }}
    >
      {tabIndex === 0 ? (
        <EmailInputField
          isAutoFocus={isDesktop}
          name="email"
          data-role="register-email-input"
          size="m"
          placeholder="register.steps.welcome.emailplaceholder"
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.EMAIL,
              parameters: ['register.error.emailvalidation']
            }
          ]}
          domains={domains}
          isDomainValidationEnabled={isEnabled}
          isClearErrorsOnChange={true}
          analyticsCallback={analyticsCallback}
        />
      ) : (
        <RegPhoneField
          inputRef={phoneInputRef}
          isAutoFocus={isDesktop}
          name="phone"
          data-role="register-page-phone-input"
          size="m"
          validationTypes={[
            {
              type: FORM_VALIDATION_TYPES.PHONE_WITH_CODE,
              parameters: [
                mapPhoneWithoutCode,
                {
                  cache: phoneValidationCache.current,
                  generateCacheKey: makePhoneValidatorCacheKey
                },
                {
                  allowedCodes: [defaultPhoneCode],
                  allowedCodesMessage: 'web.login.phone.errorwrongcountry'
                }
              ]
            }
          ]}
          phoneCodes={uaPhoneCode}
          formProps={{ dynamicValues: dynamicPhoneValues }}
          classNames={{
            wrapperClassName: styles.phoneInputWrapper
          }}
          onClick={strictPhoneCodeChange.onClick}
          onKeyDown={strictPhoneCodeChange.onKeyDown}
          beforeMaskedValueChange={
            uaPhoneCode && strictPhoneCodeChange.onBeforeMaskedValueChange
          }
          analyticsCallback={analyticsCallback}
        />
      )}
      <PasswordField
        name="password"
        placeholder="register.steps.welcome.passwordplaceholder"
        classNames={{ rulesListWrapper: styles.rulesListWrapper }}
        validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        data-role="register-password-input"
        showRulesOnChange={true}
        size="m"
        analyticsCallback={analyticsCallback}
        isOnChangeValidation={true}
        withStandardRules={true}
      />
      <PromoCode />
      <WelcomePackRadioSelect
        name="welcomePackId"
        data-role="welcome-pack-radio-select"
        SnippetComponent={HTMLSnippet}
        affiliateId={affiliateId}
        isEnableWelcomePack={isEnableWelcomePack}
      />
      <SubmitButton
        value="shortReg.register"
        data-role="register-submit-button"
        size="xl"
        processing={isSaving}
        disabled={isUserSaved}
        secondaryElement={
          <HaveAnAccount
            to={`${loginPage}?from=${ACTION_LOCATIONS.REGISTRATION_PAGE}`}
            text="register.steps.welcome.haveAnAccount"
            linkText="register.steps.welcome.login"
            linkColor="accent_color_5"
            textColor="txt_color_2"
            analyticAction={() => {
              logAmplitude({
                actionName: LOG_ACTIONS.REGISTRATION_CLICK_LOGIN
              });
              logAmplitude({
                actionName: LOG_ACTIONS.LOGIN_OPEN,
                attributes: {
                  entry_point: 'registration'
                }
              });
            }}
          />
        }
      />
      {validationErrorMessage && (
        <AlertNotification message={validationErrorMessage} type="error" />
      )}
      {authConfig?.isAuthViaSocialsEnabled && googleAuthElement}
      <CheckboxField
        name="confirmRulesAgreements"
        size="m"
        label="register.steps.welcome.age21"
        data-role="register-checkbox-confirm-age"
        analyticsCallback={analyticsCallback}
        validationTypes={[
          {
            type: FORM_VALIDATION_TYPES.REQUIRED,
            parameters: ['validators.requiredValidator.mandatoryProof']
          }
        ]}
        LabelComponent={
          <>
            <FieldLabel
              data-role="general-terms-link"
              link="https://www.favbet.ua/uk/offer_agreement/"
              linkText={t('web.registration.offeragreementlink')}
              firstText={t('web.registration.checkbox1')}
            />
            <FieldLabel
              data-role="registrantion-rules-link"
              link="https://www.favbet.ua/uk/terms_and_conditions/"
              linkText={t('web.registration.ruleslink')}
            />
            <FieldLabel
              data-role="privacy-policy-link"
              link="https://www.favbet.ua/uk/privacy_policy/"
              linkText={t('web.registration.privacypolicylink')}
            />
          </>
        }
        classNames={{ wrapperClassName: styles.checkboxWrapper }}
      />
      <CheckboxField
        name="confirmProcessingPersonalData"
        label="web.registration.checkbox2"
        size="m"
        data-role="register-checkbox-personal-info"
        validationTypes={[
          {
            type: FORM_VALIDATION_TYPES.REQUIRED,
            parameters: ['validators.requiredValidator.mandatoryProof']
          }
        ]}
        analyticsCallback={analyticsCallback}
        classNames={{ wrapperClassName: styles.checkboxWrapper }}
      />
      {isShowNeedHelp && (
        <NeedHelp
          needHelpText="web.register.needhelp.link"
          data-role="register-need-help"
        />
      )}
    </FormBuilder>
  );
};
