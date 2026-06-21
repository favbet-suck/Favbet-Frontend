import { PAYMENT_SERVICE_IDS } from '../../constants';
import { getKeyByServiceId } from './index';

describe('getKeyByServiceId', () => {
  it('should return ps key', () => {
    const expectedKey = 'AIR_CASH';
    expect(getKeyByServiceId(PAYMENT_SERVICE_IDS.AIR_CASH[0])).toBe(
      expectedKey
    );
  });
});
