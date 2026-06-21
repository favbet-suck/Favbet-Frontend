import { useCallback, useMemo } from 'react';
import { ProfileDataInfo } from '@namespace/account';
import { useReferenceStore } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  MAX_DATE_OFFSET,
  MIN_DATE_OFFSET,
  useUpdateUser
} from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const { SET_USER } = userActions;

const ShortRegForm = ({ setIsFetching, isFetching }) => {
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { isDesktop } = useDeviceStore();
  const { successNotification, errorNotification } = useNotifications();
  const {
    countryId,
    title,
    dateOfBirth,
    birthday,
    email,
    phoneNumber,
    question: selectSecretQuestion = '',
    isDefaultRegisteredUser
  } = useUserStore([
    'countryId',
    'title',
    'dateOfBirth',
    'birthday',
    'email',
    'phoneNumber',
    'question',
    'isDefaultRegisteredUser'
  ]);
  const secretQuestions = useReferenceStore('secretQuestions');

  const secretQuestionsOptions = useMemo(() => {
    const values = Object.values(secretQuestions);
    return values.length > 0
      ? values.map((question) => ({
          name: t(
            `register.secretQuestions.${question
              .toLowerCase()
              .replace(/\W/g, '')}`
          ),
          value: question
        }))
      : [];
  }, [secretQuestions, t]);

  const getSecretQuestion = () => {
    const providedQuestion = selectSecretQuestion;
    return (
      providedQuestion &&
      secretQuestionsOptions.find(
        ({ value: secretQuestion }) => secretQuestion === providedQuestion
      )
    );
  };

  const defaultValues = {
    userCountry: '',
    sex: title || '',
    birthday: isDefaultRegisteredUser
      ? ''
      : f.fromMillis(birthday || dateOfBirth, DATE_FORMATS_TYPES.CLIENT_API),
    email,
    phone: phoneNumber,
    firstName: '',
    lastName: '',
    middleName: '',
    secretQuestionAnswer: '',
    secretQuestion: getSecretQuestion()
  };

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.USER_COUNTRY_FIELD,
      name: 'userCountry',
      label: 'personalOffice.profile.data.country',
      classNames: {
        className: styles.fieldWrap
      },
      disabled: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
      name: 'email',
      label: 'personalOffice.profile.data.email',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      disabled: true,
      'data-role': 'profile-data-email'
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'phone',
      label: 'personalOffice.profile.data.phone',
      placeholder: phoneNumber,
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.phone
      },
      disabled: true,
      'data-role': 'profile-data-phone'
    },
    {
      type: FORM_COMPONENTS_TYPES.HR_LINE,
      className: styles.fieldWrap
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'firstName',
      label: 'register.steps.personalInfo.enterPersonals',
      placeholder: 'register.steps.personalInfo.firstName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      countryFieldName: 'userCountry',
      'data-role': 'profile-data-first-name'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'lastName',
      placeholder: 'register.steps.personalInfo.lastName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      countryFieldName: 'userCountry',
      'data-role': 'profile-data-last-name'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'middleName',
      placeholder: 'register.steps.personalInfo.middleName',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      countryFieldName: 'userCountry',
      'data-role': 'profile-data-middle-name'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'birthday',
      placeholder: 'personalOffice.profile.data.birthday',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      'data-role': 'profile-data-date-picker'
    },
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'sex',
      elements: [
        {
          label: 'personalOffice.profile.data.male',
          value: 'mr'
        },
        {
          label: 'personalOffice.profile.data.female',
          value: 'ms'
        }
      ],
      classNames: {
        wrapperClassName: styles.radioGroup
      },
      'data-role': 'profile-data-sex'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_QUESTION_SELECT,
      name: 'secretQuestion',
      label: 'register.steps.secretQuestion.selectQuestion',
      placeholder: 'register.steps.secretQuestion.selectQuestionPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        containerClassName: styles.select
      },
      'data-role': 'profile-data-question'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_ANSWER_INPUT,
      name: 'secretQuestionAnswer',
      label: 'register.steps.secretQuestion.enterAnswer',
      placeholder: 'register.steps.secretQuestion.answer',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.answerWrapper
      },
      'data-role': 'profile-data-answer'
    }
  ];

  if (!isDesktop) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      label: <ProfileDataInfo />,
      icon: '',
      classNames: {
        wrapperClassName: styles.info
      }
    });
  }
  componentsList.push({
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'personalOffice.profile.data.save',
    classNames: {
      className: styles.saveBtn
    },
    disabled: isFetching,
    'data-role': 'profile-data-btn-submit'
  });

  const setUser = useUpdateUser();

  const onSubmit = useCallback(
    async (data = {}) => {
      setIsFetching(true);

      try {
        const account = await setUser({ ...data, countryId });

        SET_USER({ account });
        successNotification(t('profile.data.profileSaved'));
      } catch ({ errorCode }) {
        errorNotification(t(`accountingMessages.${errorCode}`));
      }

      setIsFetching(false);
    },
    [
      countryId,
      setIsFetching,
      setUser,
      successNotification,
      errorNotification,
      t
    ]
  );

  return (
    <FormBuilder
      components={componentsList}
      formConfig={{ defaultValues }}
      onSubmit={onSubmit}
      formProps={{ minDateOffset, maxDateOffset }}
    />
  );
};

export default ShortRegForm;
