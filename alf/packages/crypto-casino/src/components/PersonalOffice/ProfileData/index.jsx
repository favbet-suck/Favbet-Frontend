import { useCallback, useContext, useEffect, useState } from 'react';
import { AText, Box, Overlay } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  PersonalOfficeWrapper,
  PhoneAndEmailVerification,
  useStatuses
} from '@namespace/account';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { CommonLoader, TextCopy } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useSearchParams } from '@namespace/router';
import { MIN_DATE_OFFSET, useUpdateUser } from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { VerificationStatusContainer } from '../components';

import styles from './index.module.css';

const { FETCH_USER_DATA, SET_USER } = userActions;

const ProfileData = () => {
  const { t, f } = useI18n();
  const { redirect } = useSearchParams();
  const { successNotification, errorNotification } = useNotifications();
  const [isFetching, setIsFetching] = useState(false);
  const {
    id: userId,
    countryId,
    dateOfBirth,
    birthday,
    email,
    phoneNumber = '',
    isDefaultRegisteredUser,
    firstName,
    middleName,
    lastName,
    title = '',
    question = ''
  } = useUserStore([
    'id',
    'countryId',
    'dateOfBirth',
    'birthday',
    'email',
    'phoneNumber',
    'isDefaultRegisteredUser',
    'firstName',
    'middleName',
    'lastName',
    'title',
    'question'
  ]);
  const { push, replace } = useHistory();
  const { verificationDocuments } = useGeneralRoutes();
  const [settings] = useContext(SiteSettingsContext);
  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true
  });
  const openVerificationAfterFillingPersonalData =
    settings?.otherSettings?.openVerificationAfterFillingPersonalData;

  const userStatus = documentStatusFormatStatus;
  const DATE_FORMATS_TYPES = f.getFormats();

  const defaultValues = {
    userId,
    userCountry: '',
    sex: title || 'mr',
    birthday: isDefaultRegisteredUser
      ? ''
      : f
          .getDateTime({
            date: (birthday || dateOfBirth).replace('Z', ''), // UA-4963
            fromUTC: false,
            withTZ: false
          })
          .toFormat(DATE_FORMATS_TYPES.CLIENT_API),
    email,
    phone: phoneNumber,
    firstName: '',
    lastName: '',
    middleName: '',
    secretQuestionAnswer: '',
    secretQuestion: isDefaultRegisteredUser ? '' : question
  };

  const formMethods = useFormMethods({
    defaultValues
  });

  useEffect(() => {
    if (redirect === 'docs' && !isDefaultRegisteredUser) {
      replace(verificationDocuments);
    }
  }, [redirect, replace, verificationDocuments, isDefaultRegisteredUser]);

  const minDateOffset = MIN_DATE_OFFSET;
  const maxDateOffset = { years: 21 };

  const registerComponentsList = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'userId',
      label: 'web.profile.personaldata.id',
      size: 's',
      icon: (
        <TextCopy
          gap="xs"
          breed="R"
          iconSize="s"
          iconLink="icons/general/action/copy"
          iconColor="input_txt"
          textCopy={userId}
          textNotify="ID"
          dataRoles={{
            dataRoleText: 'casino-history-copyId-value',
            dataRoleIcon: 'casino-history-copyId-icon'
          }}
        />
      ),
      classNames: {
        wrapperClassName: styles.fieldWrap,
        inputClassName: styles.inputClassName
      },
      disabled: true
    }
  ];

  const setUser = useUpdateUser();
  const onSubmit = useCallback(
    async (data) => {
      setIsFetching(true);

      try {
        const account = await setUser({
          ...data,
          countryId
        });

        SET_USER({ account });
        successNotification(t('profile.data.profileSaved'));
        FETCH_USER_DATA();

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

  return (
    <Box component={PersonalOfficeWrapper} className={styles.profileData}>
      {isFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <Box className={styles.form} direction="column">
        <VerificationStatusContainer email={email} status={userStatus} />

        <Box className={styles.hr} />

        {userStatus === DOCUMENT_STATUSES.VERIFIED &&
          !isDefaultRegisteredUser && (
            <AText
              breed="BU"
              size="m"
              color="input_label_txt"
              className={styles.userInfo}
            >
              {`${firstName} ${middleName || ''} ${lastName}`}
            </AText>
          )}

        <FormBuilder
          components={registerComponentsList}
          formConfig={{ defaultValues }}
          formMethods={formMethods}
          onSubmit={onSubmit}
          formProps={{ minDateOffset, maxDateOffset }}
        />
        <PhoneAndEmailVerification
          classNames={{
            formWrapperClassName: styles.verificationFields,
            inputWrapClassName: styles.phoneEmailInputClassName,
            buttonClassName: styles.buttonClassName,
            helpTextClassName: styles.helpTextClassName
          }}
          enablePreSaveOnPureVerification={true}
          buttonProps={{ actionType: 'color2' }}
          hintProps={{
            iconNameStateNotVerified: 'icons/general/state/info',
            iconColorStateNotVerified: 'state_info',
            iconColorStateVerified: 'state_success',
            iconClassName: styles.hintIconClassName,
            hintClassName: styles.hintClassName,
            textColor: 'txt_color_7'
          }}
          disableEditVerifiedPhone={true}
          editButtonProps={{ actionType: 'color2', intent: 'primary' }}
          phoneVerificationButtonProps={{
            actionType: 'color2',
            intent: 'primary'
          }}
          textWithDurationProps={{
            infoColor: 'input_help_txt',
            infoCounterColor: 'input_help_txt',
            counterClassName: styles.counterClassName
          }}
        />
        <Box className={styles.changeInfo}>
          <AText color="po_txt_color_3">
            {t('web.profile.personaldata.changeinfo')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default ProfileData;
