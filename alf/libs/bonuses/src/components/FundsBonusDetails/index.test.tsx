import { render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { getSessionStorageValue, useTimeout } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useCrmBonusDetailsFetchCallback } from '../../hooks/useCrmBonusDetailsFetchCallback';
import { useFundsBonusActions } from '../../hooks/useFundsBonusActions';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useFundsBonus } from '../../store';
import { NormalizedCrmFundsBonusType } from '../../types';
import FundsCrmBonusDetails from './FundsBonusDetails';

// Mock external dependencies
jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),

  getLocalStorageValue: jest.fn((_key, defaultValue) => defaultValue),
  LOCAL_STORAGE_KEYS: {
    ...jest.requireActual('@namespace/helpers').LOCAL_STORAGE_KEYS,
    COEF_TYPE: 'COEF_TYPE'
  },
  COEF_TYPE_DECIMAL: 'decimal',
  getSessionStorageValue: jest.fn().mockReturnValue(''),
  SESSION_STORAGE_KEYS: {
    ...jest.requireActual('@namespace/helpers').SESSION_STORAGE_KEYS,
    PREV_PATHNAME: 'PREV_PATHNAME'
  },
  useTimeout: jest.fn()
}));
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
  })),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('../../hooks/useCrmBonusDetailsFetchCallback');
jest.mock('../../hooks/useFundsBonusActions');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../store');

jest.mock('@namespace/games', () => ({
  getFeedGames: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  SelfExcludedWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  )
}));

