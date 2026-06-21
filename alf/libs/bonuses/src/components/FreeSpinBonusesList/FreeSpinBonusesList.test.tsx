import type { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { freeSpinStates } from '../../constants';
import { useFreeSpinBonusesFetchCallbacks } from '../../hooks/useFreeSpinBonusesFetchCallbacks';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBonusesStore } from '../../store';
import { NormalizedCrmFreeSpinBonusType } from '../../types';
import FreeSpinBonusesList from './FreeSpinBonusesList';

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
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn(),
  useTimeout: jest.fn()
}));
jest.mock('../../hooks/useFreeSpinBonusesFetchCallbacks');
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

jest.mock('../../common/EmptyBonusList', () => ({
  EmptyBonusList: ({ title }: { title: string }) => (
    <div data-testid="empty-bonus-list">{title}</div>
  )
}));

jest.mock('../../common/FreeSpinBonusCard', () => ({
  FreeSpinBonusCard: ({
    bonusId,
    onAccept,
    onWagerAccept
  }: {
    bonusId: number;
    onAccept: (bonus: NormalizedCrmFreeSpinBonusType, platform: string) => void;
    onWagerAccept: () => void;
  }) => (
    <div data-testid="freespin-bonus-card" data-bonus-id={bonusId}>
      <button
        data-testid="accept-button"
        onClick={() =>
          onAccept({ bonusId } as NormalizedCrmFreeSpinBonusType, 'desktop')
        }
      >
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
const mockUseFreeSpinBonusesFetchCallbacks = jest.mocked(
  useFreeSpinBonusesFetchCallbacks
);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockBonusData = {
  1: {
    freespinId: 1,
    gameId: 'game-1',
    state: freeSpinStates.FREESPIN_PROPOSED
  },
  2: {
    freespinId: 2,
    gameId: 'game-2-not-mobile',
    state: freeSpinStates.FREESPIN_PROPOSED
  }
};

describe('bonuses/src/components/FreeSpinBonusesList', () => {
  const mockLoadBonusesList = jest.fn();
  const mockLoadMoreBonusesList = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseGeneralRoutes.mockReturnValue({
      casinoBonusHistory: '/bonus/casino/history'
    });

    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });

    mockUseOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });

    (mockUseFreeSpinBonusesFetchCallbacks as jest.Mock).mockReturnValue({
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
    it('should render skeleton loader when fetching bonuses', () => {
      (mockUseFreeSpinBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: true,
        isFetchingMoreBonuses: false
      });

      const { getByTestId } = render(<FreeSpinBonusesList />);

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
      expect(getByTestId('skeleton-table')).toHaveTextContent('Loading...');
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus list when no bonuses available', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(getByTestId('empty-bonus-list')).toHaveTextContent(
        'account.bonusCard.freespins.emptyList'
      );
    });

    it('should render history button even when list is empty', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      expect(getByTestId('history-button')).toBeInTheDocument();
    });
  });

  describe('With Bonuses', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        data: mockBonusData,
        ids: [1, 2],
        totalCount: 2
      });
    });

    it('should render bonus cards when bonuses are available', () => {
      const { getAllByTestId } = render(<FreeSpinBonusesList />);

      const bonusCards = getAllByTestId('freespin-bonus-card');
      expect(bonusCards).toHaveLength(2);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', '1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', '2');
    });

    it('should not render empty bonus list when bonuses exist', () => {
      const { queryByTestId } = render(<FreeSpinBonusesList />);

      expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
    });

    it('should call fetchCounters and loadBonusesList when bonus is accepted', () => {
      const { getAllByTestId } = render(<FreeSpinBonusesList />);

      const acceptButtons = getAllByTestId('accept-button');
      fireEvent.click(acceptButtons[0]);

      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });

    it('should call fetchCounters and loadBonusesList when wager bonus is accepted', () => {
      const { getAllByTestId } = render(<FreeSpinBonusesList />);

      const wagerAcceptButtons = getAllByTestId('wager-accept-button');
      fireEvent.click(wagerAcceptButtons[0]);

      expect(mockFetchCounters).toHaveBeenCalled();
      expect(mockLoadBonusesList).toHaveBeenCalled();
    });
  });

  describe('Show More Functionality', () => {
    beforeEach(() => {
      mockUseBonusesStore.mockReturnValue({
        data: mockBonusData,
        ids: [1, 2],
        totalCount: 5
      });
    });

    it('should render show more button when there are more bonuses to load', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      const showMoreButton = getByTestId('show-more-button');
      expect(showMoreButton).toBeInTheDocument();
      expect(showMoreButton).toHaveTextContent(
        'account.bonusCard.freespins.showMore'
      );
    });

    it('should call loadMoreBonusesList when show more button is clicked', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      const showMoreButton = getByTestId('show-more-button');
      fireEvent.click(showMoreButton);

      expect(mockLoadMoreBonusesList).toHaveBeenCalled();
    });

    it('should disable show more button when loading more bonuses', () => {
      (mockUseFreeSpinBonusesFetchCallbacks as jest.Mock).mockReturnValue({
        loadBonusesList: mockLoadBonusesList,
        loadMoreBonusesList: mockLoadMoreBonusesList,
        isFetchingBonuses: false,
        isFetchingMoreBonuses: true
      });

      const { getByTestId } = render(<FreeSpinBonusesList />);

      const showMoreButton = getByTestId('show-more-button');
      expect(showMoreButton).toBeDisabled();
    });

    it('should not render show more button when all bonuses are loaded', () => {
      mockUseBonusesStore.mockReturnValue({
        data: mockBonusData,
        ids: [1, 2],
        totalCount: 2
      });

      const { queryByTestId } = render(<FreeSpinBonusesList />);

      expect(queryByTestId('show-more-button')).not.toBeInTheDocument();
    });
  });

  describe('Component Structure', () => {
    it('should render wrapped component with correct structure', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
      expect(getByTestId('box')).toBeInTheDocument();
    });

    it('should render history button with correct link', () => {
      const { getByTestId } = render(<FreeSpinBonusesList />);

      const historyButton = getByTestId('history-button');
      expect(historyButton).toBeInTheDocument();
      expect(historyButton.querySelector('a')).toHaveAttribute(
        'href',
        '/bonus/casino/history'
      );
      expect(historyButton).toHaveTextContent(
        'account.freespins.historyButtonLabel'
      );
    });
  });

  describe('Initialization', () => {
    it('should load bonuses list on component mount', () => {
      render(<FreeSpinBonusesList />);

      expect(mockLoadBonusesList).toHaveBeenCalled();
    });

    it('should call log amplitude on component mount', () => {
      render(<FreeSpinBonusesList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: expect.any(String),
        attributes: {
          bonus_tab: 'freespins',
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });
  });
});
