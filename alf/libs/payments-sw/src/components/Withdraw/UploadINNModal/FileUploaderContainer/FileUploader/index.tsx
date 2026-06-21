import { ReactElement, useCallback, useRef, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type UploadFileProps = {
  name?: string;
  filesList: File[];
  onChange: (files: File[]) => void;
  onError: (hasError: boolean) => void;
  showUploadButton: boolean;
};

const fileSizeFormat = (size: number): string => {
  const i = Math.floor(Math.log(size) / Math.log(1000));
  return `${Number((size / 1000 ** i).toFixed(2))}  ${['B', 'kB', 'MB'][i]}`;
};

const isOverSize = (files: File[], maxSize: number) =>
  files.reduce((acc, { size }) => acc + size, 0) > maxSize;

const ALLOWED_FILE_FORMATS = ['.JPEG', '.PNG', '.JPG'];
const MAX_FILE_SIZE = 2_000_000;

const isExtensionValid = (item: File) => {
  const path = item.name.split('.');
  const extension = path.at(-1);

  if (!extension) {
    return false;
  }

  return ALLOWED_FILE_FORMATS.includes(`.${extension}`.toUpperCase());
};

const isSizeValid = (item: File) => !isOverSize([item], MAX_FILE_SIZE);

export const UploadFile = ({
  name,
  filesList,
  onChange,
  onError,
  showUploadButton
}: UploadFileProps): ReactElement => {
  const [isInvalidFormat, setIsInvalidFormat] = useState(false);
  const [isOverSized, setIsOverSized] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);

  const { t } = useI18n();

  const reset = useCallback(() => {
    setIsInvalidFormat(false);
    setIsOverSized(false);
    onChange([]);

    formRef.current?.reset();
  }, [onChange]);

  const onFileSelect = ({ target }: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = target.files;
    const [item] = fileList ? Array.from(fileList) : [];

    if (!item) {
      return;
    }

    setIsOverSized(false);
    setIsInvalidFormat(false);

    if (!isExtensionValid(item)) {
      setIsInvalidFormat(true);
      onError(true);
    } else if (!isSizeValid(item)) {
      setIsOverSized(true);
      onError(true);
    } else {
      onError(false);
    }

    onChange([item]);
  };

  return (
    <Box direction="column" align="center">
      {filesList.length > 0 && (
        <Box
          component="ul"
          className={styles.filesList}
          direction="column"
          padding="0 s"
          top={undefined}
        >
          {filesList.map(({ size, name: fileName, lastModified }) => {
            const wrongFormatText = t(
              'balance.withdraw.ptin.ptinVerificationWindow.error.wrongType'
            );
            const overSizeLabel = t(
              'balance.withdraw.ptin.ptinVerificationWindow.error.maxSize'
            );

            const error =
              (isInvalidFormat && wrongFormatText) ||
              (isOverSized && overSizeLabel);

            return (
              <Box
                component="li"
                justify="between"
                align="center"
                className={styles.filesListItem}
                key={`${fileName}-${lastModified}`}
              >
                <Box direction="column">
                  <AText size="m">
                    {`${fileName} (${fileSizeFormat(size)})`}
                  </AText>

                  {error && (
                    <AText size="s" breed="R" color="state_error">
                      {error}
                    </AText>
                  )}
                </Box>
                <Icon
                  name="icons/general/action/close"
                  size="m"
                  className={styles.iconClose}
                  color={
                    error ? 'btn_quaternary_color_2' : 'btn_quaternary_color_4'
                  }
                  onClick={reset}
                />
              </Box>
            );
          })}
        </Box>
      )}

      {showUploadButton && (
        <Box className={styles.uploadDocsButton}>
          <Box
            className={styles.uploadDocsLabel}
            justify="center"
            align="center"
          >
            <Icon
              name="icons/general/action/upload"
              color="btn_quaternary_color_1"
              size="s"
              className={styles.uploadDocsIcon}
            />
            <AText size="m" breed="BU" color="btn_quaternary_color_1">
              {` ${t(
                'balance.withdraw.ptinVerificationWindow.button.selectFile'
              )}`}
            </AText>
          </Box>

          <form ref={formRef}>
            <input
              data-role="upload-btn"
              name={name}
              type="file"
              className={styles.uploadInput}
              onChange={onFileSelect}
            />
          </form>
        </Box>
      )}
    </Box>
  );
};
