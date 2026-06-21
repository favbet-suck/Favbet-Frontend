/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { pick } from 'ramda';
import { getPopularBetsEvents } from '../../../api/getPopularBetsEvents';
import {
  fetchPopularBetsEventsResp,
  lang,
  lineKey,
  normalizedPopularEvents,
  sportId,
  statePopularBetEvents
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { normalizeEvents, normalizeEventsToShow } from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { FETCH_POPULAR_BETS_EVENTS } = sportsbookActions;

jest.mock('../../../api/getPopularBetsEvents', () => ({
  getPopularBetsEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchPopularBetsEventsResp)
}));

jest.mock('../../normalizers', () => ({
  normalizeEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedEventsResp),
  normalizeEventsToShow: jest.fn()
}));

describe('FETCH_POPULAR_BETS_EVENTS', () => {
  beforeEach(() => {
    (normalizeEvents as unknown as jest.Mock).mockReturnValueOnce(
      normalizedPopularEvents
    );
  });

  it('should call get popular bets events api', async () => {
    await act(() =>
      FETCH_POPULAR_BETS_EVENTS({
        sportId,
        lineKey,
        categoryId: undefined,
        lang
      })
    );

    expect(getPopularBetsEvents).toHaveBeenCalledWith({
      sportId,
      lang
    });
  });

  it('api call should return data', async () => {
    await act(() =>
      FETCH_POPULAR_BETS_EVENTS({
        sportId,
        lineKey,
        categoryId: undefined,
        lang
      })
    );

    expect(getPopularBetsEvents).toHaveReturnedWith(fetchPopularBetsEventsResp);
  });

  it('events should be normalized after fetching', async () => {
    await act(() =>
      FETCH_POPULAR_BETS_EVENTS({
        sportId,
        lineKey,
        categoryId: undefined,
        lang
      })
    );

    expect(normalizeEvents).toHaveBeenCalledWith(
      fetchPopularBetsEventsResp.sports[0].events
    );
  });

  it('normalizeEventsToShow should be called', async () => {
    await act(() =>
      FETCH_POPULAR_BETS_EVENTS({
        sportId,
        lineKey,
        categoryId: undefined,
        lang
      })
    );

    expect(normalizeEventsToShow).toHaveBeenCalled();
  });

  it('state should be updated after fetching', async () => {
    await act(() =>
      FETCH_POPULAR_BETS_EVENTS({
        sportId,
        lineKey,
        categoryId: undefined,
        lang
      })
    );
    const store = useSportsbookStore.getState();

    expect(
      pick(
        [
          'events',
          'isEventsLoaded',
          'lines',
          'markets',
          'outcomes',
          'isLoadedPopularEvents',
          'popularBetEvents'
        ],
        store
      )
    ).toStrictEqual(statePopularBetEvents);
  });
});
