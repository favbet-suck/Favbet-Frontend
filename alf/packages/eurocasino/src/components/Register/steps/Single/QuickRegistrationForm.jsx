import { useCallback, useContext, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { registerComponentsMap } from '@namespace/auth';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import {
  usePhoneCode,
  useReferenceState,
  useReferenceStore,
  useStepperCtxStore
} from '@namespace/common';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import { useAddSearchParams } from '@namespace/router';
import { registerComponentsMap as customRegisterComponentsMap } from '../../constants';
import {
  buildEmailOnlyComponents,
  buildPhoneToggleComponents,
  buildQuickRegistrationFormComponents
} from './componentBuilders';
import { QUICK_REGISTRATION_TYPES } from './constants';
import { RegistrationTypeRadio } from './RegistrationTypeRadio';
import { useRegistrationType } from './useRegistrationType';

import styles from './index.module.css';

const EMPTY_FUNC = () => {};

export const QuickRegistrationForm = ({ defaultCountryCode = '' }) => {
  const formData = useStepperCtxStore('formData');
  const phoneValidationCache = useRef({});
  const [settings = {}] = useContext(SiteSettingsContext);

  const addSearchParams = useAddSearchParams();
  useReferenceState();

  const { otherSettings = {} } = settings;
  const {
    isRegistrationCheckboxAutofill = true,
    emailDomainValidation,
    registration = {}
  } = otherSettings;

  const {
    isPhoneRegistrationEnabled = false,
    defaultRegistrationType = 'email',
    supportedCountryCodes
  } = registration;

  const initialRegistrationType = defaultRegistrationType;

  const {
    secretQuestionAnswer = '',
    secretQuestion,
    phone: phoneFormData,
    promo = ''
  } = formData;

  const phone = useMemo(
    () =>
      phoneFormData || {
        isoCode: defaultCountryCode,
        number: '',
        code: ''
      },
    [defaultCountryCode, phoneFormData]
  );

  const { register } = useGeneralRoutes();
  const phoneCodes = useReferenceStore('phoneCodes');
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
        isoCode: defaultCountryCode,
        code: defaultPhoneCode,
        number: defaultPhoneCode
      }
    }),
    [defaultCountryCode, defaultPhoneCode]
  );

  const defaultValues = useMemo(
    () => ({
      secretQuestionAnswer,
      secretQuestion,
      phone,
      promo,
      confirmAge21: isRegistrationCheckboxAutofill,
      confirmRulesAgreements: isRegistrationCheckboxAutofill,
      confirmProcessingPersonalData: isRegistrationCheckboxAutofill,
      receiveNotifications: isRegistrationCheckboxAutofill
    }),
    [
      secretQuestionAnswer,
      secretQuestion,
      phone,
      promo,
      isRegistrationCheckboxAutofill
    ]
  );

  const formMethods = useFormMethods({ defaultValues });

  const { clearErrors, reset } = formMethods;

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
    defaultType: initialRegistrationType,
    isEnabled: isPhoneRegistrationEnabled,
    setShowExistingForm: EMPTY_FUNC,
    useUrl: false
  });

  const getRegistrationComponents = useCallback(() => {
    return isPhoneRegistrationEnabled
      ? buildPhoneToggleComponents({
          registrationType,
          phoneValidationCache,
          defaultPhoneCode,
          supportedPhoneCodes,
          dynamicPhoneValues,
          styles,
          domains,
          isEnabled,
          withoutPhoneValidation: true,
          withoutEmailValidation: true,
          inputSize: 'm',
          emailInputType: 'text'
        })
      : buildEmailOnlyComponents({
          domains,
          isEnabled,
          styles,
          withoutEmailValidation: true,
          inputSize: 'm',
          inputType: 'text'
        });
  }, [
    defaultPhoneCode,
    domains,
    dynamicPhoneValues,
    isEnabled,
    isPhoneRegistrationEnabled,
    phoneValidationCache,
    registrationType,
    supportedPhoneCodes
  ]);

  const componentsList = useMemo(() => {
    return buildQuickRegistrationFormComponents({
      getRegistrationComponents,
      styles
    });
  }, [getRegistrationComponents]);

  const handleSubmit = useCallback(
    (data) => {
      addSearchParams(
        {
          type: registrationType,
          ...(registrationType === QUICK_REGISTRATION_TYPES.PHONE
            ? { ...data.phone }
            : { email: data.email })
        },
        register,
        true
      );
    },
    [registrationType, register, addSearchParams]
  );

  return (
    <>
      {isPhoneRegistrationEnabled && (
        <Box className={styles.registrationTypeRadioWrapper}>
          <RegistrationTypeRadio
            type={registrationType}
            onChange={onRegistrationTypeChange}
            tabsClassName={styles.tabsClassName}
          />
        </Box>
      )}
      <FormBuilder
        wrapperClassName={clsx(
          isPhoneRegistrationEnabled &&
            styles.formClassNameWithPhoneRegistration,
          styles.quickRegistrationFormWrapper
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
          defaultCountryCode
        }}
      />
    </>
  );
};
