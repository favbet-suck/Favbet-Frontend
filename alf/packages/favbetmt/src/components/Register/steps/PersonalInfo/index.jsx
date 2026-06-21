import { useEffect, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { find } from 'lodash-es';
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
import { COMPONENTS_TYPES, componentsMap } from '../../constants';

import styles from './index.module.css';

const InfoForm = ({
  onStepSuccess,
  onGoBack,
  defaultCountryCode,
  classNames = {},
  autoSetPhoneIfCountryChanged = false,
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
  const formRef = useRef(false);
  const formData = useStepperCtxStore('formData');
  const {
    country = '',
    firstName = '',
    lastName = '',
    middleName = '',
    gender = 'mr',
    birthdate = '',
    city = '',
    address = '',
    zip = '',
    phone = { number: '', isoCode: '', code: '' }
  } = formData;
  const providedCountry = country || defaultCountryCode;
  const defaultFormCountry = providedCountry
    ? find(countriesOptions, ['value', providedCountry])
    : countriesOptions[0];
  const defaultValues = {
    country: defaultFormCountry?.value,
    firstName,
    lastName,
    middleName,
    birthdate,
    phone,
    gender,
    city,
    address,
    zip
  };

  const formMethods = useFormMethods({ defaultValues });
  const { watch, setValue } = formMethods;
  const countryFieldValue = watch('country');

  useEffect(() => {
    setValue('phone', {
      isoCode: phone.isoCode || countryFieldValue || country,
      code: phone.code || '',
      number: phone.number || ''
    });
  }, []);

  useEffect(() => {
    if (formRef.current) {
      setValue('phone', {
        isoCode: (autoSetPhoneIfCountryChanged && countryFieldValue) || country,
        code: defaultValues.country === countryFieldValue ? phone.code : '',
        number: defaultValues.country === countryFieldValue ? phone.number : ''
      });
    }
    formRef.current = true;
  }, [countryFieldValue]);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_COUNTRY_SELECT,
      name: 'country',
      label: 'register.steps.personalInfo.selectCountry',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'lastName',
      label: 'register.steps.personalInfo.enterPersonals',
      placeholder: 'register.steps.personalInfo.lastName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'firstName',
      placeholder: 'register.steps.personalInfo.firstName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: inputWithoutLabel
      },
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.GENDER_BUTTONS_GROUP,
      name: 'gender',
      label: 'register.steps.personalInfo.gender',
      elements: [
        {
          label: 'register.steps.personalInfo.man',
          value: 'mr',
          iconName: 'icons/general/item/men'
        },
        {
          label: 'register.steps.personalInfo.woman',
          value: 'ms',
          iconName: 'icons/general/item/woman'
        }
      ],
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      label: 'register.steps.personalInfo.birthdate',
      name: 'birthdate',
      placeholder: 'register.steps.personalInfo.birthdate',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_PHONE,
      name: 'phone',
      label: 'register.steps.personalInfo.mobile',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.MIN_LENGTH_AND_CHECKPHONE_VALIDATOR,
          parameters: [3, 'validators.requiredValidator', (v) => v.number]
        }
      ],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'city',
      label: 'register.steps.personalInfo.address',
      placeholder: 'register.steps.personalInfo.city',
      size: 'm',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CITY
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'address',
      placeholder: 'register.steps.personalInfo.address',
      size: 'm',
      classNames: {
        wrapperClassName: inputWithoutLabel
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.ADDRESS,
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [150]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'zip',
      placeholder: 'register.steps.personalInfo.zip',
      classNames: {
        wrapperClassName: inputWithoutLabel
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.ZIP_CODE
      ],
      size: 'm'
    },
    {
      type: COMPONENTS_TYPES.TERMS_LINK,
      name: 'termsLink'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.continue',
      size: 'xl'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
      onGoBack
    }
  ];

  return (
    <FormBuilder
      wrapperClassName={clsx(formClassName, styles.formClassName)}
      components={componentsList}
      componentsMap={{ ...registerComponentsMap, ...componentsMap }}
      formMethods={formMethods}
      onSubmit={onStepSuccess}
      formProps={{
        defaultCountryCode:
          (autoSetPhoneIfCountryChanged && countryFieldValue) ||
          providedCountry,
        isShowPhoneMask: true,
        ...props
      }}
    />
  );
};

export default InfoForm;
