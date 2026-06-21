import haveOptionInNewFETests from './index';

describe('haveOptionInNewFETests', () => {
  it('should return true when the option name exists in the options array', () => {
    const options = [
      {
        name: 'variant-a',
        percent: 50
      },
      {
        name: 'variant-b',
        percent: 50
      }
    ];
    const result = haveOptionInNewFETests('variant-a', options);
    expect(result).toBe(true);
  });

  it('should return false when the option name does not exist in the options array', () => {
    const options = [
      {
        name: 'variant-a',
        percent: 50
      },
      {
        name: 'variant-b',
        percent: 50
      }
    ];
    const result = haveOptionInNewFETests('variant-c', options);
    expect(result).toBe(false);
  });

  it('should return false when the options array is empty', () => {
    const result = haveOptionInNewFETests('variant-a', []);
    expect(result).toBe(false);
  });
});
