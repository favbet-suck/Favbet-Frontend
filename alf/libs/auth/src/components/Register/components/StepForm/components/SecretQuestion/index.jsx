import { useCallback } from 'react';
import {
  callGtmEvent,
  GTM_EVENT,
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
} from '../../../../constants';

const SecretQuestions = ({
  onStepSuccess,
  onGoBack,
  classNames = {},
  ...props
}) => {
  const { formClassName = '', inputWithoutLabel = '' } = classNames;
  const { language } = useI18n();

  const formData = useStepperCtxStore('formData');
  const {
    secretQuestionAnswer = '',
    secretQuestion,
    confirmAge = true,
    promo = ''
  } = formData;
  const { registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const { postConversionType } = useOtherSettings();
  const saveUser = useSaveUser();

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    confirmAge,
    promo
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_QUESTION_SELECT,
      name: 'secretQuestion',
      label: 'register.steps.secretQuestion.selectQuestion',
      placeholder: 'register.steps.secretQuestion.selectQuestionPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_ANSWER_INPUT,
      name: 'secretQuestionAnswer',
      placeholder: 'register.steps.secretQuestion.answer',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: inputWithoutLabel
      },
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      label: 'register.steps.secretQuestion.promo',
      placeholder: 'register.steps.secretQuestion.promo',
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.secretQuestion.register',
      size: 'xl'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.CONFIRM_AGE_COMBINED_FIELD,
      name: 'confirmAge',
      size: 'm',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.confirmAge']
        }
      ]
    },
    {
      type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
      onGoBack
    }
  ];
  const { from: locationFrom } = useSearchParams();

  const submit = useCallback(
    async (fields) => {
      const inputFields = {
        ...formData,
        ...fields,
        language
      };
      const [error, data] = await asyncAttempt(saveUser, inputFields);
      const { userInfo } = data;

      if (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
        return;
      }

      login({
        username: formData.email,
        password: formData.password,
        nextPage: registerSuccess,
        withAutoLogin: false
      });
      callGtmEvent(GTM_EVENT.REGISTER, {
        event_category: 'Register',
        event_label: userInfo.id
      });
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country,
        promoCode: fields.promo || 'no code',
        userId: userInfo.id,
        location: locationFrom || '',
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );
    },
    [saveUser, formData, language, onStepSuccess]
  );

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={registerComponentsMap}
      components={componentsList}
      formConfig={{ defaultValues }}
      onSubmit={submit}
      formProps={{
        ...props
      }}
    />
  );
};

export default SecretQuestions;
