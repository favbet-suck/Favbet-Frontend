import { render } from '@testing-library/react';
import { useComponentConfig } from '@namespace/cms';
import { useRouteParams } from '@namespace/router';
import WrappedFreeSpinBonusDetails from './FreeSpinBonusDetailsV2';

let mockAcceptFreeSpin;
let mockLoadBonusDetails;
let mockReplace;

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useRef: jest.fn().mockReturnValue({ current: '' }),
  useContext: jest
    .fn()
    .mockReturnValue([{ accountStatuses: { isSuspendedUser: true } }, []]),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(() => ({ isHeaderBackShow: true })),
  useGeneralRoutes: jest.fn().mockReturnValue({
    promotions: '/promotions',
    casinoBonusDetails: '/casinoBonusDetails',
    casinoBonusList: '/casinoBonusList',
    bonusesV2All: '/bonusesV2All'
  }),
  useOtherSettings: jest.fn().mockReturnValue({ payments: {} })
}));

jest.mock('@namespace/common', () => ({
  BonusHunterWrapper: ({ children, ...props }) => (
    <div {...props}>{children}</div>
  ),
  lazyComponent: jest.fn()
}));

jest.mock('../../common/BonusBackHeader', () => ({
  BonusBackHeader: ({ title, ...props }) => (
    <div data-testid="bonus-back-header" {...props}>
      {title}
    </div>
  )
}));

jest.mock('../../common/CrmBonusDetails', () =>
  jest.fn(() => <div data-testid="bonus-details" />)
);

jest.mock('@namespace/helpers', () => ({
  useTimeout: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/router', () => {
  mockReplace = jest.fn();
  return {
    useHistory: jest.fn(() => ({ push: jest.fn(), replace: mockReplace })),
    useRouteParams: jest.fn(() => ({}))
  };
});

jest.mock('../HistoryButton', () => ({
  HistoryButton: ({ title }) => <div data-testid="history-button">{title}</div>
}));

jest.mock('@namespace/bonuses', () => {
  mockAcceptFreeSpin = jest.fn();
  mockLoadBonusDetails = jest.fn();

  return {
    useCrmBonusDetailsFetchCallback: jest.fn().mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    }),
    useFreeSpinBonusActions: jest.fn().mockReturnValue({
      acceptFreeSpin: mockAcceptFreeSpin,
      isRequestProcessing: false
    }),
    useFreeSpinBonus: jest.fn().mockReturnValue({
      state: 'inProgress',
      isActivation: false,
      bonusName: 'Test Bonus'
    }),
    bonusesActions: { FETCH_WAGER_BONUSES: jest.fn(() => ({})) },
    bonusTab: {
      bonus: 'bonus',
      casino: 'casino',
      riskFree: 'riskfree'
    },
    freeSpinAggregatedStatusesMap: { inProgress: 'inProgress', new: 'new' }
  };
});

jest.mock('../../constants', () => ({
  BONUS_CARD_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    ORANGE: 'orange'
  }
}));

describe('libs/bonuses/components/FreeSpinBonusDetailsV2', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders BonusBackHeader and BonusDetails correctly', () => {
    useRouteParams.mockReturnValue({
      bonusId: '123'
    });

    const { getByTestId } = render(
      <WrappedFreeSpinBonusDetails id="test-id" />
    );

    expect(getByTestId('bonus-back-header')).toHaveTextContent('Test Bonus');
    expect(getByTestId('bonus-details')).toBeInTheDocument();
  });

  it('Calls loadBonusDetails on mount when bonusId is present', () => {
    useRouteParams.mockReturnValue({
      bonusId: '123'
    });

    render(<WrappedFreeSpinBonusDetails id="test-id" />);

    expect(mockLoadBonusDetails).toHaveBeenCalledTimes(1);
  });

  it('Redirects to /bonuses if bonusId is missing', () => {
    useRouteParams.mockReturnValue({
      bonusId: undefined
    });

    render(<WrappedFreeSpinBonusDetails id="test-id" />);

    expect(mockReplace).toHaveBeenCalledWith('/bonusesV2All');
  });

  it('Does not render BonusBackHeader if isHeaderBackShow is false', () => {
    useComponentConfig.mockReturnValue({
      config: { isHeaderBackShow: false }
    });

    const { queryByTestId } = render(
      <WrappedFreeSpinBonusDetails id="test-id" />
    );

    expect(queryByTestId('bonus-back-header')).not.toBeInTheDocument();
  });
});
