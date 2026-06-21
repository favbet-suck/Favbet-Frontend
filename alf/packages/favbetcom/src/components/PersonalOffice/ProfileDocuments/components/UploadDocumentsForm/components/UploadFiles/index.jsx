import { useCallback, useContext, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { FormBuilder, SubmitButton } from '@namespace/forms';
import { LocalizedRedirect, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import {
  useAccountStatuses,
  useDocumentsStatus,
  userActions
} from '@namespace/user/src/store';
import FileUploader from './FileUploader';

import styles from './index.module.css';

const { FETCH_USER_DATA, UPLOAD_DOCUMENTS } = userActions;

const UploadFiles = ({
  isPassport,
  isDisabled,
  minFilesCount,
  maxFilesCount
}) => {
  const { t } = useI18n();
  const [isError, setIsError] = useState(false);
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const { verified, isEmptyDocument } = useDocumentsStatus();
  const [settings] = useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { isDocumentsUpload } = useAccountStatuses();
  const { oneTimeVerificationDocuments = false } = siteConfig;
  const { push } = useHistory();
  const { verificationDocumentsSuccess, verificationDocumentsFailure } =
    useGeneralRoutes();
  const isMinFilesCount = minFilesCount ? files?.length >= minFilesCount : true;
  const isMaxFilesCount = maxFilesCount ? files?.length <= maxFilesCount : true;

  const handleUploadSuccess = useCallback(() => {
    push(verificationDocumentsSuccess);
    window.scrollTo(0, 0);
    FETCH_USER_DATA();
  }, [push, verificationDocumentsSuccess]);

  const handleUploadError = useCallback(() => {
    push(verificationDocumentsFailure);
  }, [push, verificationDocumentsFailure]);

  const handleFormSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      try {
        setIsUploading(true);

        const res = await UPLOAD_DOCUMENTS(files);

        if (res.type === 'error') {
          setIsUploading(false);
          handleUploadError();
          return;
        }

        setIsUploading(false);
        handleUploadSuccess();
      } catch {
        setIsUploading(false);
        handleUploadError();
      }
    },
    [files, handleUploadError, handleUploadSuccess]
  );

  const handleError = useCallback((value) => {
    setIsError(value);
  }, []);

  if (
    oneTimeVerificationDocuments &&
    isDocumentsUpload &&
    !verified &&
    !isEmptyDocument
  ) {
    return <LocalizedRedirect to={verificationDocumentsSuccess} />;
  }

  return (
    <Box className={styles.formWrapper} direction="column">
      <Box direction="column" align="center">
        <AText
          component="p"
          className={styles.header}
          color="po_txt_color_1"
          breed="B"
          transform="uppercase"
          size="l"
          align="center"
        >
          {t('personalOffice.documents.verification.uploadImage')}
        </AText>
        <Image
          name={`general/documents/${isPassport ? 'passport' : 'id_front'}`}
          alt="icon"
          width="88"
        />
      </Box>

      <FormBuilder encType="multipart/form-data">
        <Box justify="center" bottom="s" className={styles.uploaderContainer}>
          <FileUploader
            onError={handleError}
            onChange={setFiles}
            filesList={files}
          />
        </Box>

        <AText
          component="p"
          className={styles.subHeader}
          color="po_txt_color_3"
          breed="R"
          size="s"
          align="center"
        >
          {t('personalOffice.documents.verification.restriction')}
        </AText>

        <SubmitButton
          type="submit"
          classNames={{ className: styles.submitButton }}
          disabled={
            !isMinFilesCount ||
            !isMaxFilesCount ||
            !files.length ||
            isDisabled ||
            isUploading ||
            isError
          }
          onClick={handleFormSubmit}
          size="l"
          value={t('verificationWizard.step.uploadDocuments.sendDocument')}
        />
      </FormBuilder>
    </Box>
  );
};

export default UploadFiles;
