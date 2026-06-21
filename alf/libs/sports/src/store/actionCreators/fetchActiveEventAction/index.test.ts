/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getEvent } from '../../../api/getEvent';
import { MODE } from '../../../constants';
import { fetchEventResp, lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { setEvent } from '../../reducers/sports';

const { FETCH_ACTIVE_EVENT } = sportsbookActions;

jest.mock('../../../api/getEvent', () => ({
  getEvent: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchEventResp)
}));

jest.mock('../../../api/getBettingTips', () => ({
  getBettingTips: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchBettingTipsResp)
}));

jest.mock('../../reducers/sports', () => ({
  setEvent: jest.fn()
}));

describe('FETCH_ACTIVE_EVENT', () => {
  it('should call get event api', async () => {
    await act(() =>
      FETCH_ACTIVE_EVENT({
        eventId: 36732723,
        lang,
        lineKey: 'detailEvent-36732723',
        serviceId: MODE.PRE_MATCH
      })
    );

    expect(getEvent).toHaveBeenCalledWith({
      eventId: 36732723,
      serviceId: MODE.PRE_MATCH,
      lang
    });
  });

  it('should set event after fetching ', async () => {
    await act(() =>
      FETCH_ACTIVE_EVENT({
        eventId: 36732723,
        lang,
        lineKey: 'detailEvent-36732723',
        serviceId: MODE.PRE_MATCH
      })
    );

    expect(setEvent).toHaveBeenCalledWith({
      event: fetchEventResp.result[0],
      lineKey: 'detailEvent-36732723'
    });
  });
});
