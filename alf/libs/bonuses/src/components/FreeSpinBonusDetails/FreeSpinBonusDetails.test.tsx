import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { ACCOUNTING_BONUS_TYPES } from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useFreeSpinBonusActions } from '../../hooks/useFreeSpinBonusActions';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { normalizedFreeSpinBonus } from '../../mocks';
import { useFreeSpinBonus } from '../../store';
import { NormalizedCrmFreeSpinBonusType } from '../../types';
import FreeSpinBonusDetails from './FreeSpinBonusDetails';

jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers');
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
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  useGamesStore: jest.fn()
}));
jest.mock('@namespace/router');
jest.mock('../../hooks/useCrmBonusDetailsFetchCallback');
jest.mock('../../hooks/useFreeSpinBonusActions');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../store');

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

// Mock CrmBonusDetails component
jest.mock('../../common/CrmBonusDetails', () => ({
  CrmBonusDetails: ({
    bonus,
    onAccept,
    isActivation,
    isRequestProcessing,
    isFetchingDetails
  }: {
    bonus: NormalizedCrmFreeSpinBonusType;
    onAccept: () => void;
    isActivation: boolean;
    isRequestProcessing: boolean;
    isFetchingDetails: boolean;
  }) => (
    <div data-testid="crm-bonus-details">
      <div data-testid="bonus-id">{bonus?.freespinId}</div>
      <div data-testid="bonus-status">{{ 0: 'available' }[bonus.state]}</div>
      <div data-testid="is-activation">{isActivation.toString()}</div>
      <div data-testid="is-processing">{isRequestProcessing.toString()}</div>
      <div data-testid="is-fetching">{isFetchingDetails.toString()}</div>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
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
const mockUseTimeout = jest.mocked(useTimeout);
const mockUseRouteParams = jest.mocked(useRouteParams);
const mockUseCrmBonusDetailsFetchCallback = jest.mocked(
  useCrmBonusDetailsFetchCallback
);
const mockUseFreeSpinBonusActions = jest.mocked(useFreeSpinBonusActions);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseFreeSpinBonus = jest.mocked(useFreeSpinBonus);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockBonusDetails = {
  freespinId: 123,
  state: 0,
  isActivation: false,
  bonusModelId: 345,
  stateDesc: 'Available',
  outputMaxTotal: '100',
  outputBetTotal: '50'
};

describe('FreeSpinBonusDetails', () => {
  const mockLoadBonusDetails = jest.fn();
  const mockAcceptFreeSpin = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseGeneralRoutes.mockReturnValue({
      casinoBonusDetails: '/casino-bonus-details',
      casinoBonusList: '/casino-bonus-list'
    });

    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });
    mockUseOtherSettings.mockReturnValue({ isPreWagerBonusesEnabled: false });
    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    mockUseTimeout.mockImplementation(() => {});

    (useI18n as jest.Mock).mockReturnValue({
      f: {
        getDateTime: jest.fn(() => ({
          toFormat: jest.fn(() => '2024-01-01 12:00:00')
        }))
      }
    });

    mockUseRouteParams.mockReturnValue({ bonusId: 'fs123' });

    mockUseCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    });

    (mockUseFreeSpinBonus as jest.Mock).mockReturnValue(mockBonusDetails);

    (mockUseFreeSpinBonusActions as jest.Mock).mockReturnValue({
      acceptFreeSpin: mockAcceptFreeSpin,
      isRequestProcessing: false
    });

    useUserStore.setState(mockUser);
  });

  describe('Wrapper Components', () => {
    it('should render wrapper components correctly', () => {
      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
    });
  });

  describe('CrmBonusDetails Rendering', () => {
    it('should render CrmBonusDetails with correct props', () => {
      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
      expect(getByTestId('bonus-id')).toHaveTextContent('123');
      expect(getByTestId('bonus-status')).toHaveTextContent('available');
      expect(getByTestId('is-activation')).toHaveTextContent('false');
      expect(getByTestId('is-processing')).toHaveTextContent('false');
      expect(getByTestId('is-fetching')).toHaveTextContent('false');
    });

    it('should pass accept function to CrmBonusDetails', () => {
      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('accept-button')).toBeInTheDocument();
    });
  });

  describe('Loading States', () => {
    it('should show fetching state when loading bonus details', () => {
      mockUseCrmBonusDetailsFetchCallback.mockReturnValue({
        isFetchingDetails: true,
        loadBonusDetails: mockLoadBonusDetails
      });

      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('is-fetching')).toHaveTextContent('true');
    });

    it('should show processing state when request is being processed', () => {
      (mockUseFreeSpinBonusActions as jest.Mock).mockReturnValue({
        acceptFreeSpin: mockAcceptFreeSpin,
        isRequestProcessing: true
      });

      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('is-processing')).toHaveTextContent('true');
    });
  });

  describe('Activation State', () => {
    it('should show activation state when bonus is being activated', () => {
      (mockUseFreeSpinBonus as jest.Mock).mockReturnValue({
        ...mockBonusDetails,
        isActivation: true
      });

      const { getByTestId } = render(<FreeSpinBonusDetails />);

      expect(getByTestId('is-activation')).toHaveTextContent('true');
    });

    it('should call useTimeout when in activation state', () => {
      (mockUseFreeSpinBonus as jest.Mock).mockReturnValue({
        ...mockBonusDetails,
        isActivation: true
      });

      render(<FreeSpinBonusDetails />);

      expect(mockUseTimeout).toHaveBeenCalled();
    });
  });

  describe('Bonus Loading', () => {
    it('should load bonus details when bonusId is provided', () => {
      render(<FreeSpinBonusDetails />);

      expect(mockLoadBonusDetails).toHaveBeenCalled();
    });

    it('should not load bonus details when bonusId is not provided', () => {
      mockUseRouteParams.mockReturnValue({ bonusId: undefined });

      render(<FreeSpinBonusDetails />);

      // Should not be called when bonusId is undefined
      expect(mockLoadBonusDetails).not.toHaveBeenCalled();
    });
  });

  describe('Counters', () => {
    it('should request counters and reload details on accept', () => {
      let onAfterAccept:
        | ((bonus: NormalizedCrmFreeSpinBonusType, platform: string) => void)
        | undefined;
      mockUseFreeSpinBonusActions.mockImplementation(
        ({ onAccept, onWagerAccept }) => {
          onAfterAccept = onAccept || onWagerAccept;
          return {
            acceptFreeSpin: mockAcceptFreeSpin,
            isRequestProcessing: false,
            openDetails: jest.fn()
          };
        }
      );

      render(<FreeSpinBonusDetails />);

      expect(mockUseGetBonusesCounters).toHaveBeenCalledWith([
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN
      ]);

      onAfterAccept?.(normalizedFreeSpinBonus, 'desktop');

      expect(mockLoadBonusDetails).toHaveBeenCalledTimes(2);
      expect(mockFetchCounters).toHaveBeenCalled();
    });
  });

  describe('Analytics', () => {
    it('should log amplitude event when bonus details are available', () => {
      render(<FreeSpinBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalled();
    });
  });
});
