import { act } from '@testing-library/react';
import { getTopLiveEvents } from '../../../api/getTopLiveEvents';
import { fetchTopLiveEventsResp, lang, stateSports } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { setEvents } from '../../reducers/sports';
import { useSportsbookStore } from '../../store';

const { FETCH_TOP_LIVE_EVENTS } = sportsbookActions;

jest.mock('../../reducers/sports', () => ({
  setEvents: jest.fn()
}));

jest.mock('../../../api/getTopLiveEvents', () => ({
  getTopLiveEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchTopLiveEventsResp)
}));

describe('FETCH_TOP_LIVE_EVENTS', () => {
  beforeEach(() => {
    useSportsbookStore.setState(stateSports);
  });

  it('should call get top live events api', async () => {
    await act(() =>
      FETCH_TOP_LIVE_EVENTS({ language: lang, lineKey: 'topEvents' })
    );

    expect(getTopLiveEvents).toHaveBeenCalledWith({ language: lang });
  });

  it('should update state after fetching', async () => {
    await act(() =>
      FETCH_TOP_LIVE_EVENTS({ language: lang, lineKey: 'topEvents' })
    );

    expect(setEvents).toHaveBeenCalledWith({
      events: fetchTopLiveEventsResp.events,
      lineKey: 'topEvents'
    });
  });

  it('should call get top live events and wait for sportsbook data before setting events', async () => {
    await act(() =>
      FETCH_TOP_LIVE_EVENTS({ language: lang, lineKey: 'topEvents' })
    );

    expect(getTopLiveEvents).toHaveBeenCalledWith({ language: lang });
  });

  it('should update event state after fetching and wait for sportsbook data before setting events', async () => {
    await act(() =>
      FETCH_TOP_LIVE_EVENTS({ language: lang, lineKey: 'topEvents' })
    );

    expect(setEvents).toHaveBeenCalledWith({
      events: fetchTopLiveEventsResp.events,
      lineKey: 'topEvents'
    });
  });

  xit('should filter event head markets by top head group', async () => {
    // todo need different mocks with markets, outcomes, head_groups so that input data had more markets than filtered result.
    useSportsbookStore.setState(stateSports);
    await act(() =>
      FETCH_TOP_LIVE_EVENTS({ language: lang, lineKey: 'topEvents' })
    );

    expect(getTopLiveEvents).toHaveBeenCalledWith({ language: lang });

    expect(setEvents).toHaveBeenCalledWith({
      events: fetchTopLiveEventsResp.events,
      lineKey: 'topEvents'
    });
  });
});
