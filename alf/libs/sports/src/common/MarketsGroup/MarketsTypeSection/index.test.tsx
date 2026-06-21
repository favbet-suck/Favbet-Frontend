import { render } from '@testing-library/react';
import { MarketsTypeSection } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([
    { role: 'application', settings: { lineViewType: 'table' } },
    {
      INCREMENT_OUTCOME_CLICK_COUNTER: 0,
      SET_BETSLIP_STATUS: 0,
      ADD_TO_STORE: 0,
      DELETE_FROM_STORE: 0,
      CLEAN_STORE: 0
    }
  ])
}));

jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({ cyberSport: '/' }),
  SiteSettingsContext: 'SiteSettingsContext'
}));

jest.mock('@namespace/cms/src/hooks/useAmplitudeSettings', () => ({
  useAmplitudeSettings: jest.fn(() => ({ web: { whitelist: [] } }))
}));

jest.mock('@namespace/router', () => ({
  ...jest.requireActual('@namespace/router'),
  useHistory: jest.fn(() => ({
    push: jest.fn()
  })),
  useLocation: jest.fn(() => ({
    pathname: '/test'
  }))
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

describe('libs/sports/src/common/MarketsGroup/MarketsTypeSection', () => {
  const listOfMarkets = [
    {
      marketId: 123,
      marketHasParam: false,
      outcomeIds: [1, 2, 3],
      resultTypeId: 1,
      increasedOdds: false,
      marketTemplateViewId: 1,
      marketTemplateId: 1,
      marketTemplateViewSchema: false
    }
  ];

  const marketsOutcomes = {
    1: {
      outcomeTypeId: 7,
      outcomeCoef: 1.3
    },
    2: {
      outcomeTypeId: 6,
      outcomeCoef: 1.6
    },
    3: {
      outcomeTypeId: 5,
      outcomeCoef: 1.5
    }
  };

  const props = {
    title: 'My Super Title',
    listOfMarkets,
    marketsOutcomes,
    eventId: 11,
    lineView: 'table'
  };

  const attributeTitle = props.title.toLowerCase().replaceAll(' ', '-');
  const attributes = [
    `[data-role="market-${attributeTitle}"]`,
    `[data-role="outcome-container-${attributeTitle}"]`
  ];

  it.each(attributes)('should render %s', (attribute) => {
    const { container } = render(<MarketsTypeSection {...props} />);
    const result = container.querySelector(attribute);
    expect(result).toBeInTheDocument();
  });
});
