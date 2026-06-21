import { isString } from 'lodash-es';
import formatBarCode from './index';

describe('formatBarCode', () => {
  it('should return string', () => {
    const result = formatBarCode();
    expect(isString(result)).toBe(true);
  });
});
