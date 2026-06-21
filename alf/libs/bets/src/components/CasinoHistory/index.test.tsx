import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { betsActions, initialState, useBetsStore } from '../../store';
import { CasinoHistory } from './CasinoHistory';

jest.mock('@namespace/common', () => ({
  FILTER_URL_USE_TYPE: {},
  CommonLoader: () => <div data-testid="common-loader" />,
  Filter: () => <div data-testid="filter" />,
  DateSelect: () => null,
  lazyComponent: () => {}
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn().mockReturnValue({}),
  PageContext: 'PageContext'
}));

const CASINO_HISTORY_COMPONENT_ID = 'casino-history';

jest.mock('react', () => {
  const actualSet = jest.requireActual('lodash/set');

  return {
    ...jest.requireActual('react'),
    useContext: jest.fn().mockImplementation((context) => {
      switch (context) {
        case 'PageContext':
          return actualSet(
            {},
            `page.components[${CASINO_HISTORY_COMPONENT_ID}].config`,
            {}
          );
        default:
          return undefined;
      }
    })
  };
});

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({})),
  useHistory: jest.fn(() => ({ push: jest.fn() }))
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '' })),
  useI18n: jest.fn().mockReturnValue({
    f: {
      getFormats: jest.fn(() => ({})),
      getDateTime: jest.fn(() => ({
        startOf: jest.fn(() => ({
          plus: jest.fn(() => ({ toFormat: jest.fn() })),
          minus: jest.fn(() => ({ toFormat: jest.fn() }))
        })),
        toFormat: jest.fn(() => ({}))
      }))
    },
    t: jest.fn()
  })
}));

jest.mock('@alf/uikit', () => ({
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('./components/GameSectionResult', () => ({
  GameSectionResult: () => <div data-testid="game-section-result" />
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');

  return {
    ...actual,
    betsActions: {
      ...actual.betsActions,
      FETCH_BETS_CASINO_HISTORY: jest.fn(),
      FETCH_FILTER_DATA: jest.fn()
    }
  };
});

describe('libs/bets/CasinoHistory', () => {
  beforeEach(() => {
    useBetsStore.setState(initialState, true);
  });

  it('should not render "CommonLoader" when "isBetsFetching" is false', () => {
    const { queryByTestId } = render(
      <CasinoHistory id={CASINO_HISTORY_COMPONENT_ID} />
    );
    const result = queryByTestId('common-loader');

    expect(result).not.toBeInTheDocument();
  });

  it('should render "CommonLoader" when "isBetsFetching" is true', () => {
    useBetsStore.setState({
      isEmptyBets: false,
      isBetsFetching: true,
      casinoBetsHistory: []
    });

    const { getByTestId } = render(
      <CasinoHistory id={CASINO_HISTORY_COMPONENT_ID} />
    );
    const result = getByTestId('common-loader');

    expect(result).toBeInTheDocument();
  });

  it('should call "FETCH_BETS_CASINO_HISTORY" on init mount', () => {
    jest.useFakeTimers();

    render(<CasinoHistory id={CASINO_HISTORY_COMPONENT_ID} />);
    // Use timer because of debouncing FETCH_BETS_CASINO_HISTORY
    jest.runAllTimers();

    expect(betsActions.FETCH_BETS_CASINO_HISTORY).toHaveBeenCalledTimes(1);
  });

  it('should call "FETCH_FILTER_DATA" on init mount', () => {
    render(<CasinoHistory id={CASINO_HISTORY_COMPONENT_ID} />);

    expect(betsActions.FETCH_FILTER_DATA).toHaveBeenCalledTimes(1);
  });
});
