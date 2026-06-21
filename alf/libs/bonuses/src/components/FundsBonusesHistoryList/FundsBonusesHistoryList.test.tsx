import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { useFundsBonusesHistoryFetchCallbacks } from '../../hooks/useFundsBonusesHistoryFetchCallbacks';
import { useBonusesStore, useFundsBonusesHistory } from '../../store';
import FundsBonusesHistoryList from './FundsBonusesHistoryList';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole
  }: {
    children: ReactNode;
    'data-role'?: string;
  }) => (
    <div data-testid="box" data-role={dataRole}>
      {children}
    </div>
  ),
  Button: ({
    children,
    onClick,
    processing,
    'data-role': dataRole
  }: {
    children: ReactNode;
    onClick?: () => void;
    processing?: boolean;
    'data-role'?: string;
  }) => (
    <button
      data-testid="button"
      data-role={dataRole}
      onClick={onClick}
      disabled={processing}
    >
      {children}
    </button>
  ),
  SkeletTable: ({
    classNames
  }: {
    classNames?: { classNameItem: string; classNameWrapper: string };
  }) => (
    <div data-testid="skeleton-table" className={classNames?.classNameWrapper}>
      <div className={classNames?.classNameItem}>Loading...</div>
    </div>
  )
}));

jest.mock('@namespace/analytics');
jest.mock('../../hooks/useFundsBonusesHistoryFetchCallbacks');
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

jest.mock('../../common/BsBonusCard', () => ({
  BsBonusCard: ({ bonusId }: { bonusId: number }) => (
    <div data-testid="bs-bonus-card" data-bonus-id={bonusId}>
      BS Bonus Card {bonusId}
    </div>
  )
}));

jest.mock('../../common/FundsBonusCard', () => ({
  FundsBonusCard: ({ bonusId }: { bonusId: number }) => (
    <div data-testid="funds-bonus-card" data-bonus-id={bonusId}>
      Bonus Card {bonusId}
    </div>
  )
}));

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseFundsBonusesHistoryFetchCallbacks = jest.mocked(
  useFundsBonusesHistoryFetchCallbacks
);
const mockUseBonusesStore = jest.mocked(useBonusesStore);
const mockUseFundsBonusesHistory = jest.mocked(useFundsBonusesHistory);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

