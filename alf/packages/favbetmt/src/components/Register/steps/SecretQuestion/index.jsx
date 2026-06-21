import { useCallback } from 'react';
import { AText } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import {
  REGISTER_COMPONENTS_TYPES,
  registerComponentsMap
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
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { useLogin, useSaveUser } from '@namespace/user';
import { COMPONENTS_TYPES, componentsMap } from '../../constants';
import useDelayedErrorNotifications from './hooks/useDelayedErrorNotifications';

import styles from './index.module.css';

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
    secretQuestion = '',
    confirmAge = true,
    promo = ''
    // pep = false,
    // pepGround = '',
    // pepPosition = ''
  } = formData;
  const { registerSuccess } = useGeneralRoutes();
  const { login } = useLogin();
  const saveUser = useSaveUser();
  const { postConversionType } = useOtherSettings();
  const delayedErrorNotifications = useDelayedErrorNotifications();

  const { t } = useI18n();

  const defaultValues = {
    secretQuestionAnswer,
    secretQuestion,
    confirmAge,
    promo
    // pep,
    // pepGround,
    // pepPosition
  };

  // const pepAttributes = [
  //   'PEP_GROUND_1',
  //   'PEP_GROUND_2',
  //   'PEP_GROUND_3',
  //   'PEP_GROUND_4',
  //   'PEP_GROUND_5',
  //   'PEP_GROUND_6',
  //   'PEP_GROUND_7',
  //   'PEP_GROUND_8',
  //   'PEP_GROUND_9'
  // ];
  // const pepOptions = useMemo(
  //   () =>
  //     pepAttributes.map((attribute) => ({
  //       name: t(`personalOffice.profile.data.pepAttribute.${attribute}`),
  //       value: attribute
  //     })),
  //   [pepAttributes, t]
  // );

  const methods = useFormMethods({ defaultValues });

  // const watchPep = watch('pep');
  // const watchPepGround = watch('pepGround');
  //
  // const pepInfoLabel = (
  //   <AText color="txt_color_7" size="s" component="span">
  //     {t('personalOffice.profile.data.pepInfo')}
  //   </AText>
  // );

  const CheckboxLabelPart1 = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements')}
        <AText
          data-role="register-link-agreement"
          breed="B"
          color="txt_color_3"
          component={LocalizedLink}
          to="/generalterms"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_1')}
        </AText>
        {t('register.steps.welcome.confirmRulesAgreements_2')}
        <AText
          data-role="register-link-conditions"
          breed="B"
          color="txt_color_3"
          component={LocalizedLink}
          to="/license"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_3')}
        </AText>
      </AText>
    );
  };

  const CheckboxLabelPart2 = () => {
    return (
      <AText component="span" size="m">
        {t('register.steps.welcome.confirmRulesAgreements_5')}
        <AText
          data-role="register-link-policy"
          breed="B"
          color="txt_color_3"
          component={LocalizedLink}
          to="/privacy_policy"
          className={styles.link}
          target="_blank"
        >
          {t('register.steps.welcome.confirmRulesAgreement_6')}
        </AText>
      </AText>
    );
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
    // {
    //   type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
    //   name: 'pep',
    //   label: 'personalOffice.profile.data.publicFigure',
    //   size: 'm'
    // },
    // {
    //   type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
    //   key: 'field-info-message-2',
    //   label: pepInfoLabel,
    //   icon: 'info'
    // },
    {
      type: COMPONENTS_TYPES.TERMS_LINK,
      name: 'termsLink'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'register.steps.secretQuestion.register',
      size: 'xl'
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmAge21',
      label: 'register.steps.welcome.age21',
      size: 'm',
      'data-role': 'register-checkbox-confirm-age',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmRulesAgreements',
      LabelComponent: <CheckboxLabelPart1 />,
      size: 'm',
      'data-role': 'register-checkbox-privacy',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'confirmProcessingPersonalData',
      LabelComponent: <CheckboxLabelPart2 />,
      label: 'register.steps.welcome.processingPersonalData',
      size: 'm',
      'data-role': 'register-checkbox-personal-info',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      name: 'receiveNotifications',
      label: 'register.steps.welcome.commercialMailing',
      size: 'm',
      'data-role': 'register-checkbox-confirm-mailing',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.REQUIRED,
          parameters: ['validators.requiredValidator.mandatoryProof']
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
      // const pepData = fields.pep
      //   ? {
      //       'pep_ground': fields.pepGround,
      //       'pep_position': fields.pepPosition,
      //       'statuses[PEP]': true
      //     }
      //   : null;
      const inputFields = {
        ...formData,
        ...fields,
        language,
        // pepData,
        confirmAge:
          fields.confirmAge21 &&
          fields.confirmRulesAgreements &&
          fields.confirmProcessingPersonalData
      };
      const [error, data] = await asyncAttempt(saveUser, inputFields);
      if (error) {
        logAction(LOG_ACTIONS.REGISTRATION_FAILED, { errors: error });
        delayedErrorNotifications(error);
      }
      const { userInfo } = data;
      login({
        username: formData.email,
        password: formData.password,
        nextPage: registerSuccess,
        withAutoLogin: false
      });
      logAction(LOG_ACTIONS.REGISTRATION_SUCCESS, {
        country: fields.country,
        promoCode: fields.promo || 'no code',
        location: locationFrom || '',
        userId: userInfo.id,
        language
      });
      logPostConversionTracking(
        LOG_ACTIONS.POST_REGISTRATION,
        postConversionType
      );
    },
    [saveUser, formData, language, onStepSuccess]
  );

  // if (watchPep) {
  //   componentsList.splice(4, 0, {
  //     type: FORM_COMPONENTS_TYPES.SELECT,
  //     name: 'pepGround',
  //     placeholder: 'personalOffice.profile.data.placeholder.pepGround',
  //     validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
  //     options: pepOptions
  //   });
  //   componentsList.splice(5, 0, {
  //     type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
  //     name: 'pepPosition',
  //     key: watchPepGround ? 'pepPosition' : 'disabledPepPosition',
  //     placeholder: 'personalOffice.profile.data.placeholder.pepPosition',
  //     validationTypes: [
  //       FORM_VALIDATION_TYPES.REQUIRED,
  //       FORM_VALIDATION_TYPES.NOT_EMPTY_STRING_VALIDATOR,
  //       {
  //         type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
  //         parameters: [256]
  //       }
  //     ],
  //     disabled: !watchPepGround
  //   });
  // }
  //       {
  //         type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
  //         parameters: [256]
  //       }
  //     ],
  //     disabled: !watchPepGround
  //   });
  // }

  return (
    <FormBuilder
      wrapperClassName={formClassName}
      componentsMap={{ ...registerComponentsMap, ...componentsMap }}
      components={componentsList}
      formConfig={{ defaultValues }}
      formMethods={methods}
      onSubmit={submit}
      formProps={{
        ...props
      }}
    />
  );
};

export default SecretQuestions;
