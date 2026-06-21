import { ifcCodePattern } from './index';

const IFC_CODE_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/;

describe('ifcCodePattern', () => {
  it('should return object with passed message', () => {
    const value = IFC_CODE_PATTERN;
    const message = 'random message';
    const result = ifcCodePattern(message);
    const expected = {
      value,
      message
    };

    expect(result).toEqual(expected);
  });

  it('should return object with default message', () => {
    const value = IFC_CODE_PATTERN;
    const result = ifcCodePattern();
    const expected = {
      value,
      message: 'validators.ifcCodeFormatValidator'
    };

    expect(result).toEqual(expected);
  });
});
