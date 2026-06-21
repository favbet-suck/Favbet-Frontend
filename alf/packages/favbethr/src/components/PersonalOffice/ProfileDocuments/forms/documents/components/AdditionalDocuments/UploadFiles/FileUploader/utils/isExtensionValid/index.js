const ALLOWED_FILE_FORMATS = ['.JPEG', '.PNG', '.JPG', '.PDF', '.DOC'];

const isExtensionValid = (item) => {
  const path = item.name.split('.');
  const extension = `.${path.at(-1)}`;

  return ALLOWED_FILE_FORMATS.includes(extension.toUpperCase());
};

export default isExtensionValid;
