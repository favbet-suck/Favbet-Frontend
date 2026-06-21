import type { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useRiskFreeBonusActions } from '../../hooks/useRiskFreeBonusActions';
import { useRiskFreeBonus } from '../../store';
import {
  CrmRiskFreeBonusType,
  NormalizedCrmRiskFreeBonusType
} from '../../types';
import RiskFreeBonusDetails from './RiskFreeBonusDetails';

// Mock external dependencies
jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers');
jest.mock('@namespace/router');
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
jest.mock('../../hooks/useCrmBonusDetailsFetchCallback');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../hooks/useRiskFreeBonusActions');
jest.mock('../../store');

// Mock common components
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
    status,
    onAccept,
    isActivation,
    isRequestProcessing,
    isFetchingDetails
  }: {
    status: string;
    onAccept: () => void;
    isActivation: boolean;
    isRequestProcessing: boolean;
    isFetchingDetails: boolean;
  }) => (
    <div data-testid="crm-bonus-details">
      <div data-testid="bonus-status">{status}</div>
      <div data-testid="is-activation">{isActivation.toString()}</div>
      <div data-testid="is-request-processing">
        {isRequestProcessing.toString()}
      </div>
      <div data-testid="is-fetching-details">
        {isFetchingDetails.toString()}
      </div>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept
      </button>
    </div>
  )
}));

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
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseRiskFreeBonusActions = jest.mocked(useRiskFreeBonusActions);
const mockUseRiskFreeBonus = jest.mocked(useRiskFreeBonus);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockBonusDetails = {
  typeCheckingBonusType: 'crm_risk_free' as const,
  bonusId: 456,
  bonusModelId: 123,
  bonusName: 'Test Risk Free Bonus',
  state: 1,
  stateDesc: 'Active bonus',
  currency: 'USD',
  expireTime: { sec: 1640995200, usec: 0 },
  acceptMode: 1,
  isActivation: false,
  isActive: true,
  isShowButton: true,
  isCountdownTimerEnabled: false,
  countdownTimerTitle: '',
  buttonType: 'accept',
  bonusDetailsList: [],
  imageColorAccent: '#ff0000'
} as CrmRiskFreeBonusType;

const mockRoutes = {
  riskFreeBonusDetails: '/bonus/risk-free',
  riskFreeBonusList: '/bonus/risk-free/list'
};

describe('RiskFreeBonusDetails', () => {
  const mockLoadBonusDetails = jest.fn();
  const mockFetchCounters = jest.fn();
  const mockHandleClick = jest.fn();
  const mockLogAmplitude = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);

    mockUseGeneralRoutes.mockReturnValue(mockRoutes);
    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });
    mockUseOtherSettings.mockReturnValue({ isPreWagerBonusesEnabled: false });

    mockUseRouteParams.mockReturnValue({ bonusId: '456' });

    mockUseCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    });

    mockUseRiskFreeBonus.mockReturnValue(
      mockBonusDetails as NormalizedCrmRiskFreeBonusType
    );

    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    mockUseRiskFreeBonusActions.mockReturnValue({
      handleClick: mockHandleClick,
      openDetails: jest.fn(),
      isRequestProcessing: false
    });

    mockUseTimeout.mockImplementation(() => {});

    useUserStore.setState(mockUser);
  });

  describe('Component Rendering', () => {
    it('should render without crashing', () => {
      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
    });

    it('should render with correct wrapper components', () => {
      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('self-excluded-wrapper')).toBeInTheDocument();
      expect(getByTestId('bonus-hunter-wrapper')).toBeInTheDocument();
      expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
    });

    it('should pass correct props to CrmBonusDetails', () => {
      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('bonus-status')).toHaveTextContent('available');
      expect(getByTestId('is-activation')).toHaveTextContent('false');
      expect(getByTestId('is-request-processing')).toHaveTextContent('false');
      expect(getByTestId('is-fetching-details')).toHaveTextContent('false');
    });
  });

  describe('Loading States', () => {
    it('should show loading state when fetching details', () => {
      mockUseCrmBonusDetailsFetchCallback.mockReturnValue({
        isFetchingDetails: true,
        loadBonusDetails: mockLoadBonusDetails
      });

      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('is-fetching-details')).toHaveTextContent('true');
    });

    it('should show processing state when request is being processed', () => {
      mockUseRiskFreeBonusActions.mockReturnValue({
        handleClick: mockHandleClick,
        openDetails: jest.fn(),
        isRequestProcessing: true
      });

      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('is-request-processing')).toHaveTextContent('true');
    });
  });

  describe('Activation State', () => {
    it('should show activation state correctly', () => {
      mockUseRiskFreeBonus.mockReturnValue({
        ...mockBonusDetails,
        isActivation: true
      } as NormalizedCrmRiskFreeBonusType);

      const { getByTestId } = render(<RiskFreeBonusDetails />);

      expect(getByTestId('is-activation')).toHaveTextContent('true');
    });
  });

  describe('Effects and Initialization', () => {
    it('should load bonus details on mount when bonusId is present', () => {
      render(<RiskFreeBonusDetails />);

      expect(mockLoadBonusDetails).toHaveBeenCalled();
    });
  });

  describe('Hook Dependencies', () => {
    it('should call useCrmBonusDetailsFetchCallback with correct parameters', () => {
      render(<RiskFreeBonusDetails />);

      expect(mockUseCrmBonusDetailsFetchCallback).toHaveBeenCalledWith(
        '456',
        'riskfree',
        '/bonus/risk-free/list'
      );
    });

    it('should call useGetBonusesCounters with correct accounting bonus type', () => {
      render(<RiskFreeBonusDetails />);

      expect(mockUseGetBonusesCounters).toHaveBeenCalledWith([
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN
      ]);
    });

    it('should call useRiskFreeBonusActions with bonus details and callback', () => {
      render(<RiskFreeBonusDetails />);

      expect(mockUseRiskFreeBonusActions).toHaveBeenCalledWith(
        mockBonusDetails,
        expect.any(Function)
      );
    });
  });

  describe('Counters', () => {
    it('should request counters and reload details on accept', () => {
      let onAfterAccept: (() => void) | undefined;
      mockUseOtherSettings.mockReturnValueOnce({
        isPreWagerBonusesEnabled: true
      });
      mockUseGetInHouseJackpotSettings.mockReturnValueOnce({
        isJackpotBonusTabEnabled: true
      });
      mockUseRiskFreeBonusActions.mockImplementation(
        (_bonusDetails, onAccept) => {
          onAfterAccept = onAccept;
          return {
            handleClick: mockHandleClick,
            openDetails: jest.fn(),
            isRequestProcessing: false
          };
        }
      );

      render(<RiskFreeBonusDetails />);

      expect(mockUseGetBonusesCounters).toHaveBeenCalledWith([
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN,
        BONUS_SYSTEM_BONUS_TYPE,
        OTHER_BONUS_TYPES.JACKPOT_WINS
      ]);

      onAfterAccept?.();

      expect(mockLoadBonusDetails).toHaveBeenCalledTimes(2);
      expect(mockFetchCounters).toHaveBeenCalled();
    });
  });
});
