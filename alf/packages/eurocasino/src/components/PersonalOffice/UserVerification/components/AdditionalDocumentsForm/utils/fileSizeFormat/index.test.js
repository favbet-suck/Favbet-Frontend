import fileSizeFormat from './index';

describe('eurocasino/PersonalOffice/ProfileDocuments/ProfileDocumentsFormWrapper/ProfileDocumentsForm/AdditionalDocumentsForm/fileSizeFormat', () => {
  it('should return valid data for passed number', () => {
    const result = fileSizeFormat(7_000);
    const expected = '6.84 kB';

    expect(result).toBe(expected);
  });

  it('should return invalid data for passed string (non-numeric)', () => {
    const result = fileSizeFormat('random');
    const expected = 'NaN undefined';

    expect(result).toBe(expected);
  });
});
