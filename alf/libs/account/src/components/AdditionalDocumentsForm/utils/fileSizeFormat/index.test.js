import { attempt, isError } from 'lodash-es';
import fileSizeFormat from './index';

describe('libs/account/AdditionalDocumentsForm/fileSizeFormat', () => {
  it('should return valid data for passed number', () => {
    const result = fileSizeFormat(7_000);
    const expected = '6.84 kB';

    expect(result).toBe(expected);
  });

  it('should throws an error for passed string (non-numeric)', () => {
    const VALUE = 'random';

    let thrownErrorMessage;

    const result = attempt(fileSizeFormat, VALUE);

    if (isError(result)) {
      thrownErrorMessage = result.message;
    }

    const expected = 'Invalid value passed';

    expect(thrownErrorMessage).toBe(expected);
  });
});
