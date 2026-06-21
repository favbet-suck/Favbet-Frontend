import { getFormFactor } from './index';

describe('device/utils/getFormFactor', () => {
  it('should return `mobile` on `tablet` value', () => {
    expect(getFormFactor('tablet')).toBe('mobile');
  });

  it('should return value on not `tablet` value', () => {
    expect(getFormFactor('mobile')).toBe('mobile');
    expect(getFormFactor('desktop')).toBe('desktop');
  });
});