// Mock CrmBonusDetails component
jest.mock('../../common/CrmBonusDetails', () => ({
  CrmBonusDetails: ({
    bonus,
    status,
    onAccept,
    isRequestProcessing,
    isFetchingDetails
  }: {
    bonus: NormalizedCrmFundsBonusType;
    status: string;
    onAccept: () => void;
    isRequestProcessing: boolean;
    isFetchingDetails: boolean;
  }) => (
    <div data-testid="crm-bonus-details">
      <div data-testid="bonus-id">{bonus.bonusId}</div>
      <div data-testid="bonus-status">{status}</div>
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

// Mocked functions
const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);
const mockUseGetInHouseJackpotSettings = jest.mocked(
  useGetInHouseJackpotSettings
);
const mockUseOtherSettings = jest.mocked(useOtherSettings);
const mockUseTimeout = jest.mocked(useTimeout);
const mockUseI18n = jest.mocked(useI18n);
const mockUseRouteParams = jest.mocked(useRouteParams);
const mockGetSessionStorageValue = jest.mocked(getSessionStorageValue);
const mockUseCrmBonusDetailsFetchCallback = jest.mocked(
  useCrmBonusDetailsFetchCallback
);
const mockUseFundsBonusActions = jest.mocked(useFundsBonusActions);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseFundsBonus = jest.mocked(useFundsBonus);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockBonusDetails = {
  bonusId: 'bonus123',
  bonusModelId: 456,
  state: 1,
  stateDesc: 'active',
  isActivation: false,
  isCashback: false,
  outputBetTotal: 100,
  outputMaxTotal: 500
} as unknown as NormalizedCrmFundsBonusType;

const mockRoutes = {
  fundsBonusList: '/bonuses/funds',
  fundsBonusDetails: '/bonuses/funds/details',
  promosBonusesActive: '/promotions/bonuses/active',
  allTypesBonusesList: '/profile/bonuses/all',
  allTypesBonusesHistory: '/profile/bonuses/history'
};

const mockI18n = {
  f: {
    getDateTime: jest.fn().mockReturnValue({
      toFormat: jest.fn().mockReturnValue('2024-01-01 12:00:00')
    })
  }
};

describe('bonuses/src/components/FundsCrmBonusDetails', () => {
  const mockLoadBonusDetails = jest.fn();
  const mockAcceptBonus = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);
    mockUseGeneralRoutes.mockReturnValue(mockRoutes);
    (mockUseI18n as unknown as jest.Mock).mockReturnValue(mockI18n);
    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });
    mockUseOtherSettings.mockReturnValue({ isPreWagerBonusesEnabled: false });
    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);
    mockUseRouteParams.mockReturnValue({ bonusId: 'bonus123' });
    mockGetSessionStorageValue.mockReturnValue(
      '/promotions/bonuses/available/'
    );

    mockUseCrmBonusDetailsFetchCallback.mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    });

    mockUseFundsBonus.mockReturnValue(mockBonusDetails);

    (mockUseFundsBonusActions as unknown as jest.Mock).mockReturnValue({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: false
    });

    mockUseTimeout.mockImplementation(() => {});

    useUserStore.setState(mockUser);
  });

  describe('Basic Rendering', () => {
    it('should render without crashing', () => {
      const { getByTestId } = render(<FundsCrmBonusDetails />);

      expect(getByTestId('crm-bonus-details')).toBeInTheDocument();
    });

    it('should pass correct props to CrmBonusDetails', () => {
      const { getByTestId } = render(<FundsCrmBonusDetails />);

      expect(getByTestId('bonus-id')).toHaveTextContent('bonus123');
      expect(getByTestId('bonus-status')).toHaveTextContent('inProgress');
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

      const { getByTestId } = render(<FundsCrmBonusDetails />);

      expect(getByTestId('is-fetching-details')).toHaveTextContent('true');
    });

    it('should show processing state when request is being processed', () => {
      (mockUseFundsBonusActions as unknown as jest.Mock).mockReturnValue({
        acceptBonus: mockAcceptBonus,
        isRequestProcessing: true
      });

      const { getByTestId } = render(<FundsCrmBonusDetails />);

      expect(getByTestId('is-request-processing')).toHaveTextContent('true');
    });
  });

  describe('Hook Integration', () => {
    it('should call useRouteParams with correct route pattern', () => {
      render(<FundsCrmBonusDetails />);

      expect(mockUseRouteParams).toHaveBeenCalledWith(
        '/bonuses/funds/details/:bonusId'
      );
    });

    it('should call useCrmBonusDetailsFetchCallback with correct parameters', () => {
      render(<FundsCrmBonusDetails />);

      expect(mockUseCrmBonusDetailsFetchCallback).toHaveBeenCalledWith(
        'bonus123',
        'bonus',
        '/bonuses/funds'
      );
    });

    it('should call useFundsBonusActions with bonus details and callbacks', () => {
      render(<FundsCrmBonusDetails />);

      expect(mockUseFundsBonusActions).toHaveBeenCalledWith(
        mockBonusDetails,
        expect.any(Function),
        expect.any(Function)
      );
    });

    it('should load bonus details on mount when bonusId is provided', () => {
      render(<FundsCrmBonusDetails />);

      expect(mockLoadBonusDetails).toHaveBeenCalled();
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
      mockUseFundsBonusActions.mockImplementation(
        (_bonusDetails, onAccept, onWagerAccept) => {
          onAfterAccept = onAccept || onWagerAccept;
          return {
            acceptBonus: mockAcceptBonus,
            isRequestProcessing: false,
            openDetails: jest.fn()
          };
        }
      );

      render(<FundsCrmBonusDetails />);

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

  describe('Analytics Integration', () => {
    it('should log amplitude event when bonus details are loaded', () => {
      mockUseFundsBonus.mockReturnValue(mockBonusDetails);

      render(<FundsCrmBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: expect.objectContaining({
          bonus_option: 'funds',
          bonus_template_id: 456,
          bonus_source: 'crm',
          bonus_state: 'active',
          registration_date: '2024-01-01 12:00:00',
          entry_point: 'promotions_bonuses_available'
        })
      });
    });

    it('should set entry_point to "profile" when coming from profile pages', () => {
      mockGetSessionStorageValue.mockReturnValue('/profile/bonuses/all/');
      mockUseFundsBonus.mockReturnValue(mockBonusDetails);

      render(<FundsCrmBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: expect.objectContaining({
          entry_point: 'profile'
        })
      });
    });

    it('should set entry_point to "promotions_bonuses_active" when coming from active bonuses', () => {
      mockGetSessionStorageValue.mockReturnValue('/promotions/bonuses/active/');
      mockUseFundsBonus.mockReturnValue(mockBonusDetails);

      render(<FundsCrmBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: expect.objectContaining({
          entry_point: 'promotions_bonuses_active'
        })
      });
    });

    it('should include wager-related attributes for non-cashback bonuses', () => {
      const nonCashbackBonus = {
        ...mockBonusDetails,
        isCashback: false,
        outputBetTotal: 100,
        outputMaxTotal: 500
      } as unknown as NormalizedCrmFundsBonusType;

      mockUseFundsBonus.mockReturnValue(nonCashbackBonus);

      render(<FundsCrmBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: expect.objectContaining({
          amount_for_wager: 500,
          wagered_percent: 20
        })
      });
    });

    it('should not include wager-related attributes for cashback bonuses', () => {
      const cashbackBonus = {
        ...mockBonusDetails,
        isCashback: true
      } as unknown as NormalizedCrmFundsBonusType;

      mockUseFundsBonus.mockReturnValue(cashbackBonus);

      render(<FundsCrmBonusDetails />);

      const amplitudeCall = mockLogAmplitude.mock.calls[0][0];
      expect(amplitudeCall.attributes).not.toHaveProperty('amount_for_wager');
      expect(amplitudeCall.attributes).not.toHaveProperty('wagered_percent');
    });
  });
});
