import { render } from '@testing-library/react';
import { SportItem } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest
    .fn()
    .mockReturnValue([
      { role: 'application', settings: { lineViewType: 'table' } }
    ])
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ cyberSport: '/' })
}));

jest.mock('@namespace/cms/src/hooks/useAmplitudeSettings', () => ({
  useAmplitudeSettings: jest.fn(() => ({ web: { whitelist: [] } }))
}));

jest.mock('@namespace/cms/src/storeSettings/selectors/generalRoutes', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    preMatchLobby: '/',
    liveSport: '/',
    games: '/',
    casinoLive: '/',
    instantGames: '/',
    navLobby: '/',
    promotion: '/',
    tournament: '/',
    pinnacle: '/',
    fantasyFootball: '/',
    twainSport: '/'
  })
}));

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useMatch: jest.fn().mockReturnValue({ pathname: 'test' }),
  useLocation: jest.fn().mockReturnValue({ pathname: 'test' })
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useGetActualPrefixForPath: jest.fn().mockReturnValue(() => {})
}));

describe('libs/sports/src/common/SportItem', () => {
  it('should render data-role="sport-name"', () => {
    const props = {
      sport: {},
      basePath: 'https://test.link/',
      onToggle: jest.fn(),
      withCounter: true,
      withExpandIcon: false,
      showPinIcon: false
    };
    const { container } = render(<SportItem {...props} />);
    const result = container.querySelector('[data-role="sport-name"]');
    expect(result).toBeInTheDocument();
  });
});
