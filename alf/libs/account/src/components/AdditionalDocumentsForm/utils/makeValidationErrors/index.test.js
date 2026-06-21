import makeValidationErrors from './index';

describe('libs/account/AdditionalDocumentsForm/makeValidationErrors', () => {
  it('should not return any errors for valid data', () => {
    const base = {};
    const FILE_NAME = 'test.pdf';
    const files = [
      {
        name: FILE_NAME,
        size: 10_000
      }
    ];
    const formats = ['.PDF'];

    const result = makeValidationErrors(base, files, { formats });
    const expected = {
      [FILE_NAME]: {}
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return invalid format error', () => {
    const base = {};
    const FILE_NAME = 'test.mp3';
    const files = [
      {
        name: FILE_NAME,
        size: 10_000
      }
    ];
    const formats = ['.PDF'];

    const result = makeValidationErrors(base, files, { formats });
    const expected = {
      [FILE_NAME]: { format: true }
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return invalid size error', () => {
    const base = {};
    const FILE_NAME = 'test.pdf';
    const files = [
      {
        name: FILE_NAME,
        size: 10_000
      }
    ];
    const formats = ['.PDF'];
    const maxSize = 1_000;

    const result = makeValidationErrors(base, files, { formats, maxSize });
    const expected = {
      [FILE_NAME]: { size: true }
    };

    expect(result).toStrictEqual(expected);
  });
});
