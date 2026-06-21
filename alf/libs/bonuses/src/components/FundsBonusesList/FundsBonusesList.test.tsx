import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { useFundsBonusesFetchCallbacks } from '../../hooks/useFundsBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import {
  useBonusesStore,
  useFundsBonuses,
  useIsBsWagerBonusActive
} from '../../store';
import { FundsBonusesList } from './FundsBonusesList';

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
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers');
jest.mock('../../hooks/useFundsBonusesFetchCallbacks');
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

jest.mock('../../common/EmptyBonusList', () => ({
  EmptyBonusList: ({ title }: { title: string }) => (
    <div data-testid="empty-bonus-list">{title}</div>
  )
}));

jest.mock('../../common/BsBonusCard', () => ({
  BsBonusCard: ({
    bonusId,
    onAccept,
    onWagerAccept,
    isThereActiveBonus
  }: {
    bonusId: number;
    onAccept: () => void;
    onWagerAccept: () => void;
    isThereActiveBonus: boolean;
  }) => (
    <div data-testid="bs-bonus-card" data-bonus-id={bonusId}>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
      <button data-testid="wager-accept-button" onClick={onWagerAccept}>
        Wager Accept
      </button>
      <div data-testid="active-bonus-indicator">
        {isThereActiveBonus.toString()}
      </div>
    </div>
  )
}));

jest.mock('../../common/FundsBonusCard', () => ({
  FundsBonusCard: ({
    bonusId,
    onAccept,
    onWagerAccept
  }: {
    bonusId: number;
    onAccept: () => void;
    onWagerAccept: () => void;
  }) => (
    <div data-testid="funds-bonus-card" data-bonus-id={bonusId}>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
      <button data-testid="wager-accept-button" onClick={onWagerAccept}>
        Wager Accept
      </button>
    </div>
  )
}));

jest.mock('../../common/HistoryButton', () => ({
  HistoryButton: ({ title, link }: { title: string; link: string }) => (
    <div data-testid="history-button">
      <a href={link}>{title}</a>
    </div>
  )
}));

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);
const mockUseGetInHouseJackpotSettings = jest.mocked(
  useGetInHouseJackpotSettings
);
const mockUseOtherSettings = jest.mocked(useOtherSettings);
const mockUseFundsBonusesFetchCallbacks = jest.mocked(
  useFundsBonusesFetchCallbacks
);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseBonusesStore = jest.mocked(useBonusesStore);
const mockUseFundsBonuses = jest.mocked(useFundsBonuses);
const mockUseIsBsWagerBonusActive = jest.mocked(useIsBsWagerBonusActive);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

