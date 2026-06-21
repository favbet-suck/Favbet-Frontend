import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import { useGetInHouseJackpotSettings, useOtherSettings } from '@namespace/cms';
import { useLoadInHouseJackpotWinnersInfo } from '@namespace/games/src/hooks/useLoadInHouseJackpotWinnersInfo';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useJackpotsBonusesFetchCallback } from '../../hooks/useJackpotsBonusesFetchCallback';
import { useBonusesStore } from '../../store';
import JackpotsWinsBonusesList from './JackpotsWinsBonusesList';

// Mock external dependencies
jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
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
jest.mock('@namespace/games/src/hooks/useLoadInHouseJackpotWinnersInfo');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn()
}));
jest.mock('../../hooks/useJackpotsBonusesFetchCallback');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../store');

// Mock UI components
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
  SkeletTable: ({
    classNames
  }: {
    classNames?: { classNameItem?: string; classNameWrapper?: string };
  }) => (
    <div data-testid="skeleton-table" className={classNames?.classNameWrapper}>
      <div className={classNames?.classNameItem}>Loading...</div>
    </div>
  )
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="bonus-hunter-wrapper">{children}</div>
  ),
  SelfExcludedWrapper: ({ children }: { children: ReactNode }) => (
    <div data-testid="self-excluded-wrapper">{children}</div>
  )
}));

jest.mock('../../common/EmptyBonusList', () => ({
  EmptyBonusList: ({ title }: { title: string }) => (
    <div data-testid="empty-bonus-list">{title}</div>
  )
}));

jest.mock('../../common/JackpotWinBonusCard', () => ({
  JackpotWinBonusCard: ({
    bonusId,
    onAccept
  }: {
    bonusId: string;
    onAccept: () => void;
  }) => (
    <div data-testid="jackpot-win-bonus-card" data-bonus-id={bonusId}>
      <button onClick={onAccept}>Accept</button>
    </div>
  )
}));

// Mocked functions
const mockUseI18n = jest.mocked(useI18n);
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseGetInHouseJackpotSettings = jest.mocked(
  useGetInHouseJackpotSettings
);
const mockUseOtherSettings = jest.mocked(useOtherSettings);
const mockUseLoadInHouseJackpotWinnersInfo = jest.mocked(
  useLoadInHouseJackpotWinnersInfo
);
const mockUseJackpotsBonusesFetchCallback = jest.mocked(
  useJackpotsBonusesFetchCallback
);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseBonusesStore = jest.mocked(useBonusesStore);

// Mock data
const mockUser = {
  id: 123,
  username: 'testuser',
  registrationDate: '2023-01-01T10:00:00Z'
};

const mockI18n = {
  t: jest.fn((key: string) => key),
  f: {
    getDateTime: jest.fn(() => ({
      toFormat: jest.fn(() => '2023-01-01 10:00:00')
    }))
  }
};

const mockLogAmplitude = jest.fn();
const mockLoadJackpotsWins = jest.fn();
const mockFetchCounters = jest.fn();

const mockJackpotBonuses = [
  { id: 'bonus1', internalGameId: 'game1' },
  { id: 'bonus2', internalGameId: 'game2' }
];

describe('bonuses/src/components/JackpotsWinsBonusesList', () => {
  beforeEach(() => {
    (mockUseI18n as unknown as jest.Mock).mockReturnValue(mockI18n);
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);
    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: true
    });
    mockUseOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });
    mockUseLoadInHouseJackpotWinnersInfo.mockReturnValue(undefined);
    mockUseJackpotsBonusesFetchCallback.mockReturnValue({
      isFetching: false,
      loadJackpotsWins: mockLoadJackpotsWins
    });
    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);
    mockUseBonusesStore.mockReturnValue([]);

    useUserStore.setState(mockUser);
  });

  describe('Loading State', () => {
    it('should render skeleton table when fetching data', () => {
      mockUseJackpotsBonusesFetchCallback.mockReturnValue({
        isFetching: true,
        loadJackpotsWins: mockLoadJackpotsWins
      });

      const { getByTestId } = render(<JackpotsWinsBonusesList />);

      expect(getByTestId('skeleton-table')).toBeInTheDocument();
    });
  });

  describe('Empty State', () => {
    it('should render empty bonus list when no jackpot bonuses', () => {
      mockUseBonusesStore.mockReturnValue([]);

      const { getByTestId } = render(<JackpotsWinsBonusesList />);

      expect(getByTestId('empty-bonus-list')).toBeInTheDocument();
      expect(mockI18n.t).toHaveBeenCalledWith(
        'account.bonusCard.jackpotWins.emptyList'
      );
    });
  });

  describe('Jackpot Bonuses List', () => {
    it('should render jackpot bonus cards when bonuses exist', () => {
      mockUseBonusesStore.mockReturnValue(mockJackpotBonuses);

      const { getAllByTestId } = render(<JackpotsWinsBonusesList />);

      const bonusCards = getAllByTestId('jackpot-win-bonus-card');
      expect(bonusCards).toHaveLength(2);
      expect(bonusCards[0]).toHaveAttribute('data-bonus-id', 'bonus1');
      expect(bonusCards[1]).toHaveAttribute('data-bonus-id', 'bonus2');
    });

    it('should not render empty list when bonuses exist', () => {
      mockUseBonusesStore.mockReturnValue(mockJackpotBonuses);

      const { queryByTestId } = render(<JackpotsWinsBonusesList />);

      expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
    });
  });

  describe('Component Initialization', () => {
    it('should log amplitude event on mount', () => {
      render(<JackpotsWinsBonusesList />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.open',
        attributes: {
          bonus_tab: 'jackpots',
          registration_date: '2023-01-01 10:00:00'
        }
      });
    });

    it('should load jackpots wins on mount', () => {
      render(<JackpotsWinsBonusesList />);

      expect(mockLoadJackpotsWins).toHaveBeenCalled();
    });
  });

  describe('Wrapper Components', () => {
    it('should render with all wrapper components', () => {
      const { getByTestId } = render(<JackpotsWinsBonusesList />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    });
  });
});
