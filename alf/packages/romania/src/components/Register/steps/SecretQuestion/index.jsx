import { useCallback } from 'react';
import { DateTime } from 'luxon';
import { useSetCustomFETest } from '@namespace/ab-test';
import {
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
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useSearchParams } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';

const isPhoneInvalidError = (errors) => errors[0].errorCode === 1509;
const isLudomanError = (errors) => errors[0].errorCode === 2007;

const SecretQuestions = ({
  onGoBack,
  classNames = {},
  isShowNeedHelp,
  onGoToStep,
  ...props
}) => {
  const { formClassName = '', inputWithoutLabel = '' } = classNames;
  const { language, t } = useI18n();
  const formData = useStepperCtxStore('formData');

  const {
    secretQuestionAnswer = '',
    secretQuestion,
    confirmAge = true,
    receiveNotifications = false,
    promo = ''
  } = formData;

  const { registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const { postConversionType } = useOtherSettings();
  const saveUser = useSaveUser();
  const { errorNotification } = useNotifications();

  const setCustomABTest = useSetCustomFETest('ab_deposit_pop-up');
  const loadCaptchaToken = useReCaptcha(RECAPTCHA_PLACE.REGISTER);

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    confirmAge,
    receiveNotifications,
    promo
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_QUESTION_SELECT,
      name: 'secretQuestion',
      label: 'register.steps.secretQuestion.selectQuestion',
      placeholder: 'register.steps.secretQuestion.selectQuestionPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      'data-role': 'secret-question'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_ANSWER_INPUT,
      name: 'secretQuestionAnswer',
      placeholder: 'register.steps.secretQuestion.answer',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: inputWithoutLabel
      },
      size: 'm',
      isClearErrorsOnChange: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'promo',
      label: 'register.steps.secretQuestion.promo',
      placeholder: 'register.steps.secretQuestion.promo',
      size: 'm'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.CONFIRM_AGE_FIELD,
      name: 'confirmAge',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm',
      disabled: true
    },
    {
      type: REGISTER_COMPONENTS_TYPES.RECEIVE_NOTIFICATIONS_FIELD,
      name: 'receiveNotifications',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.secretQuestion.register',
      size: 'xl'
    },
    {
      type: REGISTER_COMPONENTS_TYPES.BACK_BUTTON,
      onGoBack
    }
  ];

  if (isShowNeedHelp) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.NEED_HELP,
      needHelpText: 'web.register.needhelp.link',
      'data-role': 'register-need-help'
    });
  }
  const { from: locationFrom } = useSearchParams();

  const submit = useCallback(
    async (fields) => {
      const reCaptchaData = await loadCaptchaToken();
      const { pepGround, pepPosition, ...restFormData } = formData;
      const pepData = formData.pep
        ? {
            pep_ground: pepGround,
            pep_position: pepPosition,
            'statuses[PEP]': true
          }
        : undefined;
      const inputFields = {
        ...restFormData,
        ...fields,
        language,
        reCaptchaData,
        pepData
      };
      const [error, data] = await asyncAttempt(saveUser, inputFields);

      if (error) {
        if (isPhoneInvalidError(error)) {
          onGoToStep(undefined, 2, {
            phone: 'accountingmessages.accounting_error_02'
          });
        }
        if (isLudomanError(error)) {
          onGoToStep(undefined, 2, {
            pin: 'LUDOMAN_PIN_ERROR'
          });
          errorNotification(t('web.registration.validation.cnp.ludoman'));
        }
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { error });
      }

      const { userInfo = {} } = data;

      login({
        username: formData.email,
        password: formData.password,
        nextPage: registerSuccess,
        withAutoLogin: false
      });
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: formData.country,
        promoCode: fields.promo || 'no code',
        location: locationFrom || '',
        userId: userInfo.id,
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );
      const variantABTest = setCustomABTest();
      const currentDateTime = DateTime.now().toFormat(
        DATE_FORMATS_TYPES.MESSAGES_NEW
      );
      if (variantABTest) {
        logAction(LOG_ACTIONS.AB_TEST_DEPOSIT_POPUP, {
          userId: userInfo.id,
          dateTime: currentDateTime,
          testGroup: variantABTest
        });
      }
    },
    [
      loadCaptchaToken,
      formData,
      saveUser,
      language,
      login,
      registerSuccess,
      locationFrom,
      postConversionType,
      setCustomABTest,
      onGoToStep,
      errorNotification,
      t
    ]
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
