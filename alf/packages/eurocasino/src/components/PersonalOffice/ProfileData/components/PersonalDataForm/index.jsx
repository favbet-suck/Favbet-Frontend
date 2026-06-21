import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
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

const { FETCH_USER_DATA } = userActions;

export const PersonalDataForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { f, t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const {
    id: userId,
    countryId,
    dateOfBirth,
    email,
    phoneNumber = '',
    middleName = '',
    isDefaultRegisteredUser,
    firstName,
    lastName,
    title = '',
    question = ''
  } = useUserStore([
    'id',
    'countryId',
    'dateOfBirth',
    'email',
    'phoneNumber',
    'middleName',
    'isDefaultRegisteredUser',
    'firstName',
    'lastName',
    'title',
    'question'
  ]);

  const updateUser = useUpdateUser();

  const handleSubmit = useCallback(
    async (data) => {
      setIsLoading(true);

      try {
        await updateUser(data);

        successNotification(t('profile.data.profile-saved'));

        await FETCH_USER_DATA();
      } catch (error) {
        if (error?.message) {
          errorNotification(t(`accountingMessages.${error?.message}`));
        }
      } finally {
        setIsLoading(false);
      }
    },
    [updateUser, FETCH_USER_DATA, successNotification, errorNotification, t]
  );

  const isQuickRegistration =
    firstName === SHORT_REGISTER_USER_DATA.firstName &&
    lastName === SHORT_REGISTER_USER_DATA.lastName &&
    dateOfBirth === SHORT_REGISTER_USER_DATA.birthdate;

  const DATE_FORMATS_TYPES = f.getFormats();

  const formattedBirthdate =
    dateOfBirth && !isQuickRegistration
      ? f
          .getDateTime({
            date: dateOfBirth.replace('Z', ''),
            fromUTC: false,
            withTZ: false
          })
          .toFormat(DATE_FORMATS_TYPES.API)
      : '';

  const defaultValues = isQuickRegistration
    ? {
        lastName: '',
        firstName: '',
        birthday: '',
        userId,
        userCountry: '',
        countryId,
        title,
        sex: title || 'mr',
        email,
        phone: phoneNumber,
        middleName: middleName || '',
        secretQuestionAnswer: '',
        secretQuestion: isDefaultRegisteredUser ? '' : question
      }
    : {
        lastName: lastName ?? '',
        firstName: firstName ?? '',
        birthday: formattedBirthdate
      };

  const formMethods = useFormMethods({ defaultValues });

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = MAX_DATE_OFFSET;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'lastName',
          placeholder: 'web.personalOffice.profile.data.lastName',
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          size: 's'
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'firstName',
          placeholder: 'web.personalOffice.profile.data.firstName',
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          size: 's'
        }
      ],
      classNames: {
        containerClassName: styles.containerClassName
      },
      'data-role': 'verification-personal-details'
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'birthday',
      placeholder: 'web.personalOffice.profile.data.dateOfBirth',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      size: 's',
      format: 'dd.MM.yyyy',
      classNames: {
        datePickerWrapperClassName: styles.datePickerWrapperClassName
      }
    },
    isQuickRegistration && {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.personalOffice.profile.data.save',
      size: 'xl',
      actionType: 'color1',
      disabled: isLoading
    }
  ];

  return (
    <Box gap="m" direction="column" className={styles.formContainerClassName}>
      <FormBuilder
        components={componentsList}
        formMethods={formMethods}
        formProps={{
          isLoading,
          minDateOffset,
          maxDateOffset,
          isDisabled: !isQuickRegistration
        }}
        onSubmit={handleSubmit}
        wrapperClassName={styles.formClassName}
      />
    </Box>
  );
};
