import { useMemo } from 'react';
import { phoneFormField } from '@namespace/account';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
} from '@namespace/auth';
import {
  usePhoneCode,
  useReferenceStore,
  useStepperCtxActions,
  useStepperCtxStore
} from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { MAX_DATE_OFFSET, MIN_DATE_OFFSET } from '@namespace/user';
import { getPhoneNumberFieldValue } from './utils/getPhoneNumberFieldValue';

const Step2 = ({
  onStepSuccess,
  onGoBack,
  defaultCountryCode = '',
  classNames = {},
  isShowNeedHelp,
  setFormData,
  ...props
}) => {
  const phoneCodes = useReferenceStore('phoneCodes');

  const { formClassName = '', inputWithoutLabel = '' } = classNames;
  const { formData, errorFields = [] } = useStepperCtxStore([
    'formData',
    'errorFields'
  ]);
  const { SET_ERROR_CODE } = useStepperCtxActions();

  const defaultPhoneCode = usePhoneCode(formData.country);

  const {
    firstName = '',
    lastName = '',
    birthdate = '',
    gender = 'mr'
  } = formData;

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const defaultValues = {
    firstName,
    lastName,
    birthdate,
    gender,
    phone: {
      isoCode: defaultCountryCode,
      number: defaultPhoneCode
    }
  };

  const methods = useFormMethods({ defaultValues });

  const dynamicValues = useMemo(() => {
    const phoneNumber = getPhoneNumberFieldValue({
      formData: {
        country: formData.country,
        phone: formData.phone
      },
      defaultPhoneCode
    });

    return {
      phone: phoneFormField(phoneCodes, phoneNumber)
    };
  }, [formData.country, formData.phone, defaultPhoneCode, phoneCodes]);

  const componentsList = useMemo(
    () => [
      {
        type: FORM_COMPONENTS_TYPES.NAME_INPUT,
        name: 'firstName',
        'data-role': 'firstName',
        label: 'register.steps.welcome.personalInfo.personalinfo',
        placeholder: 'register.steps.welcome.personalInfo.firstname',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        size: 'm',
        isOnChangeValidation: true
      },
      {
        type: FORM_COMPONENTS_TYPES.NAME_INPUT,
        name: 'lastName',
        'data-role': 'lastName',
        placeholder: 'register.steps.welcome.personalInfo.lastname',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          wrapperClassName: inputWithoutLabel
        },
        size: 'm',
        isOnChangeValidation: true
      },
      {
        type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
        name: 'birthdate',
        'data-role': 'birthdate',
        placeholder: 'register.steps.welcome.personalInfo.birthdate',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          datePickerContainerClassName: inputWithoutLabel,
          datePickerWrapperClassName: ''
        },
        size: 'm'
      },
      {
        type: FORM_COMPONENTS_TYPES.GENDER_BUTTONS_GROUP,
        name: 'gender',
        'data-role': 'gender',
        label: 'register.steps.welcome.personalinfo.gender',
        elements: [
          {
            label: 'register.steps.welcome.personalInfo.man',
            'data-role': 'gender-mr',
            value: 'mr',
            iconName: 'icons/general/item/men'
          },
          {
            label: 'register.steps.welcome.personalInfo.woman',
            'data-role': 'gender-ms',
            value: 'ms',
            iconName: 'icons/general/item/woman'
          }
        ],
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
      },
      {
        type: FORM_COMPONENTS_TYPES.REG_PHONE,
        name: 'phone',
        'data-role': 'phone',
        label: 'register.steps.welcome.personalInfo.mobile',
        validationTypes: [
          FORM_VALIDATION_TYPES.REQUIRED,
          {
            type: FORM_VALIDATION_TYPES.MIN_LENGTH_AND_CHECKPHONE_VALIDATOR,
            parameters: [3, 'validators.requiredValidator', (v) => v.number]
          }
        ],
        formProps: { dynamicValues },
        size: 'm',
        isShowPhoneMask: false,
        onChange: () => {
          SET_ERROR_CODE('', false);
        }
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        'data-role': 'continue',
        value: 'register.steps.continue',
        size: 'xl'
      },
      {
        type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
        'data-role': 'back',
        label: 'register.steps.welcome.back',
        onGoBack
      }
    ],
    [dynamicValues, onGoBack, inputWithoutLabel]
  );

  const modifiedComponentsList = useMemo(
    () =>
      componentsList.map((item) => ({
        ...item,
        customError: errorFields?.find((el) => el.key === item.name)?.message
      })),
    [componentsList, errorFields]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      components={modifiedComponentsList}
      componentsMap={registerComponentsMap}
      formConfig={{ defaultValues }}
      onSubmit={onStepSuccess}
      formMethods={methods}
      formProps={{
        ...props,
        defaultCountryCode,
        minDateOffset,
        maxDateOffset
      }}
    />
  );
};

export default Step2;
