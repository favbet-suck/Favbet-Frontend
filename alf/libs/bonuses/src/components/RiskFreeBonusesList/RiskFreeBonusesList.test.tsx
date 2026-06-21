import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useRiskFreeBonusesFetchCallbacks } from '../../hooks/useRiskFreeBonusesFetchCallbacks';
import { useBonusesStore } from '../../store';
import RiskFreeBonusesList from './RiskFreeBonusesList';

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
jest.mock('@namespace/cms');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../hooks/useRiskFreeBonusesFetchCallbacks');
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

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn(),
  useTimeout: jest.fn()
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

jest.mock('../../../../account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="personal-office-wrapper">{children}</div>
  )
}));

jest.mock('../../common/EmptyBetInsuranceList', () => ({
  EmptyBetInsuranceList: () => (
    <div data-testid="empty-bet-insurance-list">No bet insurance bonuses</div>
  )
}));

jest.mock('../../common/EmptyBonusList', () => ({
  EmptyBonusList: ({ title }: { title: string }) => (
    <div data-testid="empty-bonus-list">{title}</div>
  )
}));

jest.mock('../../common/HistoryButton', () => ({
  HistoryButton: ({ link, title }: { link: string; title: string }) => (
    <a data-testid="history-button" href={link}>
      {title}
    </a>
  )
}));

jest.mock('../../common/RiskFreeBonusCard', () => ({
  RiskFreeBonusCard: ({
    bonusId,
    onAccept
  }: {
    bonusId: number;
    onAccept: () => void;
  }) => (
    <div data-testid="risk-free-bonus-card" data-bonus-id={bonusId}>
      <button onClick={onAccept} data-testid="accept-bonus">
        Accept Bonus {bonusId}
      </button>
    </div>
  )
}));

// Mocked functions
const mockLogAction = jest.mocked(logAction);
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);
const mockUseOtherSettings = jest.mocked(useOtherSettings);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseRiskFreeBonusesFetchCallbacks = jest.mocked(
  useRiskFreeBonusesFetchCallbacks
);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockRiskFreeBonuses = {
  data: {
    1: { id: 1, state: 'active' },
    2: { id: 2, state: 'active' }
  },
  ids: [1, 2],
  totalCount: 2
};

describe('RiskFreeBonusesList', () => {
  const mockLoadBonusesList = jest.fn();
  const mockLoadMoreBonusesList = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Reset mocks to default values
    mockUseLogAmplitude.mockReturnValue(jest.fn());
    mockUseGeneralRoutes.mockReturnValue({
      riskFreeBonusHistory: '/risk-free-history'
    });
    mockUseOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false,
      isBetInsuranceEnabled: false
    });

    mockUseRiskFreeBonusesFetchCallbacks.mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false
    });

    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    mockUseBonusesStore.mockReturnValue({
      data: {},
      ids: [],
      totalCount: 0
    });

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should show skeleton loader when fetching bonuses', () => {
      mockUseRiskFreeBonusesFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false
      });

      const { getByTestId } = render(<RiskFreeBonusesList />);

      expect(getByTestId('skeleton-loader')).toBeInTheDocument();
    });
  });

  describe('Empty States', () => {
    it('should show empty bonus list when no bonuses and bet insurance disabled', () => {
      const { getByTestId } = render(<RiskFreeBonusesList />);

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-list')).toHaveTextContent(
        'account.bonusCard.riskFree.emptyList'
      );
    });

    it('should show empty bet insurance list when no bonuses and bet insurance enabled', () => {
      mockUseOtherSettings.mockReturnValue({
        isPreWagerBonusesEnabled: false,
        isBetInsuranceEnabled: true
      });

      const { getByTestId } = render(<RiskFreeBonusesList />);

      expect(getByTestId('empty-bet-insurance-list')).toBeInTheDocument();
    });
  });

  describe('Bonuses List', () => {
    it('should render bonus cards when bonuses are available', () => {
      mockUseBonusesStore.mockReturnValue(mockRiskFreeBonuses);

      const { getAllByTestId } = render(<RiskFreeBonusesList />);

      const bonusCards = getAllByTestId('risk-free-bonus-card');
      expect(bonusCards).toHaveLength(2);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
    });

    it('should call onAfterAccept when bonus is accepted', () => {
      mockUseBonusesStore.mockReturnValue(mockRiskFreeBonuses);

      const { getAllByTestId } = render(<RiskFreeBonusesList />);

      const acceptButton = getAllByTestId('accept-bonus')[0];
      fireEvent.click(acceptButton);

      // The onAfterAccept callback should trigger these functions
      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });

  describe('Show More Button', () => {
    it('should show "show more" button when total count exceeds displayed bonuses', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonuses,
        totalCount: 5 // More than the 2 displayed
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);

      const { getByTestId } = render(<RiskFreeBonusesList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveTextContent('account.riskFree.showMore');
    });

    it('should not show "show more" button when all bonuses are displayed', () => {
      mockUseBonusesStore.mockReturnValue(mockRiskFreeBonuses);

      const { queryByText } = render(<RiskFreeBonusesList />);

      expect(queryByText('account.riskFree.showMore')).not.toBeInTheDocument();
    });

    it('should call loadMoreBonusesList when "show more" button is clicked', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonuses,
        totalCount: 5
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);

      const { getByTestId } = render(<RiskFreeBonusesList />);

      const showMoreButton = getByTestId('button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesList).toHaveBeenCalled();
    });

    it('should disable "show more" button when fetching more bonuses', () => {
      const bonusesWithMore = {
        ...mockRiskFreeBonuses,
        totalCount: 5
      };
      mockUseBonusesStore.mockReturnValue(bonusesWithMore);
      mockUseRiskFreeBonusesFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true
      });

      const { getByTestId } = render(<RiskFreeBonusesList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeDisabled();
    });
  });

  describe('History Button', () => {
    it('should render history button with correct link and title', () => {
      const { getByTestId } = render(<RiskFreeBonusesList />);

      const historyButton = getByTestId('history-button');
      expect(historyButton).toBeInTheDocument();
      expect(historyButton).toHaveAttribute('href', '/risk-free-history');
      expect(historyButton).toHaveTextContent(
        'account.riskFree.historyButtonLabel'
      );
    });
  });

  describe('Analytics', () => {
    it('should log analytics events on component mount', () => {
      const mockLogAmplitudeFunction = jest.fn();
      mockUseLogAmplitude.mockReturnValue(mockLogAmplitudeFunction);

      render(<RiskFreeBonusesList />);

      expect(mockLogAction).toHaveBeenCalledWith('Profile Bonus', {
        Category: 'Risk free bet'
      });
      expect(mockLogAmplitudeFunction).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.open',
        attributes: {
          bonus_tab: 'riskfree',
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });

    it('should load bonuses list on component mount', () => {
      render(<RiskFreeBonusesList />);

      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });
});
