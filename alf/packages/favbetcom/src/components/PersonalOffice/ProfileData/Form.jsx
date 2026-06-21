import { useCallback, useMemo } from 'react';
import { PhoneAndEmailVerification } from '@namespace/account';
import { useReferenceStore, useUserSettings } from '@namespace/common';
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
  SHORT_REGISTER_USER_DATA,
  useUpdateUser
} from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const { SET_USER } = userActions;

const Form = ({ isFetching, setIsFetching }) => {
  const { enablePhoneVerification = true } = useUserSettings();
  const { f, t } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const { successNotification, errorNotification } = useNotifications();
  const {
    countryId,
    title,
    dateOfBirth,
    birthday,
    email,
    firstName,
    lastName,
    question: selectSecretQuestion = ''
  } = useUserStore([
    'countryId',
    'title',
    'dateOfBirth',
    'birthday',
    'email',
    'firstName',
    'lastName',
    'question'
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
    birthday: f
      .getDateTime({
        date: (birthday || dateOfBirth).replace('Z', ''), // UA-4963
        fromUTC: false,
        withTZ: false
      })
      .toFormat(DATE_FORMATS_TYPES.CLIENT_API),
    email,
    secretQuestionAnswer: '',
    secretQuestion: getSecretQuestion()
  };

  const shouldFillSecretQuestion =
    selectSecretQuestion === 'null' ||
    SHORT_REGISTER_USER_DATA.secretQuestion === selectSecretQuestion;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_QUESTION_SELECT,
      name: 'secretQuestion',
      label: 'register.steps.secretQuestion.selectQuestion',
      placeholder: 'register.steps.secretQuestion.selectQuestionPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        containerClassName: `${styles.select} ${styles.secretQuestion}`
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
      'data-role': 'profile-data-answer',
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.profile.data.save',
      classNames: {
        className: styles.saveBtn
      },
      disabled: isFetching,
      'data-role': 'profile-data-btn-submit'
    }
  ];

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const setUser = useUpdateUser();

  const onSubmit = useCallback(
    async (data = {}) => {
      setIsFetching(true);

      try {
        const account = await setUser({
          countryId,
          firstName,
          lastName,
          ...data
        });

        SET_USER({ account });
        successNotification(t('profile.data.profileSaved'));
      } catch ({ errorCode }) {
        errorNotification(t(`accountingMessages.${errorCode}`));
      }

      setIsFetching(false);
    },
    [
      setIsFetching,
      setUser,
      countryId,
      firstName,
      lastName,
      successNotification,
      t,
      errorNotification
    ]
  );

  return (
    <>
      <PhoneAndEmailVerification
        classNames={{ formWrapperClassName: styles.verificationFields }}
        hidePhoneSubmitButton={!enablePhoneVerification}
      />
      <FormBuilder
        components={shouldFillSecretQuestion ? componentsList : []}
        formConfig={{ defaultValues }}
        formProps={{ minDateOffset, maxDateOffset }}
        onSubmit={onSubmit}
      />
    </>
  );
};

export default Form;
