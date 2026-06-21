import { useMemo, useState } from 'react';
import { Box, InfoMessage, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper, ProfileDataInfo } from '@namespace/account';
import { CommonLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useUserStore } from '@namespace/user/src/store';
import Form from './Form';
import ShortRegForm from './ShortRegForm';

import styles from './index.module.css';

const ProfileData = () => {
  const [isFetching, setIsFetching] = useState(false);
  const { isDesktop } = useDeviceStore();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');

  const FormComponent = useMemo(
    () => (isDefaultRegisteredUser ? ShortRegForm : Form),
    [isDefaultRegisteredUser]
  );

  return (
    <Box component={PersonalOfficeWrapper} className={styles.profileData}>
      {isFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <Box className={styles.form} direction="column">
        <FormComponent setIsFetching={setIsFetching} isFetching={isFetching} />
      </Box>
      {isDesktop && isDefaultRegisteredUser && (
        <InfoMessage icon="info" className={styles.desktopInfo}>
          <ProfileDataInfo />
        </InfoMessage>
      )}
    </Box>
  );
};

export default ProfileData;
