import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { sportsbookActions } from '../../store';
import { useRemoveLine } from './index';

const REMOVE_LINE = jest.spyOn(sportsbookActions, 'REMOVE_LINE');

const useOtherSettingsMock = jest.mocked(useOtherSettings);

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useRemoveLine', () => {
  it('should call REMOVE_LINE on unmount if force is true', () => {
    useOtherSettingsMock.mockReturnValue({});

    const { unmount } = renderHook(() => useRemoveLine('lineKey1', true));
    unmount();

    expect(REMOVE_LINE).toHaveBeenCalledWith({ lineKey: 'lineKey1' });
  });

  it('should call REMOVE_LINE on unmount if disableLineCaching is true', () => {
    useOtherSettingsMock.mockReturnValue({
      sports: { disableLineCaching: true }
    });

    const { unmount } = renderHook(() => useRemoveLine('lineKey2'));
    unmount();

    expect(REMOVE_LINE).toHaveBeenCalledWith({ lineKey: 'lineKey2' });
  });

  it('should not call REMOVE_LINE on unmount if force and disableLineCaching are false', () => {
    useOtherSettingsMock.mockReturnValue({
      sports: { disableLineCaching: false }
    });

    const { unmount } = renderHook(() => useRemoveLine('lineKey3'));
    unmount();

    expect(REMOVE_LINE).not.toHaveBeenCalled();
  });
});