describe('bonuses/src/components/FundsBonusesList', () => {
  const mockLoadBonusesList = jest.fn();
  const mockLoadMoreBonusesList = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseGeneralRoutes.mockReturnValue({
      fundsBonusHistory: '/bonus/funds/history'
    });

    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });

    mockUseOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });

    mockUseFundsBonusesFetchCallbacks.mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isInitialLoaded: true
    });

    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    mockUseBonusesStore.mockReturnValue({
      ids: [],
      totalCount: 0
    });

    mockUseFundsBonuses.mockReturnValue([]);
    mockUseIsBsWagerBonusActive.mockReturnValue(false);

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should render skeleton loader when fetching bonuses', () => {
      mockUseFundsBonusesFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false,
        isInitialLoaded: false
      });

      const { getByTestId } = render(<FundsBonusesList />);

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
      expect(getByTestId('skeleton-table')).toHaveTextContent('Loading...');
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus list when no bonuses available', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
    });

    it('should render history button even when list is empty', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      expect(getByTestId('history-button')).toBeInTheDocument();
    });
  });

  describe('With Bonuses', () => {
    describe('CRM Bonuses (FundsBonusCard)', () => {
      beforeEach(() => {
        (mockUseFundsBonuses as jest.Mock).mockReturnValue([
          { bonusId: 1, isBsBonus: false },
          { bonusId: 2, isBsBonus: false }
        ]);
      });

      it('should render FundsBonusCard for CRM bonuses', () => {
        const { getAllByTestId } = render(<FundsBonusesList />);

        const bonusCards = getAllByTestId('funds-bonus-card');
        expect(bonusCards).toHaveLength(2);
        expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
        expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
      });

      it('should not render active bonus indicator for CRM bonuses', () => {
        const { queryByTestId } = render(<FundsBonusesList />);

        expect(queryByTestId('active-bonus-indicator')).not.toBeInTheDocument();
      });
    });

    describe('BS Bonuses (BsBonusCard)', () => {
      beforeEach(() => {
        (mockUseFundsBonuses as jest.Mock).mockReturnValue([
          { bonusId: 3, isBsBonus: true },
          { bonusId: 4, isBsBonus: true }
        ]);
      });

      it('should render BsBonusCard for BS bonuses', () => {
        const { getAllByTestId } = render(<FundsBonusesList />);

        const bonusCards = getAllByTestId('bs-bonus-card');
        expect(bonusCards).toHaveLength(2);
        expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '3');
        expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '4');
      });

      it('should pass isThereActiveBonus prop to BS bonus cards', () => {
        mockUseIsBsWagerBonusActive.mockReturnValue(true);

        const { getAllByTestId } = render(<FundsBonusesList />);

        const activeBonusIndicators = getAllByTestId('active-bonus-indicator');
        activeBonusIndicators.forEach((indicator) => {
          expect(indicator).toHaveTextContent('true');
        });
      });

      it('should pass isThereActiveBonus=false when no active BS wager', () => {
        mockUseIsBsWagerBonusActive.mockReturnValue(false);

        const { getAllByTestId } = render(<FundsBonusesList />);

        const activeBonusIndicators = getAllByTestId('active-bonus-indicator');
        activeBonusIndicators.forEach((indicator) => {
          expect(indicator).toHaveTextContent('false');
        });
      });
    });

    describe('Mixed Bonuses', () => {
      beforeEach(() => {
        (mockUseFundsBonuses as jest.Mock).mockReturnValue([
          { bonusId: 1, isBsBonus: false },
          { bonusId: 2, isBsBonus: true },
          { bonusId: 3, isBsBonus: false }
        ]);
      });

      it('should render both BS and CRM bonus cards', () => {
        const { getAllByTestId } = render(<FundsBonusesList />);

        const fundsBonusCards = getAllByTestId('funds-bonus-card');
        expect(fundsBonusCards).toHaveLength(2);

        const bsBonusCards = getAllByTestId('bs-bonus-card');
        expect(bsBonusCards).toHaveLength(1);
      });

      it('should not render empty bonus list when bonuses exist', () => {
        const { queryByTestId } = render(<FundsBonusesList />);

        expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
      });
    });
  });

  describe('Show More Functionality', () => {
    beforeEach(() => {
      (mockUseFundsBonuses as jest.Mock).mockReturnValue([
        { bonusId: 1, isBsBonus: false },
        { bonusId: 2, isBsBonus: false }
      ]);

      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 5
      });
    });

    it('should render show more button when there are more bonuses to load', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeInTheDocument();
    });

    it('should call loadMoreBonusesList when show more button is clicked', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      const showMoreButton = getByTestId('button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesList).toHaveBeenCalled();
    });

    it('should disable show more button when loading more bonuses', () => {
      mockUseFundsBonusesFetchCallbacks.mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true,
        isInitialLoaded: true
      });

      const { getByTestId } = render(<FundsBonusesList />);

      const showMoreButton = getByTestId('button');
      expect(showMoreButton).toBeDisabled();
    });

    it('should not render show more button when all bonuses are loaded', () => {
      mockUseBonusesStore.mockReturnValue({
        ids: [1, 2],
        totalCount: 2
      });

      render(<FundsBonusesList />);

      const buttons = document.querySelectorAll('[data-testid="button"]');
      // Filter out accept/wager buttons, only check for show more button
      const showMoreButton = Array.from(buttons).find((btn) =>
        btn.getAttribute('data-role')?.includes('show-more')
      );
      expect(showMoreButton).toBeUndefined();
    });
  });

  describe('Container Structure', () => {
    it('should render correct container with data-role attribute', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      const container = getByTestId('box');
      expect(container).toHaveAttribute('data-role', 'funds-bonus-container');
    });

    it('should render main container', () => {
      const { getByTestId } = render(<FundsBonusesList />);

      expect(getByTestId('box')).toBeInTheDocument();
    });
  });

  describe('Initialization', () => {
    it('should load bonuses list on component mount', () => {
      render(<FundsBonusesList />);

      expect(mockLoadBonusesList).toHaveBeenCalled();
    });

    it('should fetch counters when CRM bonus is accepted', () => {
      (mockUseFundsBonuses as jest.Mock).mockReturnValue([
        { bonusId: 1, isBsBonus: false }
      ]);

      const { getByTestId } = render(<FundsBonusesList />);

      const acceptButton = getByTestId('accept-button');
      fireEvent.click(acceptButton);

      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });

    it('should fetch counters when BS bonus is accepted', () => {
      (mockUseFundsBonuses as jest.Mock).mockReturnValue([
        { bonusId: 2, isBsBonus: true }
      ]);

      const { getByTestId } = render(<FundsBonusesList />);

      const acceptButton = getByTestId('accept-button');
      fireEvent.click(acceptButton);

      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });
});
