import fileSizeFormat from '.';

describe('favbethr/src/components/PersonalOffice/ProfileDocuments/forms/documents/components/AdditionalDocuments/UploadFiles/FileUploader/utils/fileSizeFormat', () => {
  it('should return 1 byte', () => {
    const size = 1.9;
    const result = fileSizeFormat(size);
    const expected = '1.9 B';

    expect(result).toEqual(expected);
  });

  it('should return 1 kilobyte', () => {
    const size = 1_030;
    const result = fileSizeFormat(size);
    const expected = '1.03 kB';

    expect(result).toEqual(expected);
  });

  it('should return 1 megabyte', () => {
    const size = 1_500_000;
    const result = fileSizeFormat(size);
    const expected = '1.5 MB';

    expect(result).toEqual(expected);
  });
});