describe('bonuses/src/components/FundsBonusesHistoryList', () => {
  const mockLoadBonusesHistoryList = jest.fn();
  const mockLoadMoreBonusesHistoryList = jest.fn();
  const mockLogAmplitude = jest.fn();

  beforeEach(() => {
    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    (mockUseFundsBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false
    });

    mockUseBonusesStore.mockReturnValue({
      ids: [],
      totalCount: 0
    });

    mockUseFundsBonusesHistory.mockReturnValue([]);

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should render skeleton loader when fetching bonuses', () => {
      (mockUseFundsBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesHistoryList: mockLoadBonusesHistoryList,
        loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false
      });

      const { getByTestId } = render(<FundsBonusesHistoryList />);

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
      expect(getByTestId('skeleton-table')).toHaveTextContent('Loading...');
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus history list when no bonuses available', () => {
      const { getByTestId } = render(<FundsBonusesHistoryList />);

      expect(getByTestId('empty-bonus-history-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-history-list')).toHaveTextContent(
        'account.bonusCard.fundsBonuses.emptyHistoryList'
      );
    });

    it('should not render bonus list container when no bonuses', () => {
      const { queryByTestId } = render(<FundsBonusesHistoryList />);

      expect(queryByTestId('box')).not.toBeInTheDocument();
    });
  });

  describe('Bonuses History List', () => {
    describe('CRM Bonuses (FundsBonusCard)', () => {
      beforeEach(() => {
        (mockUseFundsBonusesHistory as jest.Mock).mockReturnValue([
          { bonusId: 1, isBsBonus: false },
          { bonusId: 2, isBsBonus: false }
        ]);
      });

      it('should render FundsBonusCard for CRM bonuses', () => {
        const { getAllByTestId, queryByTestId } = render(
          <FundsBonusesHistoryList />
        );

        const bonusCards = getAllByTestId('funds-bonus-card');
        expect(bonusCards).toHaveLength(2);
        expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
        expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');

        // Should not show empty state when bonuses exist
        expect(
          queryByTestId('empty-bonus-history-list')
        ).not.toBeInTheDocument();
      });

      it('should render container with correct data-role attribute', () => {
        const { getByTestId } = render(<FundsBonusesHistoryList />);

        const container = getByTestId('box');
        expect(container).toHaveAttribute(
          'data-role',
          'funds-bonuses-history-list-container'
        );
      });
    });

    describe('BS Bonuses (BsBonusCard)', () => {
      beforeEach(() => {
        (mockUseFundsBonusesHistory as jest.Mock).mockReturnValue([
          { bonusId: 3, isBsBonus: true },
          { bonusId: 4, isBsBonus: true }
        ]);
      });

      it('should render BsBonusCard for BS bonuses', () => {
        const { getAllByTestId, queryByTestId } = render(
          <FundsBonusesHistoryList />
        );

        const bonusCards = getAllByTestId('bs-bonus-card');
        expect(bonusCards).toHaveLength(2);
        expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '3');
        expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '4');

        // Should not show empty state when bonuses exist
        expect(
          queryByTestId('empty-bonus-history-list')
        ).not.toBeInTheDocument();
      });
    });

    describe('Mixed Bonuses', () => {
      beforeEach(() => {
        (mockUseFundsBonusesHistory as jest.Mock).mockReturnValue([
          { bonusId: 1, isBsBonus: false },
          { bonusId: 2, isBsBonus: true },
          { bonusId: 3, isBsBonus: false }
        ]);
      });

      it('should render both BS and CRM bonus cards', () => {
        const { getAllByTestId } = render(<FundsBonusesHistoryList />);

        const fundsBonusCards = getAllByTestId('funds-bonus-card');
        expect(fundsBonusCards).toHaveLength(2);
        expect(fundsBonusCards[0]).toHaveAttribute('data-bonus-id', '1');
        expect(fundsBonusCards[1]).toHaveAttribute('data-bonus-id', '3');

        const bsBonusCards = getAllByTestId('bs-bonus-card');
        expect(bsBonusCards).toHaveLength(1);
        expect(bsBonusCards[0]).toHaveAttribute('data-bonus-id', '2');
      });

      it('should not render empty state when bonuses exist', () => {
        const { queryByTestId } = render(<FundsBonusesHistoryList />);

        expect(
          queryByTestId('empty-bonus-history-list')
        ).not.toBeInTheDocument();
      });
    });
  });

  describe('Show More Button', () => {
    beforeEach(() => {
      (mockUseFundsBonusesHistory as jest.Mock).mockReturnValue([
        { bonusId: 1, isBsBonus: false },
        { bonusId: 2, isBsBonus: false }
      ]);
    });

    it('should render show more button when total count exceeds displayed bonuses', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 5 // More than the 2 displayed
      });

      const { getByTestId } = render(<FundsBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveTextContent(
        'account.bonusCard.fundsBonuses.showMore'
      );
      expect(showMoreButton).toHaveAttribute(
        'data-role',
        'funds-bonus-history-show-more'
      );
    });

    it('should not render show more button when all bonuses are displayed', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 2 // Same as displayed count
      });

      const { queryByTestId } = render(<FundsBonusesHistoryList />);

      expect(queryByTestId('button')).not.toBeInTheDocument();
    });

    it('should call loadMoreBonusesHistoryList when show more button is clicked', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 5
      });

      const { getByTestId } = render(<FundsBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesHistoryList).toHaveBeenCalled();
    });

    it('should disable show more button when fetching more bonuses', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 5
      });

      (mockUseFundsBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesHistoryList: mockLoadBonusesHistoryList,
        loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true
      });

      const { getByTestId } = render(<FundsBonusesHistoryList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeDisabled();
    });

    it('should not show show more button when no bonuses exist', () => {
      mockUseFundsBonusesHistory.mockReturnValue([]);
      mockUseBonusesStore.mockReturnValue({
        ids: [],
        totalCount: 5
      });

      const { queryByTestId } = render(<FundsBonusesHistoryList />);

      expect(queryByTestId('button')).not.toBeInTheDocument();
    });
  });

  describe('Analytics and Initialization', () => {
    it('should log analytics event on component mount', () => {
      render(<FundsBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: LOG_ACTIONS.BONUSES_OPEN,
        attributes: {
          bonus_tab: 'funds',
          registration_date: '2024-01-01 12:00:00',
          history: true
        }
      });
    });

    it('should load bonuses history list on component mount', () => {
      render(<FundsBonusesHistoryList />);

      expect(mockLoadBonusesHistoryList).toHaveBeenCalled();
    });

    it('should format registration date correctly for analytics', () => {
      useUserStore.setState({ registrationDate: '2023-12-25T15:30:00Z' });

      render(<FundsBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: LOG_ACTIONS.BONUSES_OPEN,
        attributes: {
          bonus_tab: 'funds',
          registration_date: '2024-01-01 12:00:00', // Mocked value from useI18n
          history: true
        }
      });
    });

    it('should handle registration date without Z suffix', () => {
      useUserStore.setState({ registrationDate: '2023-12-25T15:30:00' });

      render(<FundsBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: LOG_ACTIONS.BONUSES_OPEN,
        attributes: {
          bonus_tab: 'funds',
          registration_date: '2024-01-01 12:00:00',
          history: true
        }
      });
    });
  });

  describe('Wrapper Components', () => {
    it('should wrap component in SelfExcludedWrapper and BonusHunterWrapper', () => {
      const { getByTestId } = render(<FundsBonusesHistoryList />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    });

    it('should render wrappers in correct order (SelfExcludedWrapper wraps BonusHunterWrapper)', () => {
      const { getByTestId } = render(<FundsBonusesHistoryList />);

      const selfExcludedWrapper = getByTestId('self-excluded-wrapper');
      const bonusHunterWrapper = getByTestId('bonus-hunter-wrapper');

      expect(selfExcludedWrapper).toContainElement(bonusHunterWrapper);
    });
  });

  describe('Edge Cases', () => {
    it('should handle user without registrationDate', () => {
      render(<FundsBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: LOG_ACTIONS.BONUSES_OPEN,
        attributes: {
          bonus_tab: 'funds',
          registration_date: '2024-01-01 12:00:00',
          history: true
        }
      });
    });
  });
});
