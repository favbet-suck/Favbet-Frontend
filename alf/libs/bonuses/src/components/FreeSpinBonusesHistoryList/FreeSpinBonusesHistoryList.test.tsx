import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { useFreeSpinBonusesHistoryFetchCallbacks } from '../../hooks/useFreeSpinBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';
import FreeSpinBonusesHistoryList from './FreeSpinBonusesHistoryList';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => (
    <div data-testid="box">{children}</div>
  ),
  Button: ({
    children,
    onClick,
    processing
  }: {
    children: ReactNode;
    onClick?: () => void;
    processing?: boolean;
  }) => (
    <button
      data-testid="show-more-button"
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
jest.mock('../../hooks/useFreeSpinBonusesHistoryFetchCallbacks');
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

jest.mock('../../common/FreeSpinBonusCard', () => ({
  FreeSpinBonusCard: ({ bonusId }: { bonusId: number }) => (
    <div data-testid="free-spin-bonus-card" data-bonus-id={bonusId}>
      Free Spin Bonus {bonusId}
    </div>
  )
}));

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseFreeSpinBonusesHistoryFetchCallbacks = jest.mocked(
  useFreeSpinBonusesHistoryFetchCallbacks
);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

describe('bonuses/src/components/FreeSpinBonusesHistoryList', () => {
  const mockLoadBonusesHistoryList = jest.fn();
  const mockLoadMoreBonusesHistoryList = jest.fn();
  const mockLogAmplitude = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    (mockUseFreeSpinBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false
    });

    mockUseBonusesStore.mockReturnValue({
      ids: [],
      totalCount: 0
    });

    useUserStore.setState(mockUser);
  });

  describe('Component Wrappers', () => {
    it('should render with correct wrapper components', () => {
      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    });
  });

  describe('Loading State', () => {
    it('should render skeleton loader when fetching bonuses', () => {
      (
        mockUseFreeSpinBonusesHistoryFetchCallbacks as jest.Mock
      ).mockReturnValue({
        loadBonusesHistoryList: mockLoadBonusesHistoryList,
        loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false
      });

      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
      expect(getByTestId('skeleton-table')).toHaveTextContent('Loading...');
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus history list when no bonuses available', () => {
      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(getByTestId('empty-bonus-history-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-history-list')).toHaveTextContent(
        'account.bonusCard.freespins.emptyHistoryList'
      );
    });

    it('should not render bonus cards container when list is empty', () => {
      const { queryByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(queryByTestId('box')).not.toBeInTheDocument();
    });
  });

  describe('With Bonuses', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2, 3],
        totalCount: 3
      });
    });

    it('should render bonus cards when bonuses are available', () => {
      const { getAllByTestId } = render(<FreeSpinBonusesHistoryList />);

      const bonusCards = getAllByTestId('free-spin-bonus-card');
      expect(bonusCards).toHaveLength(3);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
      expect(bonusCards[2]).toHaveAttribute('data-bonus-id', '3');
    });

    it('should not render empty bonus history list when bonuses exist', () => {
      const { queryByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(queryByTestId('empty-bonus-history-list')).not.toBeInTheDocument();
    });
  });

  describe('Load More Functionality', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 5
      });
    });

    it('should render show more button when there are more bonuses to load', () => {
      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      const showMoreButton = getByTestId('show-more-button');
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveTextContent(
        'account.bonusCard.freespins.showMore'
      );
    });

    it('should call loadMoreBonusesHistoryList when show more button is clicked', () => {
      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      const showMoreButton = getByTestId('show-more-button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesHistoryList).toHaveBeenCalled();
    });

    it('should disable show more button when loading more bonuses', () => {
      (
        mockUseFreeSpinBonusesHistoryFetchCallbacks as jest.Mock
      ).mockReturnValue({
        loadBonusesHistoryList: mockLoadBonusesHistoryList,
        loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true
      });

      const { getByTestId } = render(<FreeSpinBonusesHistoryList />);

      const showMoreButton = getByTestId('show-more-button');
      expect(showMoreButton).toBeDisabled();
    });

    it('should not render show more button when all bonuses are loaded', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 2
      });

      const { queryByTestId } = render(<FreeSpinBonusesHistoryList />);

      expect(queryByTestId('show-more-button')).not.toBeInTheDocument();
    });
  });

  describe('Analytics', () => {
    it('should log amplitude event on component mount', () => {
      render(<FreeSpinBonusesHistoryList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.open',
        attributes: {
          bonus_tab: 'freespins',
          registration_date: '2024-01-01 12:00:00',
          history: true
        }
      });
    });
  });

  describe('Initialization', () => {
    it('should load bonuses history list on component mount', () => {
      render(<FreeSpinBonusesHistoryList />);

      expect(mockLoadBonusesHistoryList).toHaveBeenCalled();
    });
  });
});
