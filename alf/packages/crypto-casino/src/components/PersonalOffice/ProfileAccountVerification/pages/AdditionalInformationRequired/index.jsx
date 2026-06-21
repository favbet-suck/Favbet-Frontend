import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import { VerificationStatusContainer } from '../../../components';
import AdditionalDocumentsForm from '../../components/AdditionalDocumentsForm';

import styles from './index.module.css';

export const AdditionalInformationRequired = ({ status }) => {
  const email = useUserStore('email');
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box direction="column">
        <VerificationStatusContainer
          email={email}
          status={status}
          isWithoutButton={true}
        />
        <Box className={styles.form}>
          <AdditionalDocumentsForm documents={uploadAdditionalInfoDocTypes} />
        </Box>
      </Box>
    </Box>
  );
};
