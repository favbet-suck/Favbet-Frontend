import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  PersonalOfficeWrapper,
  useStatuses
} from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { useUserOptions } from '@namespace/user/src/store';
import { VerificationStatusInfo } from '../components/VerificationStatusInfo';
import AdditionalDocumentsForm from './components/AdditionalDocumentsForm';

import styles from './index.module.css';

const AdditionalInformationRequired = () => {
  const { push } = useHistory();
  const { profilePage } = useGeneralRoutes();
  const { documentStatusFormatStatus: userStatus } = useStatuses({
    isOtherSensitive: true,
    isRepeatedSensitive: true
  });
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);

  useEffect(() => {
    if (
      userStatus !== DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER
    ) {
      push(profilePage);
    }
  }, []);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box direction="column">
        <VerificationStatusInfo />
        <Box className={styles.form}>
          <AdditionalDocumentsForm documents={uploadAdditionalInfoDocTypes} />
        </Box>
      </Box>
    </Box>
  );
};

export default AdditionalInformationRequired;
