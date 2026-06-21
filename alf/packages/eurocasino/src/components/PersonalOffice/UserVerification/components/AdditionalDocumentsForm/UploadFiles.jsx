import { useCallback, useState } from 'react';
import { find } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { FormBuilder, SubmitButton } from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { userActions } from '@namespace/user/src/store';
import FileUploader from './FileUploader';

import styles from './index.module.css';

const { UPLOAD_DOCUMENTS, FETCH_USER_DATA } = userActions;

const UploadFiles = () => {
  const { t } = useI18n();
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { push } = useHistory();
  const { loadDocumentsSuccess } = useGeneralRoutes();
  const { errorNotification } = useNotifications();

  const formSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const [requestError, result] = await asyncAttempt(
        UPLOAD_DOCUMENTS,
        files
      );

      setIsUploading(false);

      if (requestError) {
        errorNotification(requestError.message ?? requestError);
        return;
      }

      if (result.type === 'error') {
        throw t(`error_${result.status}`);
      }

      setIsUploading(false);
      push(loadDocumentsSuccess);
      window.scrollTo(0, 0);
      FETCH_USER_DATA();
    },
    [
      files,
      UPLOAD_DOCUMENTS,
      errorNotification,
      FETCH_USER_DATA,
      push,
      t,
      loadDocumentsSuccess
    ]
  );

  const handleError = useCallback((value) => {
    setError(value);
  }, []);

  const showSizeLimitError = find(error, { size: true });
  const isSubmitDisabled =
    showSizeLimitError ||
    !files.length ||
    Boolean(find(error, { format: true }));

  return (
    <Box className={styles.formWrapper} direction="column">
      <Box direction="column" align="center" bottom="m">
        <AText
          component="p"
          className={styles.header}
          color="po_txt_color_1"
          breed="R"
          transform="uppercase"
          size="m"
          align="center"
        >
          {t('personalOffice.documents.additionalInformation.formName')}
        </AText>

        {showSizeLimitError && (
          <AText color="state_error" size="s" align="center">
            {t('personalOffice.documents.additionalInformation.error.tooBig')}
          </AText>
        )}

        {!showSizeLimitError && (
          <AText color="po_txt_color_1" size="s" align="center">
            {t('personalOffice.documents.additionalInformation.restriction')}
          </AText>
        )}
      </Box>

      <FormBuilder encType="multipart/form-data">
        <FileUploader
          showUploadButton={true}
          onError={handleError}
          onChange={setFiles}
          filesList={files}
        />

        <SubmitButton
          type="submit"
          classNames={{ className: styles.submitButton }}
          disabled={isSubmitDisabled}
          formProps={{ isLoading: isUploading }}
          onClick={formSubmit}
          size="xl"
          value={t('personalOffice.documents.additionalInformation.send')}
        />
      </FormBuilder>
    </Box>
  );
};

export default UploadFiles;
