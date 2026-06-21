import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { useGetBonusesCounters } from './index';

const { SET_COUNTERS } = jest.mocked(userActions);

jest.mock('@namespace/responsible-gambling/src/hooks/useLimits', () => () => [
  () => ({})
]);

jest.mock('../../api/getBonusCounters', () =>
  jest.fn(() => Promise.resolve({}))
);

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({}))
}));

describe('useGetBonusesCounters', () => {
  beforeEach(() => {
    useUserStore.setState({ id: 2134356 });
    SET_COUNTERS.mockReset();
  });

  it('should call "SET_COUNTERS" if "skipBonusesCountRequest" is false', async () => {
    const { result } = renderHook(() => useGetBonusesCounters(['']));

    await result.current();

    expect(SET_COUNTERS).toHaveBeenCalledWith({});
  });

  it('should call "SET_COUNTERS" if "skipBonusesCountRequest" is true', async () => {
    useOtherSettings.mockImplementation(() => ({
      skipBonusesCountRequest: true
    }));

    const { result } = renderHook(() => useGetBonusesCounters(['']));

    await result.current();

    expect(SET_COUNTERS).not.toHaveBeenCalled();
  });
});
