import { AText, Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserStore } from '@namespace/user/src/store';
import PhoneAndEmailVerification from '../PhoneAndEmailVerification';
import UserVerification from '../UserVerification';

import styles from './index.module.css';

const ProfileData = () => {
  const { t } = useI18n();
  const email = useUserStore('email');
  const isEmailSaved = Boolean(email);

  return (
    <Box
      component={PersonalOfficeWrapper}
      className={styles.profileData}
      wrapperClassName={styles.wrapper}
    >
      <Box className={styles.form} direction="column">
        <UserVerification />

        <PhoneAndEmailVerification />
        {isEmailSaved && (
          <Box className={styles.changeInfo}>
            <Icon
              size="m"
              color="po_txt_color_1"
              name="icons/general/state/info2"
            />
            <AText size="s" color="po_txt_color_1">
              {t('web.profile.personaldata.changeinfo')}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProfileData;
