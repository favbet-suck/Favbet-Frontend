import { render } from '@testing-library/react';
import {
  useCrmBonusDetailsFetchCallback,
  useFundsBonus,
  useFundsBonusActions
} from '@namespace/bonuses';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useHistory, useRouteParams } from '@namespace/router';
import FundsBonusDetails from './FundsBonusDetailsV2';

jest.mock('@namespace/bonuses', () => ({
  useCrmBonusDetailsFetchCallback: jest.fn(),
  useFundsBonus: jest.fn(),
  useFundsBonusActions: jest.fn(),
  fundsAggregatedStatusesMap: {
    0: 'potential',
    1: 'proposed'
  },
  bonusTab: {
    bonus: 'bonus'
  },
  ACTIVATION_CHECK_DELAY: 1000,
  MAX_ACTIVATION_CHECK_ATTEMPT: 5,
  progressBarStates: {
    ACTIVE: 'active',
    DISABLED: 'disabled',
    NOT_ACTIVE: 'notActive',
    EXPIRED: 'expired',
    COMPLETED: 'completed'
  }
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(),
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  useTimeout: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useRouteParams: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  BonusHunterWrapper: ({ children }) => (
    <div data-testid="bonus-hunter-wrapper">{children}</div>
  )
}));

jest.mock('../../common/BonusBackHeader', () => ({
  BonusBackHeader: ({ title }) => (
    <div data-testid="bonus-back-header">{title}</div>
  )
}));

jest.mock('../../common/CrmBonusDetails', () => ({
  __esModule: true,
  default: ({
    bonus,
    status,
    onAccept,
    isRequestProcessing,
    isFetchingDetails
  }) => (
    <div data-testid="crm-bonus-details">
      <div data-testid="bonus-id">{bonus?.bonusId}</div>
      <div data-testid="status">{status}</div>
      <div data-testid="is-fetching">{isFetchingDetails?.toString()}</div>
      <div data-testid="is-processing">{isRequestProcessing?.toString()}</div>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
    </div>
  )
}));

describe('libs/bonuses/components/FundsBonusDetailsV2', () => {
  const mockReplace = jest.fn();
  const mockLoadBonusDetails = jest.fn();
  const mockAcceptBonus = jest.fn();

  const mockBonusDetails = {
    bonusId: 'bonus123',
    bonusName: 'Test Bonus',
    state: 0,
    isActivation: false
  };

  beforeEach(() => {
    jest.clearAllMocks();

    useHistory.mockReturnValue({ replace: mockReplace });

    useGeneralRoutes.mockReturnValue({
      fundsBonusDetails: '/bonus-details',
      bonusesV2All: '/bonuses',
      fundsBonusList: '/bonus-list'
    });

    useComponentConfig.mockReturnValue({ isHeaderBackShow: true });

    useRouteParams.mockReturnValue({ bonusId: 'bonus123' });

    useCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    });

    useFundsBonus.mockReturnValue(mockBonusDetails);

    useFundsBonusActions.mockReturnValue({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: false
    });

    useTimeout.mockImplementation(() => {});
  });

  it('should render without crashing', () => {
    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
  });

  it('should load bonus details on mount when bonusId is provided', () => {
    render(<FundsBonusDetails />);

    expect(mockLoadBonusDetails).toHaveBeenCalled();
  });

  it('should redirect to bonuses page if bonusId is missing', () => {
    useRouteParams.mockReturnValue({ bonusId: undefined });

    render(<FundsBonusDetails />);

    expect(mockReplace).toHaveBeenCalledWith('/bonuses');
  });

  it('should call useRouteParams with correct route pattern', () => {
    render(<FundsBonusDetails />);

    expect(useRouteParams).toHaveBeenCalledWith('/bonus-details/:bonusId');
  });

  it('should call useCrmBonusDetailsFetchCallback with correct parameters', () => {
    render(<FundsBonusDetails />);

    expect(useCrmBonusDetailsFetchCallback).toHaveBeenCalledWith(
      'bonus123',
      'bonus',
      '/bonus-list'
    );
  });

  it('should pass correct props to CrmBonusDetails', () => {
    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('bonus-id')).toHaveTextContent('bonus123');
    expect(getByTestId('status')).toHaveTextContent('potential');
    expect(getByTestId('is-fetching')).toHaveTextContent('false');
    expect(getByTestId('is-processing')).toHaveTextContent('false');
  });

  it('should render BonusBackHeader when isHeaderBackShow is true and not fetching', () => {
    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('bonus-back-header')).toBeInTheDocument();
    expect(getByTestId('bonus-back-header')).toHaveTextContent('Test Bonus');
  });

  it('should not render BonusBackHeader when isHeaderBackShow is false', () => {
    useComponentConfig.mockReturnValue({ isHeaderBackShow: false });

    const { queryByTestId } = render(<FundsBonusDetails />);

    expect(queryByTestId('bonus-back-header')).not.toBeInTheDocument();
  });

  it('should not render BonusBackHeader when isFetchingDetails is true', () => {
    useCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: true,
      loadBonusDetails: mockLoadBonusDetails
    });

    const { queryByTestId } = render(<FundsBonusDetails />);

    expect(queryByTestId('bonus-back-header')).not.toBeInTheDocument();
  });

  it('should render inside BonusHunterWrapper', () => {
    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    expect(getByTestId('bonus-hunter-wrapper')).toContainElement(
      getByTestId('crm-bonus-details')
    );
  });

  it('should call acceptBonus when button is clicked', () => {
    const { getByTestId } = render(<FundsBonusDetails />);

    const acceptButton = getByTestId('accept-button');
    acceptButton.click();

    expect(mockAcceptBonus).toHaveBeenCalled();
  });

  it('should show loading state', () => {
    useCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: true,
      loadBonusDetails: mockLoadBonusDetails
    });

    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('is-fetching')).toHaveTextContent('true');
  });

  it('should show processing state', () => {
    useFundsBonusActions.mockReturnValue({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: true
    });

    const { getByTestId } = render(<FundsBonusDetails />);

    expect(getByTestId('is-processing')).toHaveTextContent('true');
  });
});
