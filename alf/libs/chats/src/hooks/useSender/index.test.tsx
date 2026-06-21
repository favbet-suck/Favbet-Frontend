import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { formatAsUriParameters } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useSenderAuthToken } from './hooks/useSenderAuthToken';
import { loadSender } from './utils/loadSender';
import { useSender } from './index';

jest.mock('@namespace/cms', () => {
  const React = jest.requireActual('react');
  return {
    SiteSettingsContext: React.createContext(undefined)
  };
});

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { SUPPORT: 'SUPPORT' },
  logAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  formatAsUriParameters: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('./hooks/useSenderAuthToken', () => ({
  __esModule: true,
  useSenderAuthToken: jest.fn()
}));

jest.mock('./utils/loadSender', () => ({
  __esModule: true,
  loadSender: jest.fn()
}));

const formatAsUriParametersMock = formatAsUriParameters as jest.Mock;
const useI18nMock = useI18n as jest.Mock;
const useSenderAuthTokenMock = useSenderAuthToken as jest.Mock;
const loadSenderMock = loadSender as jest.Mock;

type SenderSettings = {
  supportSettings?: {
    supportSender?: Record<string, unknown>;
  };
};

const renderUseSenderWithSettings = (settings?: SenderSettings) =>
  renderHook(() => useSender(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider value={[settings]}>
        {children}
      </SiteSettingsContext.Provider>
    )
  });

const renderUseSender = (supportSender?: Record<string, unknown>) =>
  renderUseSenderWithSettings(
    supportSender
      ? {
          supportSettings: {
            supportSender
          }
        }
      : {
          supportSettings: {}
        }
  );

describe('useSender', () => {
  beforeEach(() => {
    delete window.ShowSupport;
    useSenderAuthTokenMock.mockReturnValue('auth');
    useUserStore.setState({ isVipUser: false });
    useI18nMock.mockReturnValue({ language: 'en' });
    useDeviceStore.setState({
      isDesktopDevice: true,
      isDesktop: true
    });
    formatAsUriParametersMock.mockReturnValue('params');
    window.SenderWidget = {
      isReady: jest.fn().mockReturnValue(true),
      showWidget: jest.fn(),
      restart: jest.fn()
    };
  });

  it('shows widget when sender is ready on desktop', () => {
    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      supportedLanguages: ['en']
    });

    const result = window.ShowSupport?.('info');

    expect(window.SenderWidget?.showWidget).toHaveBeenCalledTimes(1);
    expect(logAction).toHaveBeenCalledWith(LOG_ACTIONS.SUPPORT, {
      info: 'info'
    });
    expect(result).toEqual(false);
  });

  it('does not register ShowSupport when sender data is incomplete', () => {
    renderUseSender();

    expect(window.ShowSupport).toBeUndefined();
  });

  it('does not register ShowSupport when settings are missing', () => {
    renderUseSenderWithSettings();

    expect(window.ShowSupport).toBeUndefined();
  });

  it('loads sender when widget is not ready', async () => {
    jest.useFakeTimers();
    window.SenderWidget = {
      isReady: jest
        .fn()
        .mockReturnValueOnce(false)
        .mockReturnValueOnce(false)
        .mockReturnValueOnce(true),
      showWidget: jest.fn(),
      restart: jest.fn()
    };
    loadSenderMock.mockResolvedValue(undefined);

    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      supportedLanguages: ['en']
    });

    await act(async () => {
      window.ShowSupport?.();
    });

    expect(loadSenderMock).toHaveBeenCalledWith({
      src: 'url',
      id: 'sender',
      companyId: 'company',
      language: 'en',
      auth: 'auth'
    });

    await act(async () => {
      jest.runOnlyPendingTimers();
      jest.runOnlyPendingTimers();
    });

    expect(window.SenderWidget?.showWidget).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it('opens new window on mobile', () => {
    useDeviceStore.setState({
      isDesktopDevice: false,
      isDesktop: false
    });
    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      newWindowSrc: 'https://new',
      supportedLanguages: ['en']
    });

    const openSpy = jest.spyOn(global, 'open').mockImplementation(() => null);

    window.ShowSupport?.();

    expect(openSpy).toHaveBeenCalledWith('https://new?params', '_blank');
    openSpy.mockRestore();
  });

  it('uses vip company id for vip users on desktop', async () => {
    jest.useFakeTimers();
    useUserStore.setState({ isVipUser: true });
    window.SenderWidget = {
      isReady: jest.fn().mockReturnValueOnce(false).mockReturnValueOnce(true),
      showWidget: jest.fn(),
      restart: jest.fn()
    };
    loadSenderMock.mockResolvedValue(undefined);

    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      vipCompanyId: 'vip-company',
      supportedLanguages: ['en']
    });

    await act(async () => {
      window.ShowSupport?.();
    });

    expect(loadSenderMock).toHaveBeenCalledWith(
      expect.objectContaining({ companyId: 'vip-company' })
    );

    await act(async () => {
      jest.runOnlyPendingTimers();
    });

    jest.useRealTimers();
  });

  it('uses vip company id for vip users on mobile', () => {
    useDeviceStore.setState({
      isDesktopDevice: false,
      isDesktop: false
    });
    useUserStore.setState({ isVipUser: true });
    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      vipCompanyId: 'vip-company',
      newWindowSrc: 'https://new',
      supportedLanguages: ['en']
    });

    const openSpy = jest.spyOn(global, 'open').mockImplementation(() => null);

    window.ShowSupport?.();

    expect(formatAsUriParametersMock).toHaveBeenCalledWith(
      expect.objectContaining({ companyId: 'vip-company' })
    );
    expect(openSpy).toHaveBeenCalledWith('https://new?params', '_blank');
    openSpy.mockRestore();
  });

  it('uses default language when unsupported', () => {
    useI18nMock.mockReturnValue({ language: 'ru' });
    window.SenderWidget = {
      isReady: jest.fn().mockReturnValue(false),
      showWidget: jest.fn(),
      restart: jest.fn()
    };
    loadSenderMock.mockResolvedValue(undefined);
    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      supportedLanguages: ['en'],
      defaultLanguage: 'uk'
    });

    window.ShowSupport?.();

    expect(loadSenderMock).toHaveBeenCalledWith(
      expect.objectContaining({ language: 'uk' })
    );
  });

  it('falls back to current language when unsupported and no default', () => {
    useI18nMock.mockReturnValue({ language: 'ru' });
    window.SenderWidget = {
      isReady: jest.fn().mockReturnValue(false),
      showWidget: jest.fn(),
      restart: jest.fn()
    };
    loadSenderMock.mockResolvedValue(undefined);

    renderUseSender({
      id: 'sender',
      url: 'url',
      companyId: 'company',
      supportedLanguages: ['en']
    });

    window.ShowSupport?.();

    expect(loadSenderMock).toHaveBeenCalledWith(
      expect.objectContaining({ language: 'ru' })
    );
  });
});
