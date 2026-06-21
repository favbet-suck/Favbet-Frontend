import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { defaults, isUndefined, omitBy } from 'lodash-es';
import { Box } from '@alf/uikit';
import { makeHandlePhoneKeyDown } from '@namespace/account/src/components/PhoneAndEmailVerification/utils/makeHandlePhoneKeyDown';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  logAction,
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
  Button,
  CheckboxField,
  EmailInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  InputField,
  NeedHelp,
  PasswordField,
  RegPhoneField,
  setFormErrors,
  SubmitButton,
  useFormMethods,
  WelcomePackRadioSelect
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { HTMLSnippet } from '@namespace/snippets';
import {
  passwordRecoveryByPhone,
  useLogin,
  useSaveUser
} from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { passwordRulesList } from '../../../../../constants/forms';
import { REGISTER_COMPONENTS_TYPES } from '../../../constants';
import { HaveAnAccountField } from '../../components/HaveAnAccountField';
import { confirmForgotPassword, initiateForgotPassword } from '../api';
import { useExistingPhoneReset } from '../hooks/useExistingPhoneReset';
import { useRegisterSuccessRedirectLink } from '../hooks/useRegisterSuccessRedirectLink';
import { useRegistrationHandlers } from '../hooks/useRegistrationHandlers';
import { PromoCode } from '../PromoCode';

import styles from './index.module.css';

const numberWithoutCode = (phone) => phone.number.replace(phone.code, '');
const makePhoneValidatorCacheKey = ({ number = '' }) => number;

const ERROR_CODES = {
  DUPLICATE_PHONE: new Set(['accounting_error_300', 1820]),
  WRONG_CODE: 'pds_1806',
  BLOCKED: 'pds_1805'
};

const ERROR_CODES_RECOVERY_BY_EMAIL = {
  pds_1805: 'web.forgotpassword.phone.errorwrongcode',
  pds_1807: 'pds_1807',
  'pds_-24': 'pds_-24',
  'pds_-23': 'pds_-23',
  bff_error_9: 'bff_error_9',
  bff_error_10: 'bff_error_10',
  uac_error_9: 'uac_error_9',
  uac_error_10: 'uac_error_10'
};

