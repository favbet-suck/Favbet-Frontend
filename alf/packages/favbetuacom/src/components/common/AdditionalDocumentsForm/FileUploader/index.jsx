import { useCallback, useRef, useState } from 'react';
import { find, identity, some } from 'lodash-es';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import makeValidationErrors from './utils/makeValidationErrors';
import FilesList from './FilesList';

import styles from '../index.module.css';

const filterByIndex = (items, index) => items.filter((i, idx) => idx !== index);

export const hasError = (data) => some(data, (value) => find(value, identity));

const UploadFile = ({ name, filesList, onChange, onError }) => {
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
        <FilesList
          items={filesList}
          errors={validationErrors}
          onRemove={handleReset}
        />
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

UploadFile.propTypes = {
  name: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
  filesList: PropTypes.array.isRequired
};

export default UploadFile;
