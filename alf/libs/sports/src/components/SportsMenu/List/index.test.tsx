import { render } from '@testing-library/react';
import { LiveList } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([
      { role: 'application', settings: { lineViewType: 'table' } }
    ])
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    liveSport: 'https://test.link/',
    liveSportAll: 'https://test.link/',
    liveFavorites: 'https://test.link/'
  }),
  useConfig: jest
    .fn()
    .mockReturnValue({ config: { isShowAll: false, showCategories: false } })
}));

jest.mock('@namespace/cms/src/hooks/useAmplitudeSettings', () => ({
  useAmplitudeSettings: jest.fn(() => ({ web: { whitelist: [] } }))
}));

jest.mock('@namespace/cms/src/storeSettings/selectors/generalRoutes', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    preMatchLobby: '/test',
    liveSport: '/test',
    games: '/test',
    casinoLive: '/test',
    instantGames: '/test',
    navLobby: '/test',
    promotion: '/test',
    tournament: '/test',
    pinnacle: '/test',
    fantasyFootball: '/test',
    twainSport: '/test'
  })
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useLocation: jest.fn().mockReturnValue({ pathname: 'https://test.link/' })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

describe('libs/sports/src/components/SportsMenu/List', () => {
  it('should render data-role="live-sport-menu-container"', () => {
    const { container } = render(<LiveList id={1} />);
    const result = container.querySelector(
      '[data-role="live-sport-menu-container"]'
    );
    expect(result).toBeInTheDocument();
  });
});
