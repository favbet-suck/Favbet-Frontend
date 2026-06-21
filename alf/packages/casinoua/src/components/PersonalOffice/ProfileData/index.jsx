import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  PersonalOfficeWrapper,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { TextCopy } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { VerificationStatusContainer } from '../components';
import PhoneAndEmailVerification from '../PhoneAndEmailVerification';

import styles from './index.module.css';

const ProfileData = () => {
  const { t } = useI18n();
  const { redirect, isRedirectedFromDiia } = useSearchParams();
  const {
    isShowFSTextForEmailMobileVerification = false,
    isShowFSBannerForEmailMobileVerification = false
  } = useOtherSettings();
  const {
    id: userId,
    isDefaultRegisteredUser,
    firstName,
    middleName,
    lastName,
    email
  } = useUserStore([
    'id',
    'isDefaultRegisteredUser',
    'firstName',
    'middleName',
    'lastName',
    'email'
  ]);
  const { isPhoneVerified, isEmailVerified } = useAccountStatuses();
  const isEmailSaved = Boolean(email);
  const { replace } = useHistory();
  const { verificationDocuments, deposit } = useGeneralRoutes();
  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: true
  });
  const { isDesktop } = useDeviceStore();

  const userStatus = documentStatusFormatStatus;

  useEffect(() => {
    if (redirect === 'docs' && !isDefaultRegisteredUser) {
      replace(verificationDocuments);
    }
  }, [redirect, replace, verificationDocuments, isDefaultRegisteredUser]);

  useEffect(() => {
    if (!isRedirectedFromDiia) {
      return;
    }

    if (userStatus === DOCUMENT_STATUSES.VERIFIED) {
      replace(deposit);
    }
  }, [isRedirectedFromDiia, userStatus, replace, deposit]);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.profileData}>
      <Box className={styles.form} direction="column">
        <VerificationStatusContainer />
        {userStatus !== DOCUMENT_STATUSES.NOT_VERIFIED && (
          <Box className={styles.hr} />
        )}
        {userStatus === DOCUMENT_STATUSES.VERIFIED &&
          !isDefaultRegisteredUser && (
            <AText
              breed="R"
              size="m"
              color="input_label_txt"
              className={styles.userInfo}
            >
              {`${firstName} ${middleName || ''} ${lastName}`}
            </AText>
          )}
        {(!isEmailVerified || !isPhoneVerified) &&
          isShowFSBannerForEmailMobileVerification && (
            <Box className={styles.freeSpinInfoContainer}>
              <Box className={styles.freeSpinImage} />
              <AText
                breed="B"
                size="l"
                color="accent_color_6"
                className={styles.freeSpinInfo}
              >
                {(() => {
                  if (!isEmailVerified && !isPhoneVerified) {
                    return (
                      <Box>
                        <AText breed="B" size="l" color="accent_color_6">
                          {t('web.profile.freespin.mob.email.notification.1')}
                          <AText breed="BU" size="l" color="accent_color_5">
                            {t('web.profile.mobileEmailVerification.10FS')}
                          </AText>
                          <AText breed="B" size="l" color="accent_color_6">
                            {t('web.profile.freespin.mob.email.notification.2')}
                          </AText>
                        </AText>
                      </Box>
                    );
                  }

                  return (
                    <Box>
                      <AText breed="B" size="l" color="accent_color_5">
                        {t('web.profile.mobileEmailVerification.10FS')}
                        <AText
                          breed="B"
                          size="l"
                          color="accent_color_6"
                          className={styles.freeSpinTextLowercase}
                        >
                          {t(
                            `web.profile.freespin.${
                              !isEmailVerified ? 'mob' : 'email'
                            }.notification`
                          )}
                        </AText>
                      </AText>
                    </Box>
                  );
                })()}
              </AText>
            </Box>
          )}
        {!isDesktop && (
          <Box className={styles.copyIdContainer}>
            <AText breed="R" size="m" color="input_label_txt">
              {t('web.profile.personaldata.id')}:
            </AText>
            <TextCopy
              gap="s"
              breed="B"
              iconSize="s"
              iconLink="icons/general/action/copy"
              iconColor="accent_color_2"
              textCopy={userId}
              textDisplay={userId}
              classNames={{ copyTextWrapper: styles.copyTextWrapper }}
              textNotify="ID"
              textProps={{ breed: 'B' }}
              dataRoles={{
                dataRoleText: 'casino-history-copyId-value',
                dataRoleIcon: 'casino-history-copyId-icon'
              }}
            />
          </Box>
        )}
        <PhoneAndEmailVerification
          {...(isShowFSTextForEmailMobileVerification && {
            badgeEmailText: t('web.profile.emailverification.FSamount'),
            badgePhoneText: t('web.profile.mobileverification.FSamount')
          })}
        />
        {/* TODO: show only when isEmailSaved now ? */}
        {isEmailSaved && (
          <Box className={styles.changeInfo}>
            <Icon
              size="m"
              color="po_txt_color_1"
              name="icons/general/state/info2"
            />
            <AText>{t('web.profile.personaldata.changeinfo')}</AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProfileData;
