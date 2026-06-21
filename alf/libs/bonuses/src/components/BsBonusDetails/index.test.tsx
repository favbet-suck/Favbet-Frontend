import { fireEvent, render } from '@testing-library/react';
import { useLogAmplitude } from '@namespace/analytics';
import {
  useGeneralRoutes,
  useGetInHouseJackpotSettings,
  useOtherSettings
} from '@namespace/cms';
import { getSessionStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  bonusSystemStates,
  OTHER_BONUS_TYPES
} from '../../constants';
import { useBsBonusActions } from '../../hooks/useBsBonusActions';
import { useBsBonusDetailsFetchCallback } from '../../hooks/useBsBonusDetailsFetchCallback';
import { useGetBonusesCounters } from '../../hooks/useGetBonusesCounters';
import { useBsBonus, useIsBsWagerBonusActive } from '../../store';
import { NormalizedBsBonusType } from '../../types';
import FundsBsBonusDetails from './BsBonusDetails';

jest.mock('@namespace/analytics');
jest.mock('@namespace/cms');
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
jest.mock('../../hooks/useBsBonusDetailsFetchCallback');
jest.mock('../../hooks/useBsBonusActions');
jest.mock('../../hooks/useGetBonusesCounters');
jest.mock('../../store');
jest.mock('@namespace/helpers');

jest.mock('@namespace/games', () => ({
  getFeedGames: jest.fn()
}));

// Mock common components
jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  BonusHunterWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  SelfExcludedWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  ConfirmModal: ({
    title,
    subtitle,
    confirm,
    close,
    onConfirm,
    onClose
  }: {
    title: string;
    subtitle: string;
    confirm: string;
    close: string;
    onConfirm: (e: React.MouseEvent) => void;
    onClose: (e: React.MouseEvent) => void;
  }) => (
    <div data-testid="confirm-modal">
      <div data-testid="modal-title">{title}</div>
      <div data-testid="modal-subtitle">{subtitle}</div>
      <button data-testid="confirm-button" onClick={onConfirm}>
        {confirm}
      </button>
      <button data-testid="close-button" onClick={onClose}>
        {close}
      </button>
    </div>
  )
}));

// Mock BsBonusDetailsCommon component
jest.mock('../../common/BsBonusDetailsCommon', () => ({
  BsBonusDetailsCommon: ({
    bonusDetails,
    isFetchingDetails,
    onAccept,
    isRequestProcessing
  }: {
    bonusDetails: NormalizedBsBonusType;
    isFetchingDetails: boolean;
    onAccept: (e: React.MouseEvent) => void;
    isRequestProcessing: boolean;
  }) => (
    <div data-testid="bs-bonus-details">
      <div data-testid="bonus-id">{bonusDetails?.bonusId}</div>
      <div data-testid="bonus-state">{bonusDetails?.state}</div>
      <div data-testid="is-fetching">{isFetchingDetails.toString()}</div>
      <div data-testid="is-processing">{isRequestProcessing.toString()}</div>
      <button data-testid="accept-button" onClick={onAccept}>
        Accept Bonus
      </button>
    </div>
  )
}));

const mockUseLogAmplitude = jest.mocked(useLogAmplitude);
const mockUseI18n = jest.mocked(useI18n);
const mockUseRouteParams = jest.mocked(useRouteParams);
const mockGetSessionStorageValue = jest.mocked(getSessionStorageValue);
const mockUseBsBonusDetailsFetchCallback = jest.mocked(
  useBsBonusDetailsFetchCallback
);
const mockUseBsBonusActions = jest.mocked(useBsBonusActions);
const mockUseGetBonusesCounters = jest.mocked(useGetBonusesCounters);
const mockUseBsBonus = jest.mocked(useBsBonus);
const mockUseIsBsWagerBonusActive = jest.mocked(useIsBsWagerBonusActive);
const mockUseGetInHouseJackpotSettings = jest.mocked(
  useGetInHouseJackpotSettings
);
const mockUseOtherSettings = jest.mocked(useOtherSettings);

// Mock data
const mockUser = {
  registrationDate: '2024-01-01T12:00:00Z'
};

const mockBonusDetails = {
  bonusId: 'test-bonus-123',
  bonusModelId: 456,
  state: bonusSystemStates.PROPOSED,
  wageredPercent: 50,
  amountForWager: 100
};

const mockI18n = {
  t: jest.fn((key: string) => key),
  f: {
    getDateTime: jest.fn(() => ({
      toFormat: jest.fn(() => '2024-01-01 12:00:00')
    }))
  }
};
const mockUseGeneralRoutes = jest.mocked(useGeneralRoutes);

