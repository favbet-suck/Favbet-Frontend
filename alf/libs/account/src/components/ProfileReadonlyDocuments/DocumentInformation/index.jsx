import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useReferenceState } from '@namespace/common';
import { SHORT_REGISTER_USER_DATA } from '@namespace/user';
import { useMainDocument, useUserStore } from '@namespace/user/src/store';
import ProfileDocumentsForm from '../../../common/ProfileDocumentsForm';
import EmptyDocuments from '../EmptyDocuments';
import EmptyProfile from '../EmptyProfile';

import styles from './index.module.css';

const DocumentInformation = ({
  showDocumentsInfo,
  config,
  classNames = {}
}) => {
  const { isDefaultRegisteredUser, question } = useUserStore([
    'isDefaultRegisteredUser',
    'question'
  ]);
  const isPersonalDataMissed =
    question === 'null' || question === SHORT_REGISTER_USER_DATA.secretQuestion;

  useReferenceState();

  const document = useMainDocument();
  const isEmptyDocument = isEmpty(document);
  const showEmptyProfile = isPersonalDataMissed || isDefaultRegisteredUser;

  if (showEmptyProfile) {
    return <EmptyProfile />;
  }

  if (isEmptyDocument) {
    return <EmptyDocuments />;
  }

  return (
    <Box className={styles.information} direction="column">
      <ProfileDocumentsForm
        classNames={classNames}
        config={config}
        showDocumentsInfo={showDocumentsInfo}
        isDisabled={true}
        document={document}
        hideInfoMessage={!isEmptyDocument}
        hideButton={true}
      />
    </Box>
  );
};

export default DocumentInformation;
