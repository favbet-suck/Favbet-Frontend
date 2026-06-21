export const DOCUMENTS_VALIDATION_MAP = {
  AZ: {
    1: {
      regex: /^([A-Z]{4}|[А-Я]{4})([0-9]{8})$/i,
      translation: ['personalOffice.documents.error.passport.az', 4, 8]
    },
    3: {
      regex: /^([A-Z]{2,3}|[А-Я]{2,3})([0-9]{7,8})$/i,
      translation: ['personalOffice.documents.error.cardId.az', '2-3', '7-8']
    }
  },
  default: {
    1: {
      regex: /^\S{8,9}$/,
      translation: ['personalOffice.documents.error.passport.default', 8, 9]
    },
    3: {
      regex: /^\S{8,9}$/,
      translation: ['personalOffice.documents.error.cardId.default', 8, 9]
    }
  }
};

export const getDocumentsValidation = (
  { citizenship, documentTypeId = 1 },
  translate = () => {}
) => {
  const { regex, translation = [] } =
    DOCUMENTS_VALIDATION_MAP[citizenship]?.[documentTypeId] ??
    DOCUMENTS_VALIDATION_MAP.default[documentTypeId];
  return { regex, message: translate(translation) };
};
