import hasError from './index';

describe('libs/account/AdditionalDocumentsForm/hasError', () => {
  it('should return false for object without "true" values', () => {
    const data = {
      randomFileName: {
        format: false
      }
    };
    const result = hasError(data);
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return true for existing error', () => {
    const data = {
      randomFileName: {
        format: true
      }
    };
    const result = hasError(data);
    const expected = true;

    expect(result).toBe(expected);
  });
});
