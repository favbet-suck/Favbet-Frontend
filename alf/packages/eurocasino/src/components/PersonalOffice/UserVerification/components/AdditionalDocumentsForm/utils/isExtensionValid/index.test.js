import isExtensionValid from './index';

describe('eurocasino/PersonalOffice/ProfileDocuments/ProfileDocumentsFormWrapper/ProfileDocumentsForm/AdditionalDocumentsForm/isExtensionValid', () => {
  it('should return true for ".txt" file', () => {
    const item = { name: 'random.txt' };
    const ALLOWED_EXTENSIONS = ['.TXT'];
    const result = isExtensionValid(item, ALLOWED_EXTENSIONS);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false for ".pdf" file', () => {
    const item = { name: 'random.pdf' };
    const ALLOWED_EXTENSIONS = ['.TXT'];
    const result = isExtensionValid(item, ALLOWED_EXTENSIONS);
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return false for no extension file', () => {
    const item = { name: 'random' };
    const ALLOWED_EXTENSIONS = ['.TXT'];
    const result = isExtensionValid(item, ALLOWED_EXTENSIONS);
    const expected = false;

    expect(result).toBe(expected);
  });
});
