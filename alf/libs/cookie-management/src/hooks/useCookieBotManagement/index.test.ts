import { useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18nStore } from '@namespace/i18n';
import { useCookieBotManagement } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18nStore: jest.fn()
}));

const mockUseEffect = useEffect as jest.MockedFunction<typeof useEffect>;
const mockUseOtherSettings = useOtherSettings as jest.MockedFunction<
  typeof useOtherSettings
>;
const mockUseI18nStore = useI18nStore as jest.MockedFunction<
  typeof useI18nStore
>;

describe('cookie-management/hooks/useCookieBotManagement', () => {
  let addEventListenerSpy: jest.SpyInstance;
  let removeEventListenerSpy: jest.SpyInstance;
  let mockCleanup: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    Object.defineProperty(window, 'CookieConsent', {
      value: {
        consent: {
          preferences: false,
          statistics: false
        }
      },
      writable: true
    });

    addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    mockCleanup = jest.fn();

    mockUseEffect.mockImplementation((effect) => {
      const cleanup = effect();
      if (cleanup) {
        mockCleanup.mockImplementation(cleanup);
      }
    });
  });

  afterEach(() => {
    addEventListenerSpy.mockRestore();
    removeEventListenerSpy.mockRestore();
  });

  it('should add event listener when CookieBot is enabled', () => {
    mockUseI18nStore.mockReturnValue('en');
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true,
        cookieTypes: []
      }
    });

    global.renderHookWithProps({
      providers: [],
      getHook: () => useCookieBotManagement()
    });

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'CookiebotOnAccept',
      expect.any(Function)
    );
  });

  it('should not add event listener when CookieBot is disabled', () => {
    mockUseI18nStore.mockReturnValue('en');
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: false,
        cookieTypes: []
      }
    });

    global.renderHookWithProps({
      providers: [],
      getHook: () => useCookieBotManagement()
    });

    expect(addEventListenerSpy).not.toHaveBeenCalled();
  });

  it('should remove event listener on cleanup', () => {
    mockUseI18nStore.mockReturnValue('en');
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true,
        cookieTypes: []
      }
    });

    global.renderHookWithProps({
      providers: [],
      getHook: () => useCookieBotManagement()
    });

    mockCleanup();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'CookiebotOnAccept',
      expect.any(Function)
    );
  });
});
