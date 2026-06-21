import { renderHook } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { trackFavTv } from '../../api/trackFavTv';
import { useEvent } from '../../store';
import { useTrackFavTv } from './index';

const mockSettings = { siteConfig: { defaultCountry: 'UA' } };
const mockUser = { id: 456, countryId: 'UA' };

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));
jest.mock('../../store', () => ({
  useEvent: jest.fn()
}));
jest.mock('../../api/trackFavTv', () => ({
  trackFavTv: jest.fn()
}));

describe('useTrackFavTv', () => {
  const mockEvent = {
    id: 123,
    provider: 'mockProvider',
    eventDt: new Date().toISOString()
  };

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({ language: 'en' });
    (useEvent as jest.Mock).mockReturnValue(mockEvent);
    useSettingsStore.setState(mockSettings);
    useUserStore.setState(mockUser);
  });

  it('should call trackFavTv on unload if isValidStream is true', () => {
    const { unmount } = renderHook(() =>
      useTrackFavTv({ eventId: 123, isValidStream: true })
    );

    const mockDateObject = new Date('2021-02-26T22:42:16.652Z');
    const spy = jest
      .spyOn(global, 'Date')
      .mockImplementation(() => mockDateObject);

    unmount();

    spy.mockRestore();

    expect(trackFavTv).toHaveBeenCalledWith(
      expect.objectContaining({
        eventId: 123,
        provider: mockEvent.provider,
        timeStart: mockEvent.eventDt,
        language: 'en',
        domain: window.location.origin,
        userId: mockUser.id,
        countryId: mockUser.countryId
      })
    );
  });

  it('should not call trackFavTv if isValidStream is false', () => {
    const { unmount } = renderHook(() =>
      useTrackFavTv({ eventId: 123, isValidStream: false })
    );

    unmount();

    expect(trackFavTv).not.toHaveBeenCalled();
  });

  it('should not call trackFavTv if 30 seconds has not passed', () => {
    jest.useFakeTimers();
    const { unmount } = renderHook(() =>
      useTrackFavTv({ eventId: 123, isValidStream: true })
    );

    jest.advanceTimersByTime(29000);

    unmount();

    expect(trackFavTv).not.toHaveBeenCalled();

    jest.useRealTimers();
  });

  it('should call trackFavTv if more than 30 seconds has passed', () => {
    jest.useFakeTimers();
    const { unmount } = renderHook(() =>
      useTrackFavTv({ eventId: 123, isValidStream: true })
    );

    jest.advanceTimersByTime(31000);

    unmount();

    expect(trackFavTv).toHaveBeenCalled();

    jest.useRealTimers();
  });
});
