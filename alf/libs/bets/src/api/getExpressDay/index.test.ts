import { get } from '@namespace/helpers';
import { getExpressDay } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn().mockResolvedValue({ express: [] })
}));

describe('libs/bets/api/getExpressDay', () => {
  it('should call "get" with correct parameters', () => {
    const expectedEndpoint = '/service/lineout/bets/store/express_day/';

    getExpressDay();

    expect(get).toHaveBeenCalledWith(expectedEndpoint);
  });
});
