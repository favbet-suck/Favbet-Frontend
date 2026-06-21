import { getPlaceholder } from '.';

describe('libs/uikit/src/components/Select/components/DesktopSelect/components/SelectTrigger/utils/getPlaceHolder', () => {
  it('should return "value"', () => {
    const data = {
      keepValueDisplay: true,
      value: 'random-value'
    };
    const result = getPlaceholder(data);
    const expected = 'random-value';

    expect(result).toBe(expected);
  });

  it('should return option title', () => {
    const data = {
      keepValueDisplay: false,
      titleOption: { title: 'random-title-option' }
    };
    const result = getPlaceholder(data);
    const expected = 'random-title-option';

    expect(result).toBe(expected);
  });

  it('should return option "defaultValue"', () => {
    const data = {
      keepValueDisplay: false,
      defaultValue: 'random-default-value'
    };
    const result = getPlaceholder(data);
    const expected = 'random-default-value';

    expect(result).toBe(expected);
  });
});
