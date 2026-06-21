import { render } from '@testing-library/react';
import { useRouteParams } from '@namespace/router';
import { FundsBonusDetailsV2 } from './FundsBonusDetailsV2';

let mockReplace = jest.fn();
let mockLoadBonusDetails = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/helpers', () => ({
  useTimeout: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({ replace: mockReplace })),
  useRouteParams: jest.fn(() => ({ bonusId: '123' }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    fundsBonusDetails: '/bonus-details',
    bonusesV2All: '/bonuses',
    fundsBonusList: '/bonuses/list'
  })),
  useComponentConfig: jest.fn(() => ({ isHeaderBackShow: true }))
}));

jest.mock('@namespace/bonuses', () => ({
  ACTIVATION_CHECK_DELAY: 3000,
  bonusTab: {
    bonus: 'bonus'
  },
  fundsAggregatedStatusesMap: {
    proposed: 'proposed',
    wagering: 'wagering'
  },
  MAX_ACTIVATION_CHECK_ATTEMPT: 2,
  useCrmBonusDetailsFetchCallback: jest.fn(() => ({
    isFetchingDetails: false,
    loadBonusDetails: mockLoadBonusDetails
  })),
  useFundsBonus: jest.fn(() => ({
    state: 'proposed',
    bonusName: 'Test Bonus',
    isActivation: false,
    bonusModelId: 274,
    bonusType: 'funds'
  })),
  useFundsBonusActions: jest.fn(() => ({
    acceptBonus: jest.fn(),
    isRequestProcessing: false
  }))
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('../../common/BonusBackHeader', () => ({
  BonusBackHeader: ({ title, bonusName }) => (
    <div data-testid="bonus-back-header">
      {title} - {bonusName}
    </div>
  )
}));

jest.mock('../../common/CrmBonusDetails', () => ({
  __esModule: true,
  default: ({ bonus, onAccept, ...props }) => (
    <div data-testid="crm-bonus-details" {...props}>
      {bonus.bonusName}
    </div>
  )
}));

jest.mock('../../../../components/ErrorPage', () => ({
  ErrorPage: () => <div data-testid="error-page">Error Page</div>
}));

jest.mock('../../constants', () => ({
  BONUS_CARD_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    ORANGE: 'orange'
  }
}));

describe('libs/bonuses/components/FundsBonusDetailsV2', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockReplace = jest.fn();
    mockLoadBonusDetails = jest.fn();

    // Reset to default mock values
    useRouteParams.mockReturnValue({ bonusId: '123' });
  });

  it('redirects to bonuses page if bonusId is missing', () => {
    useRouteParams.mockReturnValue({ bonusId: undefined });

    render(<FundsBonusDetailsV2 />);

    expect(mockReplace).toHaveBeenCalledWith('/bonuses');
  });

  it('calls loadBonusDetails when bonusId is present', () => {
    useRouteParams.mockReturnValue({ bonusId: '123' });

    render(<FundsBonusDetailsV2 />);

    expect(mockLoadBonusDetails).toHaveBeenCalled();
  });

  it('renders BonusBackHeader when isHeaderBackShow is true and not fetching', () => {
    const { getByTestId } = render(<FundsBonusDetailsV2 />);

    expect(getByTestId('bonus-back-header')).toBeInTheDocument();
    expect(getByTestId('bonus-back-header')).toHaveTextContent('Test Bonus');
  });

  it('renders CrmBonusDetails component', () => {
    const { getByTestId } = render(<FundsBonusDetailsV2 />);

    expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
    expect(getByTestId('crm-bonus-details')).toHaveTextContent('Test Bonus');
  });
});
