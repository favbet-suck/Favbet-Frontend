import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { useRiskFreeBonusesHistoryFetchCallbacks } from '../../hooks/useRiskFreeBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';
import RiskFreeBonusesHistoryList from './RiskFreeBonusesHistoryList';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => (
    <div data-testid="box">{children}</div>
  ),
  Button: ({
    children,
    onClick,
    processing,
    'data-testid': testId,
    ...props
  }: {
    children: ReactNode;
    onClick?: () => void;
    processing?: boolean;
    'data-testid'?: string;
  }) => (
    <button
      onClick={onClick}
      disabled={processing}
      data-testid={testId || 'button'}
      {...props}
    >
      {children}
    </button>
  ),
  SkeletTable: ({ classNames }: { classNames?: Record<string, string> }) => (
    <div data-testid="skeleton-loader" className={classNames?.classNameWrapper}>
      Loading...
    </div>
  )
}));

jest.mock('@namespace/analytics');
jest.mock('../../hooks/useRiskFreeBonusesHistoryFetchCallbacks');
jest.mock('../../store');

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="bonus-hunter-wrapper">{children}</div>
  ),
  SelfExcludedWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="self-excluded-wrapper">{children}</div>
  )
}));

jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: {
    API_WITH_TIME: 'yyyy-MM-dd HH:mm:ss'
  },
  useI18n: jest.fn(() => ({
    t: (key: string) => key,
    f: {
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn(() => '2024-01-01 12:00:00')
      }))
    }
  }))
}));

jest.mock('../../common/EmptyBonusHistoryList', () => ({
  EmptyBonusHistoryList: ({ title }: { title: string }) => (
    <div data-testid="empty-bonus-history-list">{title}</div>
  )
}));

jest.mock('../../common/RiskFreeBonusCard', () => ({
  RiskFreeBonusCard: ({ bonusId }: { bonusId: number }) => (
    <div data-testid="risk-free-bonus-card" data-bonus-id={bonusId}>
      Bonus Card {bonusId}
    </div>
  )
}));

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseRiskFreeBonusesHistoryFetchCallbacks = jest.mocked(
  useRiskFreeBonusesHistoryFetchCallbacks
);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockRiskFreeBonusesHistory = {
  data: {
    1: { id: 1, state: 'completed' },
    2: { id: 2, state: 'cancelled' }
  },
  ids: [1, 2],
  totalCount: 2
};

describe('RiskFreeBonusesHistoryList', () => {
  const mockLoadBonusesList = jest.fn();
  const mockLoadMoreBonusesList = jest.fn();
  const mockLogAmplitude = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Reset mocks to default values
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseRiskFreeBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false
    });

    mockUseBonusesStore.mockReturnValue({
      data: {},
      ids: [],
      totalCount: 0
    });

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should show skeleton loader when fetching bonuses', () => {
      mockUseRiskFreeBonusesHistoryFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false
      });

      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      expect(getByTestId('skeleton-loader')).toBeInTheDocument();
    });
  });

  describe('Empty State', () => {
    it('should show empty bonus history list when no bonuses', () => {
      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      expect(getByTestId('empty-bonus-history-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-history-list')).toHaveTextContent(
        'account.bonusCard.riskFree.emptyHistoryList'
      );
    });
  });

  describe('Bonuses History List', () => {
    it('should render bonus cards when bonuses are available', () => {
      mockUseBonusesStore.mockReturnValue(mockRiskFreeBonusesHistory);

      const { getAllByTestId } = render(<RiskFreeBonusesHistoryList />);

      const bonusCards = getAllByTestId('risk-free-bonus-card');
      expect(bonusCards).toHaveLength(2);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
    });
  });

  describe('Show More Button', () => {
    it('should show "show more" button when total count exceeds displayed bonuses', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonusesHistory,
        totalCount: 5 // More than the 2 displayed
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);

      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveTextContent('account.riskFree.showMore');
    });

    it('should not show "show more" button when all bonuses are displayed', () => {
      mockUseBonusesStore.mockReturnValue(mockRiskFreeBonusesHistory);

      const { queryByText } = render(<RiskFreeBonusesHistoryList />);

      expect(queryByText('account.riskFree.showMore')).not.toBeInTheDocument();
    });

    it('should call loadMoreBonusesList when "show more" button is clicked', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonusesHistory,
        totalCount: 5
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);

      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesList).toHaveBeenCalled();
    });

    it('should disable "show more" button when fetching more bonuses', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonusesHistory,
        totalCount: 5
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);
      mockUseRiskFreeBonusesHistoryFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true
      });

      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeDisabled();
    });
  });

  describe('Analytics and Initialization', () => {
    it('should log analytics events on component mount', () => {
      render(<RiskFreeBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.open',
        attributes: {
          bonus_tab: 'riskfree',
          registration_date: '2024-01-01 12:00:00',
          history: true
        }
      });
    });

    it('should load bonuses list on component mount', () => {
      render(<RiskFreeBonusesHistoryList />);

      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });

  describe('Wrapper Components', () => {
    it('should wrap component in SelfExcludedWrapper and BonusHunterWrapper', () => {
      const { getByTestId } = render(<RiskFreeBonusesHistoryList />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    });
  });
});
