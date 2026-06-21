import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useBets, useBetsStore } from '../../store';
import { BetsHistory } from './BetsHistory';

jest.mock('@namespace/common', () => ({
  DateSelect: () => null,
  DATE_FILTER: '',
  FILTER_ALL_VALUE: 'FILTER_ALL_VALUE',
  FILTER_URL_USE_TYPE: {},
  lazyComponent: () => {},
  NoData: () => <div data-testid="no-data" />,
  Filter: () => <div data-testid="filter" />
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(() => ({
    services: [],
    dateFilter: [],
    payoutFilter: [],
    amountFilter: []
  }))
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SkeletTable: () => <div data-testid="skelet-table" />
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getDateTime: jest.fn(() => ({
        minus: jest.fn(() => ({ toISODate: jest.fn() })),
        plus: jest.fn(() => ({ toISODate: jest.fn() }))
      }))
    }
  }),
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({ push: jest.fn() })),
  useSearchParams: () => jest.fn(() => ({}))
}));

jest.mock('@namespace/themes', () => ({
  __esModule: true,
  useThemeComponents: jest.fn(() => ({
    NoBetsSportFound: () => <div data-testid="no-data" />
  })),
  getThemesComponent: jest.fn(),
  getThemesHook: jest.fn(),
  ELEMENT_NAMES: { NOTIFICATION_BODY: 'NOTIFICATION_BODY' },
  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

jest.mock('./components/BetsList', () => ({
  BetsList: () => <div data-testid="bets-list" />
}));

jest.mock('./components/ShowMore', () => ({
  ShowMore: () => <div data-testid="show-more" />
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(() => [1, jest.fn()])
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    betsActions: {
      FETCH_BETS: jest.fn()
    },
    useBets: jest.fn()
  };
});

describe('libs/bets/BetsHistory', () => {
  it('should render "NoData" for "isBetsFetching" true or "bets" is empty', () => {
    const { getByTestId } = render(<BetsHistory />);
    const result = getByTestId('no-data');

    expect(result).toBeInTheDocument();
  });

  it('should render "SkeletTable" for existing "bets"', () => {
    (useBets as jest.Mock).mockImplementationOnce(() => ({
      cardResult: 'random'
    }));

    useBetsStore.setState({
      isBetsFetching: true,
      betsCount: 1
    });

    const { getByTestId } = render(<BetsHistory />);
    const result = getByTestId('skelet-table');

    expect(result).toBeInTheDocument();
  });

  it('should render "BetsList" for existing "bets" and "page" is 2', () => {
    (useBets as jest.Mock).mockImplementationOnce(() => ({
      cardResult: 'random'
    }));

    const { getByTestId } = render(<BetsHistory />);
    const result = getByTestId('bets-list');

    expect(result).toBeInTheDocument();
  });

  it('should render "show more" button for bets amount is 11', () => {
    useBetsStore.setState({
      isBetsFetching: false,
      betsCount: 11
    });

    const { getByTestId } = render(<BetsHistory />);
    const result = getByTestId('show-more');

    expect(result).toBeInTheDocument();
  });
});
