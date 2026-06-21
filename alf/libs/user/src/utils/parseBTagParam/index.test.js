import { parseBTagParam } from './index';

describe('user/src/utils/parseBTagParam', () => {
  it('parseBTagParam with empty data', () => {
    const result = parseBTagParam();

    expect(result).toEqual({
      affiliateId: '',
      creativeId: '',
      trackerId: '',
      zoneId: ''
    });
  });
});
