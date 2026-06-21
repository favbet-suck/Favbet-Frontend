import { act, render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useRouteParams } from '@namespace/router';
import { useVirtualSportsStore } from '../../store';
import LobbyMenu from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useRef: jest.fn().mockReturnValue({ current: { parentNode: { style: {} } } }),
  useContext: jest.fn(() => [
    { translations: {} },
    { SET_LANG_TRANSLATIONS: jest.fn() }
  ])
}));

jest.mock('@namespace/cms', () => ({
  useConfig: jest.fn(() => ({ config: '' })),
  useGeneralRoutes: () => ({ helperText: '' })
}));

jest.mock('../../store', () => ({
  useVirtualSportsStore: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() }),
  useRouteParams: jest.fn().mockReturnValue({
    provider: ''
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  }),
  SET_LANG_TRANSLATIONS: jest.fn()
}));

describe('LobbyMenu Component', () => {
  const mockUseDeviceStore = useDeviceStore as unknown as jest.Mock;
  const mockUseVirtualSportsStore =
    useVirtualSportsStore as unknown as jest.Mock;
  const mockUseConfig = useConfig as unknown as jest.Mock;
  const mockUseRouteParams = useRouteParams as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseDeviceStore.mockReturnValue({
      isDesktop: true,
      isMobile: false
    });

    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        providers: { data: { keno: { games: ['magic-keno'] } } },
        games: {
          data: {
            'magic-keno': {
              gameId: 'magic-keno',
              launchGameId: '3770',
              gameCode: 'magic-keno',
              providerId: 'keno',
              hasDemoSupport: false
            }
          }
        },
        isLoaded: true
      }
    });
  });

  it('renders mobile menu when not in desktop mode', () => {
    mockUseDeviceStore.mockReturnValue({
      isDesktop: false,
      isMobile: true
    });

    const { getByTestId } = render(<LobbyMenu id="test-id" />);
    const result = getByTestId('vs-lobby-menu-mobile');
    expect(result).toBeInTheDocument();
  });

  it('renders desktop menu when in desktop mode', () => {
    mockUseDeviceStore.mockReturnValue({
      isDesktop: true,
      isMobile: false
    });

    const { getByTestId } = render(<LobbyMenu id="test-id" />);
    const result = getByTestId('vs-lobby-menu-desktop');
    expect(result).toBeInTheDocument();
  });

  it('hides menu for specific providers (hideForProviders)', () => {
    mockUseConfig.mockReturnValue({
      config: { hideForProviders: ['betradar'] }
    });
    mockUseRouteParams.mockReturnValue({ provider: 'betradar' });

    let container: HTMLElement | undefined;

    act(() => {
      container = render(<LobbyMenu id="test-id" />).container;
    });

    const parentNodeStyle = (container?.firstChild as HTMLElement)
      ?.parentNode as HTMLElement;
    expect(parentNodeStyle?.style?.display).toBe('none');
  });

  it('hides menu if no sports are loaded when feed is loaded', () => {
    mockUseVirtualSportsStore.mockReturnValue({
      feed: {
        providers: { data: {} },
        games: { data: {} },
        isLoaded: true
      }
    });

    let container: HTMLElement | undefined;

    act(() => {
      container = render(<LobbyMenu id="test-id" />).container;
    });

    const parentNodeStyle = (container?.firstChild as HTMLElement)
      ?.parentNode as HTMLElement;
    expect(parentNodeStyle?.style?.display).toBe('none');
  });
});
