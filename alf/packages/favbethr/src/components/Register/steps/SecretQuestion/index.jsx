import { useCallback, useMemo, useState } from 'react';
import {
  callGtmEvent,
  GTM_EVENT,
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  RECAPTCHA_PLACE,
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap,
  useReCaptcha
} from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useSearchParams } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';
import {
  STEP_COMPONENTS_TYPES,
  stepComponentsMap
} from './components/constants';

import styles from './index.module.css';

const SecretQuestions = ({
  onGoBack,
  onGoToStep,
  classNames = {},
  isShowNeedHelp,
  ...props
}) => {
  const { formClassName = '' } = classNames;
  const { t, f, language } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const saveUser = useSaveUser();
  const formData = useStepperCtxStore('formData');

  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);

  const {
    confirmAge = true,
    receiveNotifications = false,
    politicalStatus = false,
    politicallyExposed = null,
    politicalDuty = null,
    sourceOfTheAssets = null,
    promo = '',
    city = '',
    address = '',
    iban = '',
    zip = ''
  } = formData;
  const defaultValues = {
    confirmAge,
    receiveNotifications,
    politicalStatus,
    politicallyExposed,
    politicalDuty,
    sourceOfTheAssets,
    customInputName: '',
    promo,
    city,
    address,
    iban,
    zip
  };
  const methods = useFormMethods({ defaultValues });
  const {
    formState: { isSubmitting }
  } = methods;
  const [isProcessing, setIsProcessing] = useState(false);
  const isLoading = isSubmitting || isProcessing;
  const { setError } = methods;
  const [politicalStatusState, setPoliticalStatus] = useState(politicalStatus);
  const { profileDocuments } = useGeneralRoutes();
  const { postConversionType } = useOtherSettings();
  const { successNotification } = useNotifications();

  const onSuccess = useCallback(() => {
    successNotification(t('web.registration.notification.success'));
  }, [successNotification, t]);

  const { login } = useLogin({ onSuccess });

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'city',
      label: 'register.steps.personalInfo.address',
      placeholder: 'register.steps.personalInfo.city',
      size: 'm',
      'data-role': 'reg-city'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'address',
      placeholder: 'register.steps.personalInfo.address',
      size: 'm',
      'data-role': 'reg-address'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'zip',
      placeholder: 'register.steps.personalInfo.zip',
      size: 'm',
      'data-role': 'reg-zip'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'iban',
      placeholder: 'register.steps.personalInfo.iban',
      enableTrimSpaces: true,
      size: 'm',
      'data-role': 'reg-iban'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      placeholder: 'register.steps.welcome.promoCode',
      size: 'm',
      'data-role': 'reg-promo-code'
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      size: 'm',
      name: 'politicalStatus',
      label: 'register.steps.secretQuestion.politicalStatus',
      'data-role': 'reg-political-status'
    },
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'politicallyExposed',
      label: 'register.steps.secretQuestion.exposure_type',
      direction: 'column',
      elements: [
        {
          label: 'register.steps.secretQuestion.exposure_type1',
          value: t('register.steps.secretQuestion.exposure_type1')
        },
        {
          label: 'register.steps.secretQuestion.exposure_type2',
          value: t('register.steps.secretQuestion.exposure_type2')
        },
        {
          label: 'register.steps.secretQuestion.exposure_type3',
          value: t('register.steps.secretQuestion.exposure_type3')
        }
      ],
      'data-role': 'reg-exposure-type'
    },
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'politicalDuty',
      label: 'register.steps.secretQuestion.political_duty',
      direction: 'column',
      elements: [
        {
          label: 'register.steps.secretQuestion.political_duty1',
          value: t('register.steps.secretQuestion.political_duty1')
        },
        {
          label: 'register.steps.secretQuestion.political_duty2',
          value: t('register.steps.secretQuestion.political_duty2')
        },
        {
          label: 'register.steps.secretQuestion.political_duty3',
          value: t('register.steps.secretQuestion.political_duty3')
        },
        {
          label: 'register.steps.secretQuestion.political_duty4',
          value: t('register.steps.secretQuestion.political_duty4')
        },
        {
          label: 'register.steps.secretQuestion.political_duty5',
          value: t('register.steps.secretQuestion.political_duty5')
        },
        {
          label: 'register.steps.secretQuestion.political_duty6',
          value: t('register.steps.secretQuestion.political_duty6')
        },
        {
          label: 'register.steps.secretQuestion.political_duty7',
          value: t('register.steps.secretQuestion.political_duty7')
        },
        {
          label: 'register.steps.secretQuestion.political_duty8',
          value: t('register.steps.secretQuestion.political_duty8')
        },
        {
          label: 'register.steps.secretQuestion.political_duty9',
          value: t('register.steps.secretQuestion.political_duty9')
        },
        {
          label: 'register.steps.secretQuestion.political_duty10',
          value: t('register.steps.secretQuestion.political_duty10')
        },
        {
          label: 'register.steps.secretQuestion.political_duty11',
          value: t('register.steps.secretQuestion.political_duty11')
        },
        {
          label: 'register.steps.secretQuestion.political_duty12',
          value: t('register.steps.secretQuestion.political_duty12')
        }
      ],
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      'data-role': 'reg-political-duty'
    },
    {
      type: STEP_COMPONENTS_TYPES.SOURCE_OF_THE_ASSETS_FIELD,
      name: 'sourceOfTheAssets',
      label: 'register.steps.secretQuestion.source_of_assets',
      elements: [
        {
          label: 'register.steps.secretQuestion.source_of_assets1',
          value: t('register.steps.secretQuestion.source_of_assets1')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets2',
          value: t('register.steps.secretQuestion.source_of_assets2')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets3',
          value: t('register.steps.secretQuestion.source_of_assets3')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets4',
          value: t('register.steps.secretQuestion.source_of_assets4')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets5',
          value: t('register.steps.secretQuestion.source_of_assets5')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets6',
          value: t('register.steps.secretQuestion.source_of_assets6')
        },
        {
          label: 'register.steps.secretQuestion.source_of_assets7',
          value: t('register.steps.secretQuestion.source_of_assets7')
        }
      ],
      'data-role': 'reg-source-assets'
    },
    {
      type: STEP_COMPONENTS_TYPES.CONFIRM_AGE_FIELD,
      name: 'confirmAge',
      size: 'm',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.confirmAge']
        }
      ],
      'data-role': 'reg-confirm-age'
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      size: 'm',
      name: 'receiveNotifications',
      label: 'register.steps.secretQuestion.receiveNotifications',
      'data-role': 'reg-receive-notifications'
    },
    {
      id: 'submit',
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.secretQuestion.register',
      size: 'xl',
      'data-role': 'reg-submit-button',
      disabled: isLoading,
      enableIsValid: true
    },
    {
      type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
      onGoBack,
      'data-role': 'reg-back-button'
    }
  ];

  if (isShowNeedHelp) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.NEED_HELP,
      needHelpText: 'web.register.needhelp.link',
      'data-role': 'register-need-help',
      wrapperClassName: styles.helpHint
    });
  }

  const extendedComponentsList = {
    city: {
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CITY
      ]
    },
    address: {
      classNames: { wrapperClassName: styles.addressWrapper },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.ADDRESS
      ]
    },
    zip: {
      classNames: { wrapperClassName: styles.addressWrapper },
      maxLength: 6,
      transformValue: (value) => value.replace(/\D/g, '').slice(0, 6),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.ZIP_CODE,
        FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [6]
        },
        {
          type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
          parameters: [4, 'validators.postalCodeLength']
        }
      ]
    },
    iban: {
      validationTypes: [
        FORM_VALIDATION_TYPES.IBAN_ASYNC,
        FORM_VALIDATION_TYPES.REQUIRED
      ]
    },
    politicalStatus: {
      onChange: setPoliticalStatus
    },
    politicallyExposed: {
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.politicallyExposedControlWrapper,
        groupLabelClassName: styles.radioGroupLabel,
        groupClassName: styles.radioGroup,
        inputClassName: styles.radioClassName,
        labelTextClassName: styles.radioLabelText,
        className: styles.radioWrapper
      }
    },
    politicalDuty: {
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.controlWrapper,
        groupLabelClassName: styles.radioGroupLabel,
        groupClassName: styles.radioGroup,
        inputClassName: styles.radioClassName,
        labelTextClassName: styles.radioLabelText,
        className: styles.radioWrapper
      }
    },
    sourceOfTheAssets: {
      classNames: {
        wrapperClassName: styles.controlWrapper,
        groupLabelClassName: styles.radioGroupLabel,
        groupClassName: styles.radioGroup,
        inputClassName: styles.radioClassName,
        labelTextClassName: styles.radioLabelText,
        className: styles.radioWrapper,
        customInputClassName: styles.customInputClassName
      }
    }
  };

  const mergedComponentsList = useMemo(
    () =>
      componentsList.map((component) => ({
        ...component,
        ...extendedComponentsList[component.name || component.id]
      })),
    []
  );

  const modifiedComponentsList = useMemo(() => {
    if (!politicalStatusState) {
      const politicalStatusFields = [
        'sourceOfTheAssets',
        'politicalDuty',
        'politicallyExposed'
      ];
      return mergedComponentsList.filter(
        (component) => !politicalStatusFields.includes(component.name)
      );
    }

    return mergedComponentsList;
  }, [mergedComponentsList, politicalStatusState]);

  const convertToServer = useCallback(
    (date) =>
      f
        .getDateTime({
          date,
          format: DATE_FORMATS_TYPES.CLIENT_API,
          fromUTC: true
        })
        .toFormat(DATE_FORMATS_TYPES.API),
    [f, DATE_FORMATS_TYPES]
  );
  const { from: locationFrom } = useSearchParams();
  const submit = useCallback(
    async (fields) => {
      if (isProcessing) {
        return;
      }
      setIsProcessing(true);
      const reCaptchaData = await loadCaptchaToken();
      const formFields = {
        ...formData,
        ...fields
      };
      const inputFields = {
        ...formFields,
        phone: formFields.phoneNumber,
        birthdate: convertToServer(formFields.dateOfBirth),
        documentDate: convertToServer(formFields.documentDate),
        language,
        reCaptchaData
      };
      const [error, data] = await asyncAttempt(saveUser, inputFields);

      if (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });

        const fieldsOnSteps = {
          1: ['email', 'password', 'phoneNumber'],
          2: ['pin', 'dateOfBirth', 'lastName', 'firstName', 'username']
        };

        const lastStepFields = ['city', 'adress', 'zip', 'iban', 'promo'];

        const stepToGo = Math.min(
          ...error.map((e) => {
            for (const [step, stepFields] of Object.entries(fieldsOnSteps)) {
              if (stepFields.includes(e.key)) {
                return Number(step);
              }
            }
            return Infinity;
          })
        );

        if (stepToGo !== Infinity) {
          onGoToStep(formFields, stepToGo, error);
        }
        error.forEach((err) => {
          if (lastStepFields.includes(err.key)) {
            const normalizedErrorKey =
              err.key === 'adress' ? 'address' : err.key;
            setError(
              normalizedErrorKey,
              'manual',
              `register.error.${err.errorCode}`
            );
          }
        });
      }

      if (data?.userInfo) {
        login({
          username: formData.email,
          password: formData.password,
          nextPage: profileDocuments,
          withAutoLogin: false
        });
        callGtmEvent(GTM_EVENT.REGISTRATION_CR, {
          event_category: 'Conversions',
          event_label: GTM_EVENT.REGISTRATION_CR
        });
        logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
          country: formFields.country,
          userId: data.userInfo.id,
          location: locationFrom || '',
          language
        });
        logPostConversionTracking(
          LOG_ACTIONS.POST_REGISTRATION,
          postConversionType
        );
      }
      setIsProcessing(false);
    },
    [
      saveUser,
      convertToServer,
      formData,
      language,
      locationFrom,
      login,
      onGoToStep,
      profileDocuments,
      loadCaptchaToken,
      setError
    ]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap, ...stepComponentsMap }}
      components={modifiedComponentsList}
      formMethods={methods}
      onSubmit={submit}
      formProps={{
        ...props,
        isLoading
      }}
    />
  );
};

export default SecretQuestions;
