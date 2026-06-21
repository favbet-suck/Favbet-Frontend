import limitFormat from './index';

describe('libs/responsible-gambling/utils/limitFormat', () => {
  it('should return empty string', () => {
    const result = limitFormat({}, undefined);
    const expected = '';

    expect(result).toBe(expected);
  });

  it('should return valid date', () => {
    const value = 1;
    const f = {
      getDateTime: () => ({
        toFormat: () => 1000
      })
    };
    const format = 'dd.MM.yyyy | HH:mm';
    const result = limitFormat({ f, format }, value);
    const expected = 1000;

    expect(result).toBe(expected);
  });
});
