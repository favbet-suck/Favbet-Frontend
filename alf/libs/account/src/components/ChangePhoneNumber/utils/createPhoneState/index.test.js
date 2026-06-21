import { attempt, isError } from 'lodash-es';
import createPhoneState from './index';

describe('libs/account/ChangePhoneNumber/utils/createPhoneState', () => {
  it('should return object with valid number', () => {
    const data = { number: '+1234' };
    const result = createPhoneState(data);
    const expected = {
      isoCode: '',
      number: '+1234'
    };

    expect(result).toStrictEqual(expected);
  });

  it('should throws an error on extra "plus" in number', () => {
    const data = { number: '++1234' };
    const expected = 'Invalid number format';
    const result = attempt(createPhoneState, data);
    const thrownErrorMessage = isError(result) ? result.message : '';

    expect(thrownErrorMessage).toBe(expected);
  });
});
