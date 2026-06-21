import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { initialState, useBetsStore } from '../../store';
import { CasinoDetails } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div />,
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  })),
  useGetPlatform: jest.fn(() => 'desktop')
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn,
  useRouteParams: jest.fn(() => ({
    date: 1,
    categoryId: 'random-category-id',
    gameId: 'random-game-id'
  }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({ casinoDetails: '' }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    f: {
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn(),
        startOf: jest.fn(() => ({
          toFormat: jest.fn(),
          plus: jest.fn(() => ({
            toISODate: jest.fn(),
            toFormat: jest.fn()
          }))
        }))
      }))
    }
  }),
  DATE_FORMATS_TYPES: {}
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: () => {},
  NoData: () => <div data-testid="no-data" />,
  CommonLoader: () => <div data-testid="common-loader" />
}));

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    betsActions: {
      ...actual.betsActions,
      GET_CASINO_GAME_ROUNDS: jest.fn()
    }
  };
});

jest.mock('../../api/getCasinoGameRounds', () => ({
  getCasinoGameRounds: jest.fn(() => ({
    items: [],
    meta: { pageCount: 0, pageNumber: 0 }
  }))
}));

describe('libs/bets/CasinoDetails', () => {
  beforeEach(() => {
    useBetsStore.setState(initialState, true);
  });

  it('should render "NoData"', () => {
    const { getByTestId } = render(<CasinoDetails />);
    const result = getByTestId('no-data');

    expect(result).toBeInTheDocument();
  });

  it('should render "CommonLoader" on fetching', () => {
    useBetsStore.setState({
      isBetsFetching: true,
      gameRounds: [],
      isShowMoreRounds: false
    });

    const { getByTestId } = render(<CasinoDetails />);
    const result = getByTestId('common-loader');

    expect(result).toBeInTheDocument();
  });

  it('should not render "CommonLoader"', () => {
    useBetsStore.setState({
      isBetsFetching: false,
      gameRounds: [],
      isShowMoreRounds: false
    });

    const { queryByTestId } = render(<CasinoDetails />);
    const result = queryByTestId('common-loader');

    expect(result).not.toBeInTheDocument();
  });
});
