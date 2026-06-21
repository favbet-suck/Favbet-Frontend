import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useGetWebimInfo } from '../useGetWebimInfo';
import { loadWebim } from './utils/loadWebim';
import { useWebim } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../useGetWebimInfo', () => ({
  useGetWebimInfo: jest.fn()
}));

jest.mock('./utils/loadWebim', () => ({
  __esModule: true,
  loadWebim: jest.fn()
}));

const useI18nMock = useI18n as jest.Mock;
const useGetWebimInfoMock = useGetWebimInfo as jest.Mock;
const loadWebimMock = loadWebim as jest.Mock;

const renderUseWebim = (settings?: Record<string, unknown>) =>
  renderHook(() => useWebim(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider value={[settings]}>
        {children}
      </SiteSettingsContext.Provider>
    )
  });

describe('useWebim', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    window.webim = undefined;
    useI18nMock.mockReturnValue({ language: 'en' });
    useUserStore.setState({ isVipUser: false });
    useGetWebimInfoMock.mockReturnValue({ webimData: undefined });
    loadWebimMock.mockResolvedValue(undefined);
  });

  it('starts chat when webim api is already available', () => {
    const start = jest.fn();
    window.webim = {
      accountName: 'acc',
      domain: 'acc.webim.com',
      location: 'loc',
      api: { chat: { start } }
    };

    renderUseWebim({
      supportSettings: {
        supportWebim: {
          accountName: 'acc',
          chatLocations: { en: 'loc' }
        }
      }
    });

    window.StartWebim?.();

    expect(start).toHaveBeenCalledTimes(1);
  });

  it('loads webim and starts chat when api becomes available', async () => {
    jest.useFakeTimers();
    renderUseWebim({
      supportSettings: {
        supportWebim: {
          accountName: 'acc',
          chatLocations: { en: 'loc' },
          vipChatLocations: { en: 'vip' }
        }
      }
    });

    await act(async () => {
      window.StartWebim?.();
    });

    expect(loadWebimMock).toHaveBeenCalledWith({ accountName: 'acc' });

    window.webim = {
      accountName: 'acc',
      domain: 'acc.webim.com',
      location: 'loc',
      api: { chat: { start: jest.fn() } }
    };

    act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(window.webim?.api?.chat.start).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it('uses vip location for vip users', async () => {
    useUserStore.setState({ isVipUser: true });
    renderUseWebim({
      supportSettings: {
        supportWebim: {
          accountName: 'acc',
          chatLocations: { en: 'loc' },
          vipChatLocations: { en: 'vip' }
        }
      }
    });

    await act(async () => {
      window.StartWebim?.();
    });

    expect(window.webim?.location).toEqual('vip');
  });

  it('injects visitor data script when webim data is present', () => {
    useGetWebimInfoMock.mockReturnValue({ webimData: { foo: 'bar' } });

    renderUseWebim({
      supportSettings: {
        supportWebim: {
          accountName: 'acc',
          chatLocations: { en: 'loc' }
        }
      },
      otherSettings: {
        webimGuestMode: false
      }
    });

    const script = document.getElementById('webimInfo');
    expect(script?.textContent).toContain('webim_visitor');
  });

  it('replaces existing visitor data script', () => {
    useGetWebimInfoMock.mockReturnValue({ webimData: { foo: 'bar' } });
    const stale = document.createElement('script');
    stale.id = 'webimInfo';
    document.body.appendChild(stale);

    renderUseWebim({
      supportSettings: {
        supportWebim: {
          accountName: 'acc',
          chatLocations: { en: 'loc' }
        }
      },
      otherSettings: {
        webimGuestMode: false
      }
    });

    expect(document.getElementById('webimInfo')).not.toBe(stale);
  });
});
