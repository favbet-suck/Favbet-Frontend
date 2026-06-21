import { useCallback, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import fileSizeFormat from './utils/fileSizeFormat';
import makeValidationErrors from './utils/makeValidationErrors';

import styles from './index.module.css';

const filterByIndex = (items, index) => items.filter((i, idx) => idx !== index);

const FileUploader = ({ name, filesList, onChange, onError }) => {
  const [validationErrors, setValidationErrors] = useState({});

  const formRef = useRef();
  const { t } = useI18n();

  const handleReset = useCallback(
    (index) => () => {
      const newFiles = filterByIndex(filesList, index);
      const errors = makeValidationErrors(newFiles);

      setValidationErrors(errors);
      onError(errors);
      onChange(newFiles);

      formRef.current && formRef.current.reset();
    },
    [onChange, filesList, onError]
  );

  const handleFilesSelect = useCallback(
    ({ target }) => {
      const items = Array.from(target.files);

      if (!items.length) {
        return;
      }

      const newFilesList = filesList.concat(items);
      const errors = makeValidationErrors(newFilesList);

      onError(errors);
      setValidationErrors(errors);
      onChange(newFilesList);
    },
    [onChange, filesList, onError]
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
              'personalOffice.documents.additionalInformation.error.wrongType'
            );

            const validationError = validationErrors[fileName];
            const error = validationError?.format && wrongFormatText;

            return (
              <Box
                component="li"
                justify="between"
                align="center"
                className={styles.filesListItem}
                key={`${fileName}-${lastModified}`}
                bottom="s"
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
        <Box
          className={styles.uploadDocsLabel}
          justify="center"
          align="center"
          bottom="s"
        >
          <Icon
            name="icons/general/action/upload"
            color="accent_color_5"
            size="s"
            className={styles.uploadDocsIcon}
          />
          <AText size="m" breed="BU" color="accent_color_5">
            {` ${t('verificationWizard.step.uploadDocuments.selectFiles')}`}
          </AText>
        </Box>

        <form ref={formRef}>
          <input
            name={name}
            type="file"
            className={styles.uploadInput}
            onChange={handleFilesSelect}
            multiple={true}
          />
        </form>
      </Box>
    </Box>
  );
};

FileUploader.propTypes = {
  name: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
  filesList: PropTypes.array.isRequired
};

export default FileUploader;
