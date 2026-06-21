import { getLocalStorageValue } from '@namespace/helpers';
import { getNextDaysPeriod } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    DO_NOT_SHOW_RECOMMENDED_MODAL_INFO: 'DO_NOT_SHOW_RECOMMENDED_MODAL_INFO'
  }
}));

describe('getNextDaysPeriod', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockGetLocalStorageValue = getLocalStorageValue as jest.Mock;

  const testCases = [
    [{ dontShowAgainDays: 3 }, 30],
    [{ dontShowAgainDays: 30 }, 30],
    [null, 3]
  ] as const;

  test.each(testCases)(
    'should return %i when localStorage value is %p',
    (mockValue, expected) => {
      mockGetLocalStorageValue.mockReturnValue(mockValue);
      expect(getNextDaysPeriod()).toBe(expected);
    }
  );
});
