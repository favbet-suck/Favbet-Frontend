import isOverSize from './index';

describe('eurocasino/PersonalOffice/ProfileDocuments/ProfileDocumentsFormWrapper/ProfileDocumentsForm/AdditionalDocumentsForm/isOverSize', () => {
  it('should return false for empty array', () => {
    const LIMIT = 3_000;
    const result = isOverSize([], LIMIT);
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return true for array item with big size', () => {
    const LIMIT = 3_000;
    const result = isOverSize([{ size: 4_000 }], LIMIT);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false for array item with small size', () => {
    const LIMIT = 3_000;
    const result = isOverSize([{ size: 1_000 }], LIMIT);
    const expected = false;

    expect(result).toBe(expected);
  });
});
