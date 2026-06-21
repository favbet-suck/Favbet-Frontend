import { useCallback, useMemo } from 'react';
import { find, isEmpty } from 'lodash-es';
import { Link } from '@alf/uikit';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
} from '@namespace/auth';
import { useReferenceStore, useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { generateLogin } from '@namespace/user';
import { useApiErrorFields } from '../../hooks/useApiErrorFields';

import styles from '../Welcome/index.module.css';

const InfoForm = ({
  onStepSuccess,
  onGoBack,
  defaultCountryCode,
  classNames = {},
  isShowNeedHelp,
  maxDateOffset,
  minDateOffset,
  ...props
}) => {
  const { formClassName = '', inputWithoutLabel = '' } = classNames;
  const registrationCountries = useReferenceStore('registrationCountries');

  const countriesOptions = useMemo(
    () =>
      registrationCountries.map(({ countryName, iso1Code }) => ({
        name: countryName,
        value: iso1Code
      })),
    [registrationCountries]
  );
  const {
    formData: {
      country = '',
      firstName = '',
      lastName = '',
      dateOfBirth = '',
      pin = '',
      username = '',
      email = ''
    },
    errorFields = []
  } = useStepperCtxStore(['formData', 'errorFields']);

  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const providedCountry = country || defaultCountryCode;
  const defaultFormCountry = providedCountry
    ? find(countriesOptions, ['value', providedCountry])
    : countriesOptions[0];
  const defaultValues = {
    country: defaultFormCountry?.value,
    firstName,
    lastName,
    dateOfBirth,
    pin,
    username
  };
  const { errorNotification } = useNotifications();
  const formMethods = useFormMethods({ defaultValues });
  const { setValue } = formMethods;

  const { apiErrorFields, clearAllErrorFields } =
    useApiErrorFields(errorFields);

  const generateUsername = async () => {
    const [error, result = {}] = await asyncAttempt(generateLogin, {
      email
    });

    if (result.data?.login && !error) {
      setValue('username', result.data.login);
    } else {
      errorNotification(t('accountingMessages.undefined'));
    }
  };
  const componentsList = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'username',
        enableTrimSpaces: true,
        placeholder: 'register.steps.personalInfo.username',
        size: 'm',
        'data-role': 'reg-input',
        hint: t('register.steps.personalInfo.usernameHint')
      },
      {
        type: FORM_COMPONENTS_TYPES.NAME_INPUT,
        name: 'firstName',
        placeholder: 'register.steps.personalInfo.firstName',
        size: 'm',
        'data-role': 'reg-first-name',
        isClearErrorsOnChange: true
      },
      {
        type: FORM_COMPONENTS_TYPES.NAME_INPUT,
        name: 'lastName',
        placeholder: 'register.steps.personalInfo.lastName',
        size: 'm',
        'data-role': 'reg-last-name',
        isClearErrorsOnChange: true
      },
      {
        type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
        label: 'register.steps.personalInfo.birthdate',
        name: 'dateOfBirth',
        placeholder: 'register.steps.personalInfo.birthdate',
        size: 'm',
        'data-role': 'reg-date-picker',
        isTypeSelect: true,
        hasDesktopSelect: true
      },
      {
        type: FORM_COMPONENTS_TYPES.PIN_CODE_INPUT,
        name: 'pin',
        placeholder: 'register.steps.personalInfo.oib',
        bottomElement: (
          <Link
            to="https://saznaj-oib.porezna-uprava.hr/"
            target="_blank"
            Component={LocalizedLink}
            breed="R"
            size="s"
            color="txt_link"
            decoration="underline"
          >
            {t('register.steps.personalInfo.whereOib')}
          </Link>
        ),
        size: 'm',
        'data-role': 'reg-oib',
        isClearErrorsOnChange: true
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'register.steps.continue',
        size: 'xl',
        'data-role': 'reg-continue-button',
        enableIsValid: true
      },
      {
        type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
        onGoBack,
        'data-role': 'reg-back-button'
      }
    ],
    [t]
  );

  const shouldAddNeedHelpComponent =
    isShowNeedHelp &&
    !componentsList.some(
      (item) => item.type === FORM_COMPONENTS_TYPES.NEED_HELP
    );

  if (shouldAddNeedHelpComponent) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.NEED_HELP,
      needHelpText: 'web.register.needhelp.link',
      'data-role': 'register-need-help',
      wrapperClassName: styles.helpHint
    });
  }

  const extendedComponentsList = useMemo(
    () => ({
      username: {
        inputLinkLabel:
          email.split('@')[0].length > 2
            ? t('web.register.personalInfo.generate')
            : null,
        onClick: clearAllErrorFields,
        onLinkClick: generateUsername,
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          FORM_VALIDATION_TYPES.USERNAME_ASYNC,
          {
            type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
            parameters: [
              /^[A-Za-z0-9]{3,20}$/,
              'register.steps.personalInfo.usernamePattern'
            ]
          }
        ],
        isOnChangeValidation: true
      },
      firstName: {
        onClick: clearAllErrorFields,
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          wrapperClassName: inputWithoutLabel
        }
      },
      lastName: {
        onClick: clearAllErrorFields,
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          wrapperClassName: inputWithoutLabel
        }
      },
      dateOfBirth: {
        onClick: clearAllErrorFields,
        classNames: {
          datePickerWrapperClassName: ''
        },
        format: DATE_FORMATS_TYPES.CLIENT_API,
        isOnChangeValidation: true,
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.BIRTH_DATE_VALIDATOR,
            parameters: [minDateOffset, maxDateOffset, f]
          }
        ]
      },
      pin: {
        onClick: clearAllErrorFields,
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
      }
    }),
    [inputWithoutLabel, DATE_FORMATS_TYPES.CLIENT_API]
  );

  const modifiedComponentsList = useMemo(
    () =>
      componentsList.map((item) => ({
        ...item,
        ...extendedComponentsList[item.name],
        customError:
          errorFields?.find((el) => el.key === item.name) &&
          apiErrorFields?.includes(item.name)
            ? `register.error.${
                errorFields.find((el) => el.key === item.name).errorCode
              }`
            : ''
      })),
    [componentsList, errorFields, extendedComponentsList, apiErrorFields]
  );

  const onSubmit = useCallback(
    (fields) => {
      if (!apiErrorFields || isEmpty(apiErrorFields)) {
        onStepSuccess(fields);
      }
    },
    [onStepSuccess, apiErrorFields, errorNotification, t]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap }}
      components={modifiedComponentsList}
      formConfig={{ defaultValues }}
      onSubmit={onSubmit}
      formMethods={formMethods}
      formProps={{
        minDateOffset,
        maxDateOffset,
        defaultCountryCode: defaultFormCountry || 'none',
        ...props
      }}
    />
  );
};

export default InfoForm;
