import { useCallback, useContext, useMemo, useState } from 'react';
import { Box, InfoMessage, Overlay } from '@alf/uikit';
import {
  PersonalOfficeWrapper,
  PhoneAndEmailVerification,
  ProfileDataInfo
} from '@namespace/account';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import {
  MAX_DATE_OFFSET,
  MIN_DATE_OFFSET,
  useUpdatePhoneNumber,
  useUpdateUser
} from '@namespace/user';
import {
  useAccountStatuses,
  userActions,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import { pepAttributes } from '../../Register/constants';

import styles from './index.module.css';

const { SET_PHONE, SET_USER } = userActions;

const ProfileData = () => {
  const { t, f } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const [isFetching, setIsFetching] = useState(false);
  const { isDesktop } = useDeviceStore();
  const {
    countryId,
    title,
    dateOfBirth,
    birthday,
    email,
    phoneNumber,
    isDefaultRegisteredUser,
    question = ''
  } = useUserStore([
    'countryId',
    'title',
    'dateOfBirth',
    'birthday',
    'email',
    'phoneNumber',
    'isDefaultRegisteredUser',
    'question'
  ]);

  const { push } = useHistory();
  const { verificationDocuments } = useGeneralRoutes();
  const [settings] = useContext(SiteSettingsContext);
  const openVerificationAfterFillingPersonalData =
    settings?.otherSettings?.openVerificationAfterFillingPersonalData;

  const DATE_FORMATS_TYPES = f.getFormats();

  const {
    pepGround: {
      pepGroundNumber = '',
      pepPosition: pepGroundPosition = ''
    } = {}
  } = useUserOptions(['pepGround']);

  const { isPep } = useAccountStatuses();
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
    secretQuestion: isDefaultRegisteredUser ? '' : question,
    pep: isPep,
    pepGround: pepGroundNumber,
    pepPosition: pepGroundPosition
  };

  const methods = useFormMethods({ defaultValues });
  const { watch } = methods;
  const watchPep = watch('pep');
  const watchPepGround = watch('pepGround');

  const pepOptions = useMemo(
    () =>
      pepAttributes.map((attribute) => ({
        name: t(`personalOffice.profile.data.pepAttribute.${attribute}`),
        value: attribute
      })),
    [t]
  );

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const registeredComponentsList = [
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
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'birthday',
      label: 'personalOffice.profile.data.birthday',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      disabled: true
    },
    {
      type: FORM_COMPONENTS_TYPES.RADIO_GROUP,
      name: 'sex',
      disabled: true,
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
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'personalOffice.profile.data.phone',
      name: 'phone',
      placeholder: phoneNumber,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.PHONE_NUMBER
      ],
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.phone
      },
      isOnChangeValidation: true
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.profile.data.save',
      classNames: {
        className: styles.saveBtn
      },
      disabled: isFetching
    }
  ];

  if (watchPep && !isDefaultRegisteredUser) {
    registeredComponentsList.splice(5, 0, {
      type: FORM_COMPONENTS_TYPES.HR_LINE,
      key: 'hr-line-1',
      className: `${styles.fieldWrap} ${styles.hr}`
    });
    registeredComponentsList.splice(6, 0, {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      classNames: { wrapperClassName: styles.fieldWrap },
      className: styles.fieldWrap,
      name: 'pep',
      label: 'personalOffice.profile.data.publicFigure',
      size: 'm',
      disabled: true
    });
    registeredComponentsList.splice(7, 0, {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'pepGround',
      placeholder: 'personalOffice.profile.data.placeholder.pepGround',
      classNames: {
        containerClassName: styles.fieldWrap
      },
      options: pepOptions,
      disabled: true
    });
    registeredComponentsList.splice(isDefaultRegisteredUser ? 13 : 8, 0, {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'pepPosition',
      key: watchPepGround ? 'pepPosition-available' : 'pepPosition-disabled',
      placeholder: 'personalOffice.profile.data.placeholder.pepPosition',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      disabled: true
    });
  }

  const shortRegisterComponentsList = [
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
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'phone',
      label: 'personalOffice.profile.data.phone',
      placeholder: phoneNumber,
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.phone
      },
      disabled: true
    },
    {
      type: FORM_COMPONENTS_TYPES.HR_LINE,
      key: 'hr-line-2',
      className: `${styles.fieldWrap} ${styles.hr}`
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
      countryFieldName: 'userCountry'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'lastName',
      placeholder: 'register.steps.personalInfo.lastName',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      countryFieldName: 'userCountry'
    },
    {
      type: FORM_COMPONENTS_TYPES.NAME_INPUT,
      name: 'middleName',
      placeholder: 'register.steps.personalInfo.middleName',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      countryFieldName: 'userCountry'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'birthday',
      placeholder: 'personalOffice.profile.data.birthday',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      }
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
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_QUESTION_SELECT,
      name: 'secretQuestion',
      label: 'register.steps.secretQuestion.selectQuestion',
      placeholder: 'register.steps.secretQuestion.selectQuestionPlaceholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.select
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_SECRET_ANSWER_INPUT,
      name: 'secretQuestionAnswer',
      label: 'register.steps.secretQuestion.enterAnswer',
      placeholder: 'register.steps.secretQuestion.answer',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.answerWrapper
      }
    }
  ];

  const componentsList = isDefaultRegisteredUser
    ? shortRegisterComponentsList
    : registeredComponentsList;

  if (!isDesktop) {
    shortRegisterComponentsList.push({
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      label: <ProfileDataInfo />,
      classNames: {
        wrapperClassName: styles.info
      }
    });
  }
  shortRegisterComponentsList.push({
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'personalOffice.profile.data.save',
    classNames: {
      className: styles.saveBtn
    },
    disabled: isFetching
  });

  const setUser = useUpdateUser();
  const onShortRegister = useCallback(
    async (data = {}) => {
      setIsFetching(true);

      try {
        const account = await setUser({ ...data, countryId });

        SET_USER({ account });
        successNotification(t('profile.data.profileSaved'));
        if (openVerificationAfterFillingPersonalData) {
          push(verificationDocuments);
        }
      } catch ({ errorCode }) {
        errorNotification(t(`accountingMessages.${errorCode}`));
      }

      setIsFetching(false);
    },
    [
      setUser,
      countryId,
      successNotification,
      t,
      openVerificationAfterFillingPersonalData,
      push,
      verificationDocuments,
      errorNotification
    ]
  );

  const setPhoneNumber = useUpdatePhoneNumber();
  const onSubmit = useCallback(
    async ({ phone: newPhone }) => {
      setIsFetching(true);

      try {
        SET_PHONE(await setPhoneNumber(newPhone));
        successNotification(t('profile.data.profileSaved'));
      } catch (e) {
        const { errorCode = 'accounting_error_6' } = e;
        errorNotification(t(`accountingMessages.${errorCode}`));
      }

      setIsFetching(false);
    },
    [setIsFetching, setPhoneNumber, successNotification, errorNotification, t]
  );

  const submit = isDefaultRegisteredUser ? onShortRegister : onSubmit;

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {isFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <div className={styles.form}>
        {!isDefaultRegisteredUser && (
          <PhoneAndEmailVerification className={styles.verificationFields} />
        )}
        <FormBuilder
          components={componentsList}
          formMethods={methods}
          onSubmit={submit}
          formProps={{ minDateOffset, maxDateOffset }}
        />
      </div>
      {isDesktop && isDefaultRegisteredUser && (
        <InfoMessage icon="info" className={styles.info}>
          <ProfileDataInfo />
        </InfoMessage>
      )}
    </Box>
  );
};

export default ProfileData;
