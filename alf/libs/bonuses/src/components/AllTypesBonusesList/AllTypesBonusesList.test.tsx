import type { ComponentType, ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { BFF_BONUS_SECTIONS } from '../../constants';
import { useBffBonusesFetchCallbacks } from '../../hooks/useBffBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBonusesStore } from '../../store';
import AllTypesBonusesList from './AllTypesBonusesList';

const { FETCH_USER_DATA } = jest.mocked(userActions);

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole,
    className
  }: {
    children: ReactNode;
    'data-role'?: string;
    className?: string;
  }) => (
    <div data-testid="box" data-role={dataRole} className={className}>
      {children}
    </div>
  ),
  Button: ({
    children,
    onClick,
    processing,
    'data-role': dataRole,
    component: Component,
    to
  }: {
    children: ReactNode;
    onClick?: () => void;
    processing?: boolean;
    'data-role'?: string;
    component?: ComponentType<Record<string, unknown>>;
    to?: string;
  }) => {
    if (Component) {
      return (
        <Component data-testid="button" data-role={dataRole} to={to}>
          {children}
        </Component>
      );
    }
    return (
      <button
        data-testid="button"
        data-role={dataRole}
        onClick={onClick}
        disabled={processing}
      >
        {children}
      </button>
    );
  },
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
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn(),
  useTimeout: jest.fn()
}));
jest.mock('../../hooks/useBffBonusesFetchCallbacks');
jest.mock('../../hooks/useGetBonusesCounters');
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

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="personal-office-wrapper">{children}</div>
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
  })),
  useLocation: jest.fn(() => ({
    pathname: '/personal-office/bonuses/list'
  })),
  LocalizedLink: ({ children, to }: { children: ReactNode; to: string }) => (
    <a data-testid="localized-link" href={to}>
      {children}
    </a>
  )
}));

