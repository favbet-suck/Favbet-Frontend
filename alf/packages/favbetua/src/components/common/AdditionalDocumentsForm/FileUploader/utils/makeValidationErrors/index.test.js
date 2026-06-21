import makeValidationErrors from '.';

describe('packages/favbetua/src/components/common/AdditionalDocumentsForm/FileUploader/utils/makeValidationErrors', () => {
  it('should return empty object for one small file', () => {
    const files = [{ size: 1_000, name: 'test.jpg' }];
    const result = makeValidationErrors(files);
    const expected = {};

    expect(result).toEqual(expected);
  });

  it('should return error for one big file', () => {
    const files = [{ size: 7_000_001, name: 'test.jpg' }];
    const result = makeValidationErrors(files);
    const expected = { 'test.jpg': { size: true } };

    expect(result).toEqual(expected);
  });

  it('should return error for two big files', () => {
    const files = [
      { size: 4_000_000, name: 'test.jpg' },
      { size: 4_000_000, name: 'test-2.jpg' }
    ];
    const result = makeValidationErrors(files);
    const expected = { 'test-2.jpg': { size: true } };

    expect(result).toEqual(expected);
  });

  it('should return error for one wrong file', () => {
    const files = [{ size: 4_000_000, name: 'test.mp3' }];
    const result = makeValidationErrors(files);
    const expected = { 'test.mp3': { format: true } };

    expect(result).toEqual(expected);
  });
});
