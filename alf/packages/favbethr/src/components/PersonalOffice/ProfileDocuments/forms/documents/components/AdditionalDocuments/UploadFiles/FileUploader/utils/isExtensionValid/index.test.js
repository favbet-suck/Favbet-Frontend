import isExtensionValid from '.';

describe('favbethr/src/components/PersonalOffice/ProfileDocuments/forms/documents/components/AdditionalDocuments/UploadFiles/FileUploader/utils/isExtensionValid', () => {
  it('should return "true"', () => {
    const file = { name: 'test.jpeg' };
    const result = isExtensionValid(file);
    const expected = true;

    expect(result).toEqual(expected);
  });

  it('should return "false" for wrong extension', () => {
    const file = { name: 'test.mp3' };
    const result = isExtensionValid(file);
    const expected = false;

    expect(result).toEqual(expected);
  });

  it('should return "false" for missed extension', () => {
    const file = { name: 'test' };
    const result = isExtensionValid(file);
    const expected = false;

    expect(result).toEqual(expected);
  });
});
