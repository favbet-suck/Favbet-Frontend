import isExtensionValid from '../isExtensionValid';
import isOverSize from '../isOverSize';

const ALLOWED_FILE_FORMATS = ['.JPEG', '.PNG', '.JPG', '.PDF', '.DOC'];
const MAX_FILE_SIZE = 7_000_000;

const isSizeValid = (item) => !isOverSize([item], MAX_FILE_SIZE);

const makeValidationErrors = (items) => {
  const newValidationErrors = {};

  let totalFilesSize = 0;

  for (const item of items) {
    totalFilesSize += item.size;

    if (!isExtensionValid(item, ALLOWED_FILE_FORMATS)) {
      newValidationErrors[item.name] = { format: true };
    } else if (!isSizeValid(item) || totalFilesSize > MAX_FILE_SIZE) {
      newValidationErrors[item.name] = { size: true };
    }
  }

  return newValidationErrors;
};

export default makeValidationErrors;