export const RegisterForm = ({
  tabIndex,
  classNames = {},
  showExistingForm,
  setShowExistingForm,
  ...props
}) => {
  const TAB_IS_PHONE = tabIndex === 1;
  const TAB_IS_EMAIL = tabIndex === 0;
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const successRegisterRedirectLink = useRegisterSuccessRedirectLink();
  const [isUserSaved, setIsUserSaved] = useState(false);
  const { defaultCountryCode = '', isShowNeedHelp } = props;
  const { formClassName = '' } = classNames;
  const { language, t } = useI18n();
  const formData = useStepperCtxStore('formData');
  const [settings = {}] = useContext(SiteSettingsContext);
  const { otherSettings = {}, welcomePacks = [] } = settings;
  const { isRegistrationCheckboxAutofill = true, isEnableWelcomePack = true } =
    otherSettings;

  const { secretQuestionAnswer = '', secretQuestion, promo = '' } = formData;
  const { errorNotification } = useNotifications();
  const { login: loginPage } = useGeneralRoutes();
  const { emailDomainValidation, isBffRequest = true } = useOtherSettings();
  const { domains, isEnabled } = emailDomainValidation;
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);
  const saveUser = useSaveUser();
  const { isMobile } = useDeviceStore();
  const { bTag: { affiliateId = '' } = {} } = useUserSettings(['bTag']);

  const { login } = useLogin();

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
  const { setError, getFieldState, getValues, watch, setValue } = formMethods;
  const logAmplitude = useLogAmplitude();
  const { isDesktop } = useDeviceStore();

  const watchPhone = watch('phone');
  const handlePhoneKeyDown = makeHandlePhoneKeyDown({
    preventCodeChange: true,
    currentPhoneCode: watchPhone?.code
  });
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

  const resetEmailPasswordFieldsHandler = useCallback(() => {
    logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY_GET_CODE);
    const { email } = getValues();
    initiateForgotPassword({
      email,
      isBffRequest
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
        errorNotification(t(`accountingmessages.${error.errorCode}`));
      });
  }, [getValues, setShowExistingForm, errorNotification, t, isBffRequest]);

  const registrationHandlers = useRegistrationHandlers({
    defaultCountryCode,
    login,
    onError: (errors) => {
      setFormErrors({
        errors,
        setError
      });
    },
    resetEmailPasswordFieldsHandler
  });

  const checkPhoneExist = useCallback(
    async (errorProps) => {
      const errorsArray = Array.isArray(errorProps)
        ? errorProps
        : errorProps?.errors || [];
      if (!Array.isArray(errorsArray)) {
        return false;
      }

      const hasDuplicate = errorsArray.some(
        ({ key, errorCode, firstReg = true } = {}) => {
          if ((key === 'phone' || key === 'phoneNumber') && firstReg) {
            return ERROR_CODES.DUPLICATE_PHONE.has(errorCode);
          }
          return false;
        }
      );

      if (!hasDuplicate) {
        return null;
      }

      const currentPhoneNumber = Number(getValues('phone')?.number);

      if (currentPhoneNumber) {
        const [error, data] = await asyncAttempt(
          passwordRecoveryByPhone,
          currentPhoneNumber
        );

        if (data) {
          setShowExistingForm(true);
        } else if (error) {
          errorNotification(t('web.registration.phone.somethingwentwrong'));
        }
      }
      return null;
    },
    [getValues, setShowExistingForm, errorNotification, t]
  );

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

    if (TAB_IS_EMAIL) {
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

      if (TAB_IS_EMAIL) {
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
        if (TAB_IS_PHONE) {
          await checkPhoneExist(error);
        }
        registrationHandlers.onError(error);
        return;
      }

      registrationHandlers.onSuccess({
        fields,
        userId: data?.userInfo?.id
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
      TAB_IS_EMAIL,
      TAB_IS_PHONE,
      saveUser,
      registrationHandlers,
      checkPhoneExist,
      setShowExistingForm
    ]
  );

  const handleSubmit = useCallback(
    async (data) => {
      if (!showExistingForm) {
        setIsSaving(true);

        await performSaving(data);

        setIsSaving(false);
      }
    },
    [performSaving, showExistingForm]
  );

  const clearForm = useCallback(() => {
    setValue('existingPhoneNote', '');
    setValue('existingEmailNote', '');
    setValue('phone', {
      number: '380',
      code: defaultPhoneCode,
      isoCode: defaultCountryCode
    });
    setValue('email', '');
    setValue('password', '');
  }, [setValue, defaultPhoneCode, defaultCountryCode]);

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

  const handleSendChangePasswordLinkToExistingEmail = useCallback(async () => {
    const { password, existingEmailNote, email } = getValues();
    logAction(LOG_ACTIONS.FORGOT_PASSWORD_EMAIL_TRY, {
      type: 'email'
    });
    if (!existingEmailNote || existingEmailNote.trim().length === 0) {
      setError('existingEmailNote', {
        message: t('web.forgotpassword.phone.error.required')
      });
      return;
    }
    setIsLoading(true);
    await confirmForgotPassword({
      email,
      code: existingEmailNote,
      password,
      isBffRequest
    })
      .then(() => {
        login({
          nextPage: successRegisterRedirectLink,
          username: email,
          password,
          type: 'email'
        });
        logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD, {
          email,
          type: 'email'
        });
      })
      .catch((error) => {
        const errorCode = error?.errorCode;
        if (
          [
            ERROR_CODES_RECOVERY_BY_EMAIL.uac_error_9,
            ERROR_CODES_RECOVERY_BY_EMAIL.bff_error_9
          ].includes(errorCode)
        ) {
          login({
            nextPage: successRegisterRedirectLink,
            username: email,
            password,
            type: 'email'
          });
          logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD, {
            email,
            type: 'email',
            oldPassword: true
          });
          return;
        }

        const translatedMessage = t(`accountingmessages.${errorCode}`);
        errorNotification(translatedMessage);

        logAction(LOG_ACTIONS.SUCCESS_FORGOT_PASSWORD_FAILED, {
          email,
          type: 'email',
          errorCode,
          errorMessage: error.errorMessage
        });
        if (
          ![
            ERROR_CODES_RECOVERY_BY_EMAIL.uac_error_10,
            ERROR_CODES_RECOVERY_BY_EMAIL.bff_error_10
          ].includes(errorCode)
        ) {
          clearForm();
          setShowExistingForm(false);
        }
      });
    setIsLoading(false);
  }, [
    getValues,
    setError,
    t,
    login,
    successRegisterRedirectLink,
    errorNotification,
    clearForm,
    setShowExistingForm,
    isBffRequest
  ]);

  useEffect(() => {
    clearForm();
  }, [tabIndex, clearForm]);

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{
        ...registerComponentsMap,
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
      {TAB_IS_EMAIL && !showExistingForm && (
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
      )}
      {!showExistingForm && TAB_IS_PHONE && (
        <RegPhoneField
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
          onKeyDown={handlePhoneKeyDown}
          analyticsCallback={analyticsCallback}
        />
      )}
      {showExistingForm && TAB_IS_PHONE && (
        <Box direction="column" gap="ms">
          <InputField
            name="existingPhoneNote"
            size="m"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSendCodeToExistingPhone();
              }
            }}
            label={t('web.forgotpassword.phone.placeholder')}
            data-role="register-existing-phone-input"
            isClearErrorsOnChange={true}
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
          />
          <Button
            value="web.forgotpassword.phone.buttonsend"
            size="xl"
            disabled={isLoading || isUserSaved}
            isLoading={isLoading}
            onClick={handleSendCodeToExistingPhone}
          />
        </Box>
      )}
      {TAB_IS_EMAIL && showExistingForm && (
        <Box direction="column" gap="ms">
          <InputField
            name="existingEmailNote"
            size="m"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSendChangePasswordLinkToExistingEmail();
              }
            }}
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
            label={t('web.forgotpassword.email.placeholder')}
          />
          <Button
            value="web.forgotpassword.phone.buttonsend"
            size="xl"
            disabled={isLoading}
            isLoading={isLoading}
            data-role="register-existing-phone-ok"
            onClick={handleSendChangePasswordLinkToExistingEmail}
          />
        </Box>
      )}
      {!showExistingForm && (
        <>
          <PasswordField
            name="password"
            placeholder="register.steps.welcome.passwordplaceholder"
            classNames={{ rulesListWrapper: styles.rulesListWrapper }}
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
            rulesList={passwordRulesList}
            data-role="register-password-input"
            showRulesOnChange={true}
            size="m"
            analyticsCallback={analyticsCallback}
            isOnChangeValidation={true}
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
          <CheckboxField
            name="confirmRulesAgreements"
            size={isMobile ? 's' : 'm'}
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
                  link="/uk/offer_agreement/"
                  linkText={t('web.registration.offeragreementlink')}
                  firstText={t('web.registration.checkbox1')}
                />
                <FieldLabel
                  data-role="registrantion-rules-link"
                  link="/uk/terms_and_conditions/"
                  linkText={t('web.registration.ruleslink')}
                />
                <FieldLabel
                  data-role="privacy-policy-link"
                  link="/uk/privacy_policy/"
                  linkText={t('web.registration.privacypolicylink')}
                />
              </>
            }
            classNames={{ wrapperClassName: styles.checkboxWrapper }}
          />
          <CheckboxField
            name="confirmProcessingPersonalData"
            label="web.registration.checkbox2"
            size={isMobile ? 's' : 'm'}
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
        </>
      )}
      {showExistingForm && (
        <>
          <Button
            value="web.forgotpassword.form.buttonback"
            size="m"
            intent="quaternary"
            actionType="color3"
            data-role="register-existing-form-back"
            onClick={() => {
              setShowExistingForm(false);
              clearForm();
            }}
          />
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
        </>
      )}
      {isShowNeedHelp && (
        <NeedHelp
          needHelpText="web.register.needhelp.link"
          data-role="register-need-help"
        />
      )}
    </FormBuilder>
  );
};
