import { useCallback, useContext, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { useReferenceState } from '@namespace/common';
import { useHistory } from '@namespace/router';
import { useMainDocument } from '@namespace/user/src/store';
import DocumentInformationForm from '../../../common/ProfileDocumentsForm';
import EmailVerificationForm from '../EmailVerificationForm';

const DocumentInformation = ({ config = {} }) => {
  useReferenceState();
  const [showEmailVerificationForm, setShowEmailVerificationForm] =
    useState(true);
  const document = useMainDocument();
  const isEmptyDocument = isEmpty(document);
  const { verified } = document;

  const [settings = {}] = useContext(SiteSettingsContext);
  const { payments = {} } = settings;
  const { isWithdrawWithoutDocuments = false } = payments;

  const { push } = useHistory();
  const { withdraw } = useGeneralRoutes();

  const onSuccess = useCallback(() => {
    if (isWithdrawWithoutDocuments) {
      push(withdraw);
    }
  }, [push, withdraw, isWithdrawWithoutDocuments]);

  if (!verified && !isEmptyDocument && showEmailVerificationForm) {
    return (
      <EmailVerificationForm
        onClick={() => setShowEmailVerificationForm(false)}
        document={document}
      />
    );
  }

  return (
    <Box direction="column" flex="1">
      <DocumentInformationForm
        isDisabled={!isEmptyDocument}
        document={document}
        config={config}
        onSuccess={onSuccess}
        hideInfoMessage={verified}
        hideButton={!isEmptyDocument}
      />
    </Box>
  );
};

export default DocumentInformation;