describe('bonuses/src/components/FundsBsBonusDetails', () => {
  const mockFetchBonusDetails = jest.fn();
  const mockAcceptBonus = jest.fn();
  const mockLogAmplitude = jest.fn();
  const mockFetchCounters = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (mockUseGeneralRoutes as unknown as jest.Mock).mockReturnValue({
      bsBonusDetails: '/bonuses/bs/details',
      promosBonusesActive: '/promos/bonuses/active',
      allTypesBonusesList: '/personal-office/bonuses/list',
      allTypesBonusesHistory: '/personal-office/bonuses/history'
    });

    // Setup default mocks
    mockUseLogAmplitude.mockReturnValue(mockLogAmplitude);
    (mockUseI18n as unknown as jest.Mock).mockReturnValue(mockI18n);
    mockUseRouteParams.mockReturnValue({ bonusId: 'test-bonus-123' });
    mockGetSessionStorageValue.mockReturnValue(
      '/promotions/bonuses/available/'
    );
    mockUseGetInHouseJackpotSettings.mockReturnValue({
      isJackpotBonusTabEnabled: false
    });
    mockUseOtherSettings.mockReturnValue({ isPreWagerBonusesEnabled: false });
    mockUseGetBonusesCounters.mockReturnValue(mockFetchCounters);

    (
      mockUseBsBonusDetailsFetchCallback as unknown as jest.Mock
    ).mockReturnValue({
      fetchBonusDetails: mockFetchBonusDetails,
      isFetchingDetails: false
    });

    (mockUseBsBonusActions as unknown as jest.Mock).mockReturnValue({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: false
    });

    (mockUseBsBonus as unknown as jest.Mock).mockReturnValue(mockBonusDetails);
    mockUseIsBsWagerBonusActive.mockReturnValue(false);

    useUserStore.setState(mockUser);
  });

  describe('Basic Rendering', () => {
    it('should render without crashing', () => {
      const { getByTestId } = render(<FundsBsBonusDetails />);

      expect(getByTestId('bs-bonus-details')).toBeInTheDocument();
    });

    it('should pass correct props to BsBonusDetails', () => {
      const { getByTestId } = render(<FundsBsBonusDetails />);

      expect(getByTestId('bonus-id')).toHaveTextContent('test-bonus-123');
      expect(getByTestId('bonus-state')).toHaveTextContent(
        bonusSystemStates.PROPOSED.toString()
      );
      expect(getByTestId('is-fetching')).toHaveTextContent('false');
      expect(getByTestId('is-processing')).toHaveTextContent('false');
    });

    it('should not show confirmation modal by default', () => {
      const { queryByTestId } = render(<FundsBsBonusDetails />);

      expect(queryByTestId('confirm-modal')).not.toBeInTheDocument();
    });
  });

  describe('Loading States', () => {
    it('should show fetching state when bonus details are loading', () => {
      mockUseBsBonusDetailsFetchCallback.mockReturnValue({
        fetchBonusDetails: mockFetchBonusDetails,
        isFetchingDetails: true
      });

      const { getByTestId } = render(<FundsBsBonusDetails />);

      expect(getByTestId('is-fetching')).toHaveTextContent('true');
    });

    it('should show processing state when request is being processed', () => {
      (mockUseBsBonusActions as unknown as jest.Mock).mockReturnValue({
        acceptBonus: mockAcceptBonus,
        isRequestProcessing: true
      });

      const { getByTestId } = render(<FundsBsBonusDetails />);

      expect(getByTestId('is-processing')).toHaveTextContent('true');
    });
  });

  describe('Bonus Acceptance Flow', () => {
    it('should call acceptBonus directly when no wager bonus is active', () => {
      mockUseIsBsWagerBonusActive.mockReturnValue(false);

      const { getByTestId } = render(<FundsBsBonusDetails />);

      const acceptButton = getByTestId('accept-button');
      fireEvent.click(acceptButton);

      expect(mockAcceptBonus).toHaveBeenCalled();
    });

    it('should show confirmation modal when wager bonus is active and state is PROPOSED', () => {
      mockUseIsBsWagerBonusActive.mockReturnValue(true);
      (mockUseBsBonus as unknown as jest.Mock).mockReturnValue({
        ...mockBonusDetails,
        state: bonusSystemStates.PROPOSED
      });

      const { getByTestId } = render(<FundsBsBonusDetails />);

      const acceptButton = getByTestId('accept-button');
      fireEvent.click(acceptButton);

      expect(getByTestId('confirm-modal')).toBeInTheDocument();
      expect(mockAcceptBonus).not.toHaveBeenCalled();
    });

    it('should call acceptBonus when wager bonus is active but state is not PROPOSED', () => {
      mockUseIsBsWagerBonusActive.mockReturnValue(true);
      (mockUseBsBonus as unknown as jest.Mock).mockReturnValue({
        ...mockBonusDetails,
        state: bonusSystemStates.ACTIVE
      });

      const { getByTestId } = render(<FundsBsBonusDetails />);

      const acceptButton = getByTestId('accept-button');
      fireEvent.click(acceptButton);

      expect(mockAcceptBonus).toHaveBeenCalled();
    });

    it('should fetch counters and refresh details on accept', () => {
      let onAfterAccept: (() => void) | undefined;
      mockUseOtherSettings.mockReturnValueOnce({
        isPreWagerBonusesEnabled: true
      });
      mockUseGetInHouseJackpotSettings.mockReturnValueOnce({
        isJackpotBonusTabEnabled: true
      });
      mockUseBsBonusActions.mockImplementation(
        (_bonusDetails, onAccept, onWagerAccept) => {
          onAfterAccept = onAccept || onWagerAccept;
          return {
            acceptBonus: mockAcceptBonus,
            isRequestProcessing: false,
            openDetails: jest.fn()
          };
        }
      );

      render(<FundsBsBonusDetails />);

      expect(mockUseGetBonusesCounters).toHaveBeenCalledWith([
        ACCOUNTING_BONUS_TYPES.ALL,
        ACCOUNTING_BONUS_TYPES.RISK_FREE,
        ACCOUNTING_BONUS_TYPES.REAL_MONEY,
        ACCOUNTING_BONUS_TYPES.FREE_SPIN,
        BONUS_SYSTEM_BONUS_TYPE,
        OTHER_BONUS_TYPES.JACKPOT_WINS
      ]);

      onAfterAccept?.();

      expect(mockFetchBonusDetails).toHaveBeenCalledTimes(2);
      expect(mockFetchCounters).toHaveBeenCalled();
    });
  });

  describe('Confirmation Modal', () => {
    beforeEach(() => {
      mockUseIsBsWagerBonusActive.mockReturnValue(true);
      (mockUseBsBonus as unknown as jest.Mock).mockReturnValue({
        ...mockBonusDetails,
        state: bonusSystemStates.PROPOSED
      });
    });

    it('should display modal with correct translation keys', () => {
      const { getByTestId } = render(<FundsBsBonusDetails />);

      fireEvent.click(getByTestId('accept-button'));

      expect(mockI18n.t).toHaveBeenCalledWith(
        'web.personaloffice.bonuses.notification.changebonus'
      );
      expect(mockI18n.t).toHaveBeenCalledWith(
        'web.personaloffice.bonuses.notification.changebonus2'
      );
      expect(mockI18n.t).toHaveBeenCalledWith(
        'web.personaloffice.bonuses.button.changebonus.confirm'
      );
      expect(mockI18n.t).toHaveBeenCalledWith(
        'web.personaloffice.bonuses.button.changebonus.close'
      );
    });

    it('should accept bonus and close modal when confirm is clicked', () => {
      const { getByTestId } = render(<FundsBsBonusDetails />);

      fireEvent.click(getByTestId('accept-button'));
      fireEvent.click(getByTestId('confirm-button'));

      expect(mockAcceptBonus).toHaveBeenCalled();
    });

    it('should close modal when close button is clicked', () => {
      const { getByTestId, queryByTestId } = render(<FundsBsBonusDetails />);

      fireEvent.click(getByTestId('accept-button'));
      fireEvent.click(getByTestId('close-button'));

      expect(queryByTestId('confirm-modal')).not.toBeInTheDocument();
      expect(mockAcceptBonus).not.toHaveBeenCalled();
    });
  });

  describe('Effects and Initialization', () => {
    it('should call useRouteParams with correct route pattern', () => {
      render(<FundsBsBonusDetails />);

      expect(mockUseRouteParams).toHaveBeenCalledWith(
        '/bonuses/bs/details/:bonusId'
      );
    });

    it('should fetch bonus details on mount when bonusId is provided', () => {
      render(<FundsBsBonusDetails />);

      expect(mockFetchBonusDetails).toHaveBeenCalled();
    });

    it('should not fetch bonus details when bonusId is empty', () => {
      mockUseRouteParams.mockReturnValue({ bonusId: '' });
      render(<FundsBsBonusDetails />);

      expect(mockFetchBonusDetails).not.toHaveBeenCalled();
    });

    it('should log amplitude event when bonus details are loaded', () => {
      render(<FundsBsBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: 456,
          bonus_source: 'bonus_system',
          bonus_state: bonusSystemStates.PROPOSED,
          amount_for_wager: 100,
          entry_point: 'promotions_bonuses_available',
          wagered_percent: 50,
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });

    it('should log amplitude event with "promotions_bonuses_active" entry_point', () => {
      mockGetSessionStorageValue.mockReturnValue('/promos/bonuses/active/');
      render(<FundsBsBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: 456,
          bonus_source: 'bonus_system',
          bonus_state: bonusSystemStates.PROPOSED,
          amount_for_wager: 100,
          wagered_percent: 50,
          entry_point: 'promotions_bonuses_active',
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });

    it('should log amplitude event with "profile" entry_point', () => {
      mockGetSessionStorageValue.mockReturnValue(
        '/personal-office/bonuses/list/'
      );
      render(<FundsBsBonusDetails />);

      expect(mockLogAmplitude).toHaveBeenCalledWith({
        actionName: 'fe.profile.bonuses.bonus_details.open',
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: 456,
          bonus_source: 'bonus_system',
          bonus_state: bonusSystemStates.PROPOSED,
          amount_for_wager: 100,
          wagered_percent: 50,
          entry_point: 'profile',
          registration_date: '2024-01-01 12:00:00'
        }
      });
    });
  });
});
