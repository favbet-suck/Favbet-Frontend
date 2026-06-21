import { useCallback, useRef, useState } from 'react';
import { find, omit, some } from 'lodash-es';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const fileSizeFormat = (size) => {
  const i = Math.floor(Math.log(size) / Math.log(1000));
  return `${(size / 1000 ** i).toFixed(2) * 1}  ${['B', 'kB', 'MB'][i]}`;
};

const isOverSize = (files, maxSize) =>
  files.reduce((acc, { size }) => acc + size, 0) > maxSize;

const ALLOWED_FILE_FORMATS = ['.JPEG', '.PNG', '.JPG', '.PDF', '.DOC'];
const MAX_FILE_SIZE = 7_000_000;

const isExtensionValid = (item) => {
  const path = item.name.split('.');
  const extension = `.${path.at(-1)}`;

  return ALLOWED_FILE_FORMATS.includes(extension.toUpperCase());
};

const filterByIndex = (items, index) => items.filter((i, idx) => idx !== index);
const isSizeValid = (item) => !isOverSize([item], MAX_FILE_SIZE);
const hasError = (data) => some(data, find);

const UploadFile = ({ name, filesList, onChange, onError }) => {
  const [validationErrors, setValidationErrors] = useState({});

  const formRef = useRef();
  const { t } = useI18n();

  const handleReset = useCallback(
    (index) => () => {
      const fileName = filesList[index]?.name;

      setValidationErrors((s) => {
        const newState = omit(s, fileName);

        onError(hasError(newState));

        return newState;
      });

      onChange(filterByIndex(filesList, index));

      formRef.current?.reset();
    },
    [onChange, filesList, onError]
  );

  const handleFilesSelect = useCallback(
    ({ target }) => {
      const items = Array.from(target.files);

      if (!items.length) {
        return;
      }

      const newValidationErrors = { ...validationErrors };

      for (const item of items) {
        if (!isExtensionValid(item)) {
          Object.assign(newValidationErrors, {
            [item.name]: {
              format: true
            }
          });
        } else if (!isSizeValid(item)) {
          Object.assign(newValidationErrors, {
            [item.name]: {
              size: true
            }
          });
        }
      }

      onError(hasError(newValidationErrors));
      onChange(filesList.concat(items));
      setValidationErrors(newValidationErrors);
    },
    [onChange, filesList, onError, validationErrors]
  );

  return (
    <Box direction="column" align="center" flexGrow="1">
      {filesList.length > 0 && (
        <Box
          component="ul"
          className={styles.filesList}
          direction="column"
          padding="0 0"
          top="0"
          bottom="0"
        >
          {filesList.map(({ size, name: fileName, lastModified }, idx) => {
            const wrongFormatText = t(
              'personalOffice.documents.verification.upload.error.wrongType'
            );
            const overSizeLabel = t(
              'personalOffice.documents.verification.upload.error.maxSize'
            );

            const validationError = validationErrors[fileName];
            const error =
              (validationError?.format && wrongFormatText) ||
              (validationError?.size && overSizeLabel);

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
                  size="s"
                  className={styles.iconClose}
                  color={
                    error ? 'btn_quaternary_color_2' : 'btn_quaternary_color_4'
                  }
                  onClick={handleReset(idx)}
                />
              </Box>
            );
          })}
        </Box>
      )}

      <Box className={styles.uploadDocsButton}>
        <Box className={styles.uploadDocsLabel} justify="center" align="center">
          <Icon
            name="icons/general/action/upload"
            color="po_txt_color_1"
            size="s"
            className={styles.uploadDocsIcon}
          />
          <AText size="m" breed="BU" color="po_txt_color_1">
            {` ${t('verificationWizard.step.uploadDocuments.selectFiles')}`}
          </AText>
        </Box>

        <form ref={formRef}>
          <input
            name={name}
            type="file"
            className={styles.uploadInput}
            onChange={handleFilesSelect}
            accept={ALLOWED_FILE_FORMATS}
            multiple={true}
          />
        </form>
      </Box>
    </Box>
  );
};

UploadFile.propTypes = {
  name: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
  filesList: PropTypes.array.isRequired
};

export default UploadFile;
