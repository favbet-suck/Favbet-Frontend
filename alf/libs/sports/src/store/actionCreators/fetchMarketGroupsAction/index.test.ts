/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getMarketGroups } from '../../../api/getMarketGroups';
import {
  fetchMarketGroupsResp,
  lang,
  serviceId,
  sportId
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { useSportsbookStore } from '../../store';

const { FETCH_MARKET_GROUPS } = sportsbookActions;

jest.mock('../../../api/getMarketGroups', () => ({
  getMarketGroups: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchMarketGroupsResp)
}));

describe('FETCH_MARKET_GROUPS', () => {
  it('should call get market groups api', async () => {
    await act(() =>
      FETCH_MARKET_GROUPS({
        serviceId,
        lang,
        sportId
      })
    );

    expect(getMarketGroups).toHaveBeenCalledWith({
      serviceId,
      lang,
      sportId
    });
  });

  it('get market groups api should return data', async () => {
    await act(() =>
      FETCH_MARKET_GROUPS({
        serviceId,
        lang,
        sportId
      })
    );

    expect(getMarketGroups).toHaveReturnedWith(fetchMarketGroupsResp);
  });

  it('state should be updated after fetching', async () => {
    await act(() =>
      FETCH_MARKET_GROUPS({
        serviceId,
        lang,
        sportId
      })
    );

    expect(useSportsbookStore.getState().marketGroups).toStrictEqual([
      {
        marketGroupId: 30050,
        marketGroupName: 'Main',
        marketGroupMarkets: {}
      }
    ]);
  });
});
