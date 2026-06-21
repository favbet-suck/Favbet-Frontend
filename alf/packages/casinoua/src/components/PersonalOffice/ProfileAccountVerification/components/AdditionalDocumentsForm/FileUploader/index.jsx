import { useCallback, useRef, useState } from 'react';
import { find, identity, omit, some } from 'lodash-es';
import PropTypes from 'prop-types';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { isExtensionValid, isOverSize } from '../utils';
import FilesList from './FilesList';

import styles from '../index.module.css';

const ALLOWED_FILE_FORMATS = ['.JPEG', '.PNG', '.JPG', '.PDF', '.DOC'];
const MAX_FILE_SIZE = 7_000_000;

const filterByIndex = (items, index) => items.filter((i, idx) => idx !== index);
const isSizeValid = (item) => !isOverSize([item], MAX_FILE_SIZE);
export const hasError = (data) => some(data, (value) => find(value, identity));

const makeValidationErrors = (base, items) => {
  const newValidationErrors = { ...base };

  for (const item of items) {
    if (!isExtensionValid(item, ALLOWED_FILE_FORMATS)) {
      newValidationErrors[item.name] = { format: true };
    } else if (!isSizeValid(item)) {
      newValidationErrors[item.name] = { size: true };
    }
  }

  return newValidationErrors;
};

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

      const newValidationErrors = makeValidationErrors(validationErrors, items);

      onError(newValidationErrors);
      onChange(filesList.concat(items));
      setValidationErrors(newValidationErrors);
    },
    [onChange, filesList, onError, validationErrors]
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
