import isOverSize from '.';

describe('favbethr/src/components/PersonalOffice/ProfileDocuments/forms/documents/components/AdditionalDocuments/UploadFiles/FileUploader/utils/isOverSize', () => {
  it('should return "true"', () => {
    const files = [{ size: 10 }, { size: 100 }];
    const maxSize = 20;
    const result = isOverSize(files, maxSize);
    const expected = true;

    expect(result).toEqual(expected);
  });

  it('should return "false" for exactly the same size as maximum', () => {
    const files = [{ size: 10 }, { size: 100 }];
    const maxSize = 110;
    const result = isOverSize(files, maxSize);
    const expected = false;

    expect(result).toEqual(expected);
  });
});