jest.mock('../../common/BonusCardByType', () => ({
  BonusCardByType: ({
    bonusId,
    onAccept,
    onWagerAccept
  }: {
    bonusId: number;
    onAccept: () => void;
    onWagerAccept: () => void;
  }) => (
    <div data-testid="bonus-card-by-type" data-bonus-id={bonusId}>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
      <button data-testid="wager-accept-button" onClick={onWagerAccept}>
        Wager Accept
      </button>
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
        data-testid="filter-button"
        onClick={() =>
          onFilterSet({ bonusTypes: ['funds'], bonusStatuses: ['active'] })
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

jest.mock('../../wrappers/BonusesListWrapper', () => ({
  BonusesListWrapper: () => <div data-testid="bonuses-list-wrapper" />
}));

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);
const mockUseGetInHouseJackpotSettings = jest.mocked(
  useGetInHouseJackpotSettings
);
const mockUseOtherSettings = jest.mocked(useOtherSettings);
const mockUseBffBonusesFetchCallbacks = jest.mocked(
  useBffBonusesFetchCallbacks
);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

describe('bonuses/src/components/AllTypesBonusesList', () => {
  const mockLoadBonusesList = jest.fn();
  const mockLoadMoreBonusesList = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseGeneralRoutes.mockReturnValue({
      allTypesBonusesList: '/personal-office/bonuses/list',
      allTypesBonusesHistory: '/bonus/all/history',
      promosBonusesActive: '/promos/bonuses/active'
    });

    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });

    mockUseOtherSettings.mockReturnValue({
      isMoreBonusesButtonEnabled: false
    });

    (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isShowRefreshPage: false
    });

    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    mockUseBonusesStore.mockReturnValue({
      data: {},
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [],
          isNextPageExist: false
        }
      }
    });

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should render skeleton loader when fetching bonuses', () => {
      (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false,
        isShowRefreshPage: false
      });

      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
      expect(getByTestId('skeleton-table')).toHaveTextContent('Loading...');
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus list when no bonuses available', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    });

    it('should render filtered empty state when filters are applied', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      // Apply filter
      const filterButton = getByTestId('filter-button');
      fireEvent.click(filterButton);

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-list')).toHaveAttribute(
        'data-empty-by-filter',
        'true'
      );
    });

    it('should render custom empty state when provided', () => {
      const CustomEmptyState = () => (
        <div data-testid="custom-empty-state">Custom Empty</div>
      );

      const { getByTestId } = render(
        <AllTypesBonusesList
          className="test-class"
          CustomEmptyState={CustomEmptyState}
        />
      );

      expect(getByTestId('custom-empty-state')).toBeInTheDocument();
    });

    it('should render history button even when list is empty', () => {
      mockUseBonusesStore.mockReturnValue({
        data: {
          1: { id: 1, state: '' }
        },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1],
            isNextPageExist: false
          }
        }
      });
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('localized-link')).toBeInTheDocument();
      expect(getByTestId('localized-link')).toHaveAttribute(
        'href',
        '/bonus/all/history'
      );
    });
  });

  describe('With Bonuses', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        data: {
          1: { id: 1, state: 'active' },
          2: { id: 2, state: 'active' }
        },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1, 2],
            isNextPageExist: false
          }
        }
      });
    });

    it('should render bonus cards when bonuses are available', () => {
      const { getAllByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const bonusCards = getAllByTestId('bonus-card-by-type');
      expect(bonusCards).toHaveLength(2);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
    });

    it('should not render empty bonus list when bonuses exist', () => {
      const { queryByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
    });

    it('should call callbacks when bonus is accepted', () => {
      FETCH_USER_DATA.mockImplementation();

      const { getAllByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const acceptButton = getAllByTestId('accept-button')[0];
      fireEvent.click(acceptButton);

      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
      expect(FETCH_USER_DATA).toHaveBeenCalled();
    });
  });

  describe('Show More Functionality', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        data: {
          1: { id: 1, state: 'active' },
          2: { id: 2, state: 'active' }
        },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1, 2],
            isNextPageExist: true
          }
        }
      });
    });

    it('should render show more button when there are more bonuses to load', () => {
      const { getByRole } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const showMoreButton = getByRole('button', {
        name: 'web.personaloffice.bonuses.button.showmore'
      });
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveAttribute('data-role', 'show-more-button');
    });

    it('should call loadMoreBonusesList when show more button is clicked', () => {
      const { getByRole } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const showMoreButton = getByRole('button', {
        name: 'web.personaloffice.bonuses.button.showmore'
      });
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesList).toHaveBeenCalled();
    });

    it('should disable show more button when loading more bonuses', () => {
      (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true,
        isShowRefreshPage: false
      });

      const { getByRole } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const showMoreButton = getByRole('button', {
        name: 'web.personaloffice.bonuses.button.showmore'
      });
      expect(showMoreButton).toBeDisabled();
    });

    it('should not render show more button when no more bonuses to load', () => {
      mockUseBonusesStore.mockReturnValue({
        data: { 1: { id: 1, state: 'active' } },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1],
            isNextPageExist: false
          }
        }
      });

      const { queryByRole } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(
        queryByRole('button', {
          name: 'web.personaloffice.bonuses.button.showmore'
        })
      ).not.toBeInTheDocument();
    });
  });

  describe('Filter Functionality', () => {
    it('should render bonuses filter component', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('bonuses-filter')).toBeInTheDocument();
    });

    it('should reload bonuses when filter is applied', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const filterButton = getByTestId('filter-button');
      fireEvent.click(filterButton);

      // Should call loadBonusesList when filters change
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });

  describe('Container Structure', () => {
    it('should render correct wrapper structure', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonuses-list-wrapper')).toBeInTheDocument();
    });

    it('should render buttons container with correct data-role', () => {
      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      const buttonsContainer = getByTestId('box');
      expect(buttonsContainer).toHaveAttribute(
        'data-role',
        'bonuses-list-buttons-container'
      );
    });
  });

  describe('Initialization', () => {
    it('should log amplitude event on component mount', () => {
      render(
        <AllTypesBonusesList
          className="test-class"
          amplitudeEntryPoint="profile"
        />
      );

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.open',
        attributes: {
          bonus_tab: 'bonuses',
          entry_point: 'profile',
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });
  });

  describe('Refresh Functionality', () => {
    it('should show refresh button in empty state when isShowRefreshPage is true', () => {
      (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: false,
        isShowRefreshPage: true
      });

      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(getByTestId('refresh-button')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-list')).toHaveTextContent(
        'web.personaloffice.bonuses.title.unsuccessresponce'
      );
    });

    it('should call loadBonusesList and fetchCounters when refresh button is clicked', () => {
      (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: false,
        isShowRefreshPage: true
      });

      const { getByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      fireEvent.click(getByTestId('refresh-button'));

      expect(mockLoadBonusesList).toHaveBeenCalled();
      expect(mockFetchCounters).toHaveBeenCalled();
    });

    it('should not show refresh button when isShowRefreshPage is false', () => {
      const { getByTestId, queryByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(queryByTestId('refresh-button')).not.toBeInTheDocument();
    });

    it('should not show history button when isShowRefreshPage is true', () => {
      (mockUseBffBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: false,
        isShowRefreshPage: true
      });

      // Mock having some bonuses so we can check the buttons container
      mockUseBonusesStore.mockReturnValue({
        data: { 1: { id: 1, state: 'active' } },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1],
            isNextPageExist: false
          }
        }
      });

      const { queryByTestId } = render(
        <AllTypesBonusesList className="test-class" />
      );

      expect(queryByTestId('localized-link')).not.toBeInTheDocument();
    });
  });
});
