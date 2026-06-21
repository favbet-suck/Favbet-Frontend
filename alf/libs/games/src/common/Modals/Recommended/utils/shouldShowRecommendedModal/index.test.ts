import { DateTime } from 'luxon';
import {
  getLocalStorageValue,
  getSessionStorageValue
} from '@namespace/helpers';
import { RECOMMENDED_MODAL_COOLDOWN_TIME } from '../../../../../constants';
import { DontShowAgainInfo } from '../../types';
import { shouldShowRecommendedModal } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  getSessionStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    DO_NOT_SHOW_RECOMMENDED_MODAL_INFO: 'DO_NOT_SHOW_RECOMMENDED_MODAL_INFO'
  },
  SESSION_STORAGE_KEYS: {
    LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP:
      'LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP'
  }
}));

describe('shouldShowRecommendedModal (with full mocks)', () => {
  const mockGetLocalStorageValue = getLocalStorageValue as jest.Mock;
  const mockGetSessionStorageValue = getSessionStorageValue as jest.Mock;

  const now: DateTime = DateTime.fromISO('2025-08-20T12:00:00.000Z');

  beforeAll(() => {
    jest.spyOn(DateTime, 'now').mockReturnValue(now);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  type TestCase = {
    name: string;
    sessionTimestamp: string | null;
    localStorageValue?: DontShowAgainInfo;
    expected: boolean;
  };

  const testCases: TestCase[] = [
    {
      name: 'both session and local storage expired',
      sessionTimestamp: now
        .minus({ milliseconds: RECOMMENDED_MODAL_COOLDOWN_TIME + 1000 })
        .toISO(),
      localStorageValue: {
        userActionTimestamp: now.minus({ days: 10 }).toISO() as string,
        dontShowAgainDays: 3
      },
      expected: true
    },
    {
      name: 'session cooldown not expired',
      sessionTimestamp: now
        .minus({ milliseconds: RECOMMENDED_MODAL_COOLDOWN_TIME - 1000 })
        .toISO(),
      localStorageValue: {
        userActionTimestamp: now.minus({ days: 10 }).toISO() as string,
        dontShowAgainDays: 3
      },
      expected: false
    },
    {
      name: 'local storage "dont show again" period not expired',
      sessionTimestamp: now
        .minus({ milliseconds: RECOMMENDED_MODAL_COOLDOWN_TIME + 1000 })
        .toISO(),
      localStorageValue: {
        userActionTimestamp: now.minus({ days: 1 }).toISO() as string,
        dontShowAgainDays: 3
      },
      expected: false
    },
    {
      name: 'session timestamp missing, local storage expired',
      sessionTimestamp: null,
      localStorageValue: {
        userActionTimestamp: now.minus({ days: 10 }).toISO() as string,
        dontShowAgainDays: 3
      },
      expected: true
    },
    {
      name: 'local storage missing, session expired',
      sessionTimestamp: now
        .minus({ milliseconds: RECOMMENDED_MODAL_COOLDOWN_TIME + 1000 })
        .toISO(),
      localStorageValue: undefined,
      expected: true
    },
    {
      name: 'both session and local storage missing',
      sessionTimestamp: null,
      localStorageValue: undefined,
      expected: true
    }
  ];

  test.each(testCases)(
    '$name',
    ({ sessionTimestamp, localStorageValue, expected }) => {
      mockGetSessionStorageValue.mockReturnValue(sessionTimestamp);
      mockGetLocalStorageValue.mockReturnValue(localStorageValue);

      expect(shouldShowRecommendedModal()).toBe(expected);
    }
  );
});
