import { useCallback } from 'react';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
} from '@namespace/auth';
import {
  useGeneralRoutes,
  useOtherSettings,
  useSiteSettings
} from '@namespace/cms';
import { useStepperCtxActions, useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import {
  MAX_DATE_OFFSET,
  MIN_DATE_OFFSET,
  useLogin,
  useSaveUser
} from '@namespace/user';
import { useUserSettings } from '@namespace/user/src/store';
import { handleSubmitFactory } from './utils';

const Step3 = ({
  onStepSuccess,
  onGoBack,
  defaultCountryCode = '',
  classNames = {},
  isShowNeedHelp,
  ...props
}) => {
  const { language } = useI18n();
  const { welcomePacks = [] } = useSiteSettings();

  const { bTag = {} } = useUserSettings(['bTag']);
  const { affiliateId } = bTag;
  const { formClassName = '' } = classNames;
  const formData = useStepperCtxStore('formData');
  const { city = '', address = '', zip = '', promo = '' } = formData;
  const { GO_TO_STEP } = useStepperCtxActions();

  const { registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const { postConversionType, isEnableWelcomePack = true } = useOtherSettings();
  const saveUser = useSaveUser();
  const { from: locationFrom } = useSearchParams();

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const defaultValues = {
    city,
    address,
    zip,
    promo,
    ...(isEnableWelcomePack && welcomePacks.length
      ? { welcomePackId: String(welcomePacks[0]?.welcomePackId) }
      : {})
  };

  const methods = useFormMethods({ defaultValues });
  const { setError } = methods;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'city',
      'data-role': 'city',
      label: 'register.steps.welcome.personalInfo.address',
      placeholder: 'register.steps.welcome.personalInfo.cityplaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      'data-role': 'address',
      name: 'address',
      placeholder: 'register.steps.welcome.personalInfo.addressplaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      'data-role': 'zip',
      name: 'zip',
      placeholder: 'register.steps.welcome.personalInfo.zipplaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      'data-role': 'promo',
      label: 'register.steps.welcome.promocode',
      placeholder: 'register.steps.welcome.promocodeplaceholder',
      size: 'm'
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
      'data-role': 'submit',
      value: 'register.steps.welcome.register',
      size: 'xl'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
      label: 'register.steps.welcome.back',
      'data-role': 'back',
      onGoBack
    }
  ];

  const onGoToStep = (fields, step, error) => {
    GO_TO_STEP({
      step,
      formData: fields,
      errorCode: error
    });
  };

  const handleSubmit = useCallback(
    handleSubmitFactory({
      formData,
      language,
      isEnableWelcomePack,
      welcomePacks,
      createUser: saveUser,
      login,
      registerSuccess,
      locationFrom,
      postConversionType,
      setError,
      onGoToStep
    }),
    [
      formData,
      language,
      isEnableWelcomePack,
      welcomePacks.length,
      saveUser,
      login,
      registerSuccess,
      locationFrom,
      postConversionType,
      setError,
      onGoToStep
    ]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      components={componentsList}
      componentsMap={registerComponentsMap}
      formConfig={{ defaultValues }}
      onSubmit={handleSubmit}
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

export default Step3;
