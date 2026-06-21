import { getDocumentsValidation } from './documentsVerificationMap';

const documentsValidationMap = {
  1: {
    regex: '/^([A-Z]{4}|[\u0410-\u042F]{4})([0-9]{8})$/i',
    translation: 'personalOffice.documents.error.passport.az'
  },
  3: {
    regex: '/^([A-Z]{2,3}|[\u0410-\u042F]{2,3})([0-9]{7,8})$/i',
    translation: 'personalOffice.documents.error.cardId.az'
  }
};

describe('getDocumentsValidation', () => {
  it('should return regex if have documentsValidationMap', () => {
    const data = { documentTypeId: 1 };
    const expected = {
      regex: /^([A-Z]{4}|[А-Я]{4})([0-9]{8})$\//g,
      translation: 'personalOffice.documents.error.passport.az'
    };

    const result = getDocumentsValidation(data, documentsValidationMap);
    expect(result).toEqual(expected);
  });

  it('should return regex for default', () => {
    const data = { documentTypeId: 3 };
    const expected = {
      regex: /(?:)/g,
      translation: 'personalOffice.documents.error.cardId.default'
    };
    const result = getDocumentsValidation(data);
    expect(result).toEqual(expected);
  });

  it('should return regex with unknown documentTypeId value', () => {
    const data = { documentTypeId: 2 };
    const expected = { translation: undefined, regex: undefined };
    const result = getDocumentsValidation(data);
    expect(result).toEqual(expected);
  });

  it('should return regex without func params', () => {
    const expected = { translation: undefined, regex: undefined };
    const result = getDocumentsValidation();
    expect(result).toEqual(expected);
  });
});
