import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getSessionStorageValue } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';
import { BFF_BONUS_SECTIONS } from '../../constants';
import { useBffBonusesHistoryFetchCallbacks } from '../../hooks/useBffBonusesHistoryFetchCallbacks';
import { useBonusesStore } from '../../store';
import AllTypesBonusesHistoryList from './AllTypesBonusesHistoryList';

// Mock uikit components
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
  SkeletTable: () => <div data-testid="skeleton-table">Loading...</div>
}));

// Mock external dependencies
jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers');
jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: {
    API_WITH_TIME: 'yyyy-MM-dd HH:mm:ss'
  },
  useI18n: () => ({
    t: (key: string) => key,
    f: {
      getDateTime: () => ({
        toFormat: () => '2024-01-01 12:00:00'
      })
    }
  })
}));

// Mock wrapper components
jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="bonus-hunter-wrapper">{children}</div>
  ),
  SelfExcludedWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="self-excluded-wrapper">{children}</div>
  )
}));

// Mock child components
jest.mock('../../common/BonusCardByType', () => ({
  BonusCardByType: ({ bonusId }: { bonusId: string }) => (
    <div data-testid="bonus-card" data-bonus-id={bonusId}>
      Bonus Card {bonusId}
    </div>
  )
}));

jest.mock('../../common/BonusesFilter', () => ({
  BonusesFilter: ({
    onFilterSet
  }: {
    onFilterSet: (filters: {
      bonusTypes: string[];
      bonusStatuses: string[];
    }) => void;
  }) => (
    <div data-testid="bonuses-filter">
      <button
        data-testid="apply-filter"
        onClick={() =>
          onFilterSet({ bonusTypes: ['type1'], bonusStatuses: ['status1'] })
        }
      >
        Apply Filter
      </button>
    </div>
  )
}));

jest.mock('../../common/EmptyBonusList', () => ({
  EmptyBonusList: ({
    title,
    isEmptyByFilter,
    onRefreshClick
  }: {
    title: string;
    isEmptyByFilter?: boolean;
    onRefreshClick?: () => void;
  }) => (
    <div data-testid="empty-bonus-list" data-empty-by-filter={isEmptyByFilter}>
      {title}
      {onRefreshClick && (
        <button data-testid="refresh-button" onClick={onRefreshClick}>
          Refresh
        </button>
      )}
    </div>
  )
}));

// Mock hooks
jest.mock('../../hooks/useBffBonusesHistoryFetchCallbacks');
jest.mock('../../store');

const mockUseLogAmplitude = useLogAmplitude as jest.MockedFunction<
  typeof useLogAmplitude
>;
const mockUseBffBonusesHistoryFetchCallbacks =
  useBffBonusesHistoryFetchCallbacks as jest.MockedFunction<
    typeof useBffBonusesHistoryFetchCallbacks
  >;
const mockUseBonusesStore = useBonusesStore as jest.MockedFunction<
  typeof useBonusesStore
>;
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);
const mockUseOtherSettings = jest.mocked(useOtherSettings);

