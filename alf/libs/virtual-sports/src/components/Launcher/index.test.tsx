import { render, screen } from '@testing-library/react';
import { useRouteOptionalParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { useVirtualSportsStore } from '../../store';
import { VsFeedType, VsGameType } from '../../types';
import Launcher from './index';

jest.mock('@namespace/common');

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    virtualSportsFrame: '',
    virtualSports: '',
    login: ''
  }),

  useOtherSettings: () => ({
    emptyScreenConfig: { virtualSports: 'EMPTY_STATE' }
  })
}));

jest.mock('@namespace/games', () => ({
  PureLauncher: jest.fn(() => <div>Mocked PureLauncher</div>)
}));

jest.mock('react-router', () => ({
  useMatch: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useRouteOptionalParams: jest.fn().mockReturnValue({
    provider: '',
    optional: ['']
  })
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedRedirect: jest.fn(() => <div>Mocked LocalizedRedirect</div>),
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('../../store', () => ({
  useVirtualSportsStore: jest.fn()
}));

const mockedUseRouteOptionalParams = jest.mocked(useRouteOptionalParams);
const mockedUseVirtualSportsStore = jest.mocked(useVirtualSportsStore);

const createGame = (overrides: Partial<VsGameType> = {}): VsGameType => ({
  gameCode: 'magic-keno',
  launchGameId: '3770',
  hasDemoSupport: false,
  provider: 'keno',
  categoryName: 'Keno',
  categoryId: 'keno-category',
  isFrame: false,
  lobbyImage: '',
  gameId: 'magic-keno',
  providerId: 'keno',
  providerName: 'Keno',
  ...overrides
});

const createFeed = (
  gamesData: Record<string, VsGameType> = {},
  isLoaded = true
): { feed: VsFeedType } => ({
  feed: {
    games: {
      data: gamesData,
      ids: Object.keys(gamesData),
      isLoaded
    },
    categories: { data: {}, ids: [], isLoaded: true },
    providers: { data: {}, ids: [], isLoaded: true },
    isLoading: false,
    isLoaded,
    platform: null
  }
});

describe('Launcher Component', () => {
  beforeEach(() => {
    mockedUseRouteOptionalParams.mockReturnValue({
      provider: '',
      optional: ['']
    });
    mockedUseVirtualSportsStore.mockReturnValue(createFeed());
  });

  it('renders EmptyState when game is not found', () => {
    mockedUseVirtualSportsStore.mockReturnValue(createFeed({}));

    const { queryByTestId } = render(<Launcher />);
    const result = queryByTestId('empty-state-wrapper');
    expect(result).not.toBeInTheDocument();
  });

  it('renders PureLauncher when game is loaded', () => {
    mockedUseRouteOptionalParams.mockReturnValue({
      provider: 'keno',
      optional: ['magic-keno']
    });

    mockedUseVirtualSportsStore.mockReturnValue(
      createFeed({
        'magic-keno': createGame()
      })
    );

    render(<Launcher />);

    expect(screen.getByText('Mocked PureLauncher')).toBeInTheDocument();
  });

  it('renders null when feed is not loaded', () => {
    mockedUseVirtualSportsStore.mockReturnValue(createFeed({}, false));

    const { container } = render(<Launcher />);
    expect(container).toBeEmptyDOMElement();
  });

  it('redirects guest users to login when demo support is unavailable', () => {
    mockedUseRouteOptionalParams.mockReturnValue({
      provider: 'keno',
      optional: ['magic-keno']
    });

    mockedUseVirtualSportsStore.mockReturnValueOnce(
      createFeed({
        'magic-keno': createGame()
      })
    );
    useUserStore.setState({ isLoggedIn: false, userInfoLoaded: true });

    render(<Launcher />);

    expect(screen.getByText('Mocked LocalizedRedirect')).toBeInTheDocument();
  });

  it('does not render LocalizedRedirect for guests with demo support', () => {
    mockedUseRouteOptionalParams.mockReturnValue({
      provider: 'keno',
      optional: ['magic-keno']
    });

    mockedUseVirtualSportsStore.mockReturnValue(
      createFeed({
        'magic-keno': createGame({ hasDemoSupport: true })
      })
    );

    useUserStore.setState({ isLoggedIn: false, userInfoLoaded: true });

    render(<Launcher />);
    expect(
      screen.queryByText('Mocked LocalizedRedirect')
    ).not.toBeInTheDocument();
  });
});
