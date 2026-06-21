/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getEventMarkets } from '../../../api/getEventMarkets';
import { fetchEventMarketsResp, lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { setEventMarkets } from '../../reducers/sports';

const { FETCH_ACTIVE_EVENT_MARKETS } = sportsbookActions;

jest.mock('../../../api/getEventMarkets', () => ({
  getEventMarkets: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchEventMarketsResp)
}));

jest.mock('../../reducers/sports', () => ({
  setEventMarkets: jest.fn()
}));

describe('FETCH_ACTIVE_EVENT_MARKETS', () => {
  it('should call get event markets api', async () => {
    await act(() =>
      FETCH_ACTIVE_EVENT_MARKETS({
        eventId: 36732723,
        lang,
        lineKey: 'detailEvent-36732723',
        serviceId: 0
      })
    );

    expect(getEventMarkets).toHaveBeenCalledWith({
      eventId: 36732723,
      lang,
      serviceId: 0
    });
  });

  it('should set event markets after fetching', async () => {
    await act(() =>
      FETCH_ACTIVE_EVENT_MARKETS({
        eventId: 36732723,
        lang,
        lineKey: 'detailEvent-36732723',
        serviceId: 0
      })
    );

    expect(setEventMarkets).toHaveBeenCalledWith({
      eventMarketsData: fetchEventMarketsResp.result,
      eventId: 36732723,
      lineKey: 'detailEvent-36732723'
    });
  });
});