describe('AllTypesBonusesHistoryList', () => {
  const mockUser = {
    registrationDate: '2024-01-01T12:00:00Z'
  };

  const mockLogAmplitude = jest.fn();
  const mockLoadBonusesHistoryList = jest.fn();
  const mockLoadMoreBonusesHistoryList = jest.fn();

  beforeEach(() => {
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);
    (mockUseGeneralRoutes as jest.Mock).mockReturnValue({
      promosBonusesActive: '/promos/bonuses/active'
    });

    mockUseOtherSettings.mockReturnValue({
      isFiltersOnBonusesEnabled: true
    });

    (mockUseBffBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isShowRefreshPage: false
    });

    mockUseBonusesStore.mockReturnValue({
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [],
          isNextPageExist: false
        }
      }
    });

    useUserStore.setState(mockUser);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders wrapper components correctly', () => {
    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
    expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    expect(getByTestId('bonuses-filter')).toBeInTheDocument();
  });

  it('shows skeleton table when fetching bonuses', () => {
    (mockUseBffBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: true,
      isFetchingMoreBonuses: false,
      isShowRefreshPage: false
    });

    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    expect(getByTestId('skeleton-table')).toBeInTheDocument();
  });

  it('shows empty list message when no bonuses and all filters selected', () => {
    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(getByTestId('empty-bonus-list')).toHaveTextContent(
      'web.personaloffice.bonuses.title.emptylisthistory'
    );
  });

  it('shows filtered empty message when no bonuses and specific filters applied', () => {
    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    // Apply filter
    fireEvent.click(getByTestId('apply-filter'));

    expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(getByTestId('empty-bonus-list')).toHaveTextContent(
      'web.personaloffice.bonuses.filter.empty'
    );
    expect(getByTestId('empty-bonus-list')).toHaveAttribute(
      'data-empty-by-filter',
      'true'
    );
  });

  it('renders bonuses list when bonuses are available', () => {
    mockUseBonusesStore.mockReturnValue({
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: ['bonus1', 'bonus2', 'bonus3'],
          isNextPageExist: false
        }
      }
    });

    const { getAllByTestId } = render(<AllTypesBonusesHistoryList />);

    const bonusCards = getAllByTestId('bonus-card');
    expect(bonusCards).toHaveLength(3);
    expect(bonusCards[0]).toHaveAttribute('data-bonus-id', 'bonus1');
    expect(bonusCards[1]).toHaveAttribute('data-bonus-id', 'bonus2');
    expect(bonusCards[2]).toHaveAttribute('data-bonus-id', 'bonus3');
  });

  it('shows "Show More" button when next page exists', () => {
    mockUseBonusesStore.mockReturnValue({
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: ['bonus1', 'bonus2'],
          isNextPageExist: true
        }
      }
    });

    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    expect(getByTestId('show-more-button')).toBeInTheDocument();
    expect(getByTestId('show-more-button')).toHaveTextContent(
      'web.personaloffice.bonuses.button.showmore'
    );
  });

  it('calls loadMoreBonusesHistoryList when "Show More" button is clicked', () => {
    mockUseBonusesStore.mockReturnValue({
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: ['bonus1'],
          isNextPageExist: true
        }
      }
    });

    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    fireEvent.click(getByTestId('show-more-button'));

    expect(mockLoadMoreBonusesHistoryList).toHaveBeenCalledTimes(1);
  });

  it('logs amplitude event on component mount', () => {
    render(<AllTypesBonusesHistoryList />);

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: 'fe.profile.bonuses.open',
      attributes: {
        bonus_tab: 'bonuses',
        entry_point: 'profile',
        registration_date: '2024-01-01 12:00:00',
        history: true
      }
    });
  });

  it('logs amplitude event with "promotions_bonuses_active" entry_point', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValueOnce(
      '/promos/bonuses/active/'
    );
    render(<AllTypesBonusesHistoryList />);

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: 'fe.profile.bonuses.open',
      attributes: {
        bonus_tab: 'bonuses',
        entry_point: 'promotions_bonuses_active',
        registration_date: '2024-01-01 12:00:00',
        history: true
      }
    });
  });

  it('shows refresh button in empty state when isShowRefreshPage is true', () => {
    (mockUseBffBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isShowRefreshPage: true
    });

    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(getByTestId('refresh-button')).toBeInTheDocument();
    expect(getByTestId('empty-bonus-list')).toHaveTextContent(
      'web.personaloffice.bonuses.title.unsuccessresponce'
    );
  });

  it('calls loadBonusesHistoryList when refresh button is clicked', () => {
    (mockUseBffBonusesHistoryFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isShowRefreshPage: true
    });

    const { getByTestId } = render(<AllTypesBonusesHistoryList />);

    fireEvent.click(getByTestId('refresh-button'));

    expect(mockLoadBonusesHistoryList).toHaveBeenCalledTimes(1); // Once on mount via useEffect, once on click
  });

  it('does not show refresh button when isShowRefreshPage is false', () => {
    const { getByTestId, queryByTestId } = render(
      <AllTypesBonusesHistoryList />
    );

    expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(queryByTestId('refresh-button')).not.toBeInTheDocument();
  });
});
