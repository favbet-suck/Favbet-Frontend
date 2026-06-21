/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getTeaserEvents } from '../../../api/getTeaserEvents';
import { getTeasers2 } from '../../../api/getTeasers';
import { fetchTeaserEventsResp, fetchTeasers2Resp, lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { setTeasers } from '../../reducers/sports';

const { FETCH_TEASERS2 } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);

    if (args[0].lang) {
      return [null, { teasers: result }];
    }

    return [null, result];
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'userSegmentsFilterKey'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../reducers/sports', () => ({
  setTeasers: jest.fn()
}));

jest.mock('../../../api/getTeasers', () => ({
  getTeasers2: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchTeasers2Resp)
}));

jest.mock('../../../api/getTeaserEvents', () => ({
  getTeaserEvents: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchTeaserEventsResp.teasers)
}));

describe('FETCH_TEASERS2', () => {
  it('should call get teasers api', async () => {
    await act(() =>
      FETCH_TEASERS2({
        lineKey: 'teasers2',
        teasersNames: ['roma-spezia', 'brentford-manchester_united'],
        lang
      })
    );

    expect(getTeasers2).toHaveBeenCalledWith({
      teasersNames: ['roma-spezia', 'brentford-manchester_united']
    });
  });

  it('should call get teaser events api', async () => {
    await act(() =>
      FETCH_TEASERS2({
        lineKey: 'teasers2',
        teasersNames: ['roma-spezia', 'brentford-manchester_united'],
        lang
      })
    );

    expect(getTeaserEvents).toHaveBeenCalledWith({
      events: [
        {
          availableInLive: true,
          eventId: 36732743,
          marketId: 1068652369,
          marketTemplateId: 1,
          resultTypeId: 1
        }
      ],
      lang
    });
  });

  it('should set teasers', async () => {
    await act(() =>
      FETCH_TEASERS2({
        lineKey: 'teasers2',
        teasersNames: ['roma-spezia', 'brentford-manchester_united'],
        lang
      })
    );

    expect(setTeasers).toHaveBeenCalledWith({
      teasers: fetchTeasers2Resp,
      teasersLoaded: true,
      events: fetchTeaserEventsResp.teasers,
      lineKey: 'teasers2',
      marketsKey: 'markets'
    });
  });
});
