const INFO_CODES = [];
const SUCCESS_CODES = [];

const isCodeType = (codesList, typeList) =>
  codesList.every((code) => typeList.includes(code));

export const getMessageType = (codes = []) => {
  if (isCodeType(codes, INFO_CODES)) {
    return 'info';
  }
  if (isCodeType(codes, SUCCESS_CODES)) {
    return 'success';
  }
  return 'error';
};
