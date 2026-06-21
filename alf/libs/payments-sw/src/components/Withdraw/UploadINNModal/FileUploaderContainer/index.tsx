import { FC, FormEvent, useCallback, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { FormBuilder, SubmitButton } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { userActions } from '@namespace/user/src/store';
import { UploadFile } from './FileUploader';

import styles from '../index.module.css';

const { FETCH_USER_DATA, UPLOAD_DOCUMENTS } = userActions;

type FileUploaderContainerProps = {
  onSuccess: () => void;
  onError: (error: unknown) => void;
};

const FileUploaderContainer: FC<FileUploaderContainerProps> = ({
  onSuccess,
  onError
}) => {
  const { t } = useI18n();
  const [files, setFiles] = useState<File[]>([]);
  const [isError, setIsError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      try {
        setIsUploading(true);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const res = (await UPLOAD_DOCUMENTS(files)) as any;

        if (res.type === 'error') {
          setIsUploading(false);
          onError(t(`accountingMessages.accounting_error_${res.status}`));

          return;
        }

        setIsUploading(false);

        onSuccess();

        FETCH_USER_DATA();
      } catch (err) {
        setIsUploading(false);
        onError(err);
      }
    },
    [files, onSuccess, onError, t]
  );

  const handleError = useCallback((value: boolean) => {
    setIsError(value);
  }, []);

  const isValidFileUploaded = Boolean(files.length) && !isError;

  return (
    <Box className={styles.formWrapper} direction="column">
      {!files.length && (
        <Box direction="column">
          <AText
            component="p"
            className={styles.subHeader}
            color="po_txt_color_3"
            breed="R"
            size="m"
            align="center"
          >
            {t('balance.withdraw.ptinVerificationWindow.hint')}
          </AText>
        </Box>
      )}

      <Box justify="center">
        <FormBuilder encType="multipart/form-data">
          <UploadFile
            showUploadButton={!isValidFileUploaded}
            onError={handleError}
            onChange={setFiles}
            filesList={files}
          />

          {isValidFileUploaded && (
            <SubmitButton
              type="submit"
              size="l"
              value={t(
                'balance.withdraw.ptinVerificationWindow.button.uploadFile'
              )}
              classNames={{ className: styles.submitButton }}
              formProps={{ isLoading: isUploading }}
              onClick={handleSubmit}
            />
          )}
        </FormBuilder>
      </Box>
    </Box>
  );
};

export default FileUploaderContainer;
