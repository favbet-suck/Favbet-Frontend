import { useCallback, useContext, useState } from 'react';
import { AText, Box, UploadFile } from '@alf/uikit';
import { useVerifyDocuments } from '@namespace/account';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { FormBuilder, SubmitButton } from '@namespace/forms';
import { LocalizedRedirect, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useAccountStatuses, userActions } from '@namespace/user/src/store';

import styles from '../../index.module.css';

const { UPLOAD_DOCUMENTS, FETCH_USER_DATA } = userActions;

const UploadFiles = ({
  maxSize,
  maxCount,
  allowedFilesFormats,
  isPassport
}) => {
  const { t } = useI18n();
  const [files, setFiles] = useState([]);
  const [wrongFormatFiles, setWrongFormatFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const { verified, isEmptyDocument } = useVerifyDocuments();
  const [settings] = useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings;
  const { isDocumentsUpload } = useAccountStatuses();
  const { oneTimeVerificationDocuments = false } = siteConfig;

  const { push } = useHistory();
  const { loadDocumentsSuccess } = useGeneralRoutes();
  const onSuccess = useCallback(() => push(loadDocumentsSuccess), []);
  const { errorNotification } = useNotifications();

  const formSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      try {
        setIsUploading(true);

        const res = await UPLOAD_DOCUMENTS(files);

        if (res.type === 'error') {
          throw t(`error_${res.status}`);
        }

        setIsUploading(false);
        onSuccess();
        window.scrollTo(0, 0);
        FETCH_USER_DATA();
      } catch (err) {
        setIsUploading(false);
        errorNotification(err);
      }
    },
    [files]
  );
  const onOverSize = useCallback((state) => {
    setIsDisabled(state);
  }, []);

  if (
    oneTimeVerificationDocuments &&
    isDocumentsUpload &&
    !verified &&
    !isEmptyDocument
  ) {
    return <LocalizedRedirect to={loadDocumentsSuccess} />;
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
        <UploadFile
          label={t('verificationWizard.step.uploadDocuments.selectFiles')}
          accept={allowedFilesFormats}
          name="upload"
          onChange={setFiles}
          filesList={files}
          maxCount={maxCount}
          maxSize={maxSize}
          setWrongFiles={setWrongFormatFiles}
          overSizeLabel={t('verificationWizard.step.uploadDocuments.overSize')}
          onMaxSize={onOverSize}
          wrongFormatText={t(
            'verificationWizard.step.uploadDocuments.wrongFormat'
          )}
          uploadIcon="icons/general/action/upload"
          uploadButtonColor="btn_quaternary_color_3"
          classNames={{
            uploadDocsButtonClass: styles.uploadDocsButtonClass,
            filesListItemClass: styles.filesListItem
          }}
        />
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
            !files.length ||
            isDisabled ||
            isUploading ||
            Boolean(wrongFormatFiles.length)
          }
          onClick={formSubmit}
          size="l"
          value={t('verificationWizard.step.uploadDocuments.sendDocument')}
        />
      </FormBuilder>
    </Box>
  );
};

export default UploadFiles;
