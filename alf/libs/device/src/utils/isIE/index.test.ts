import { isIE } from './index';

describe('@device/utils/detectOrientation', () => {
  it('should return true if current browser is IE', () => {
    const result = isIE();

    expect(result).toEqual(false);
  });
});
