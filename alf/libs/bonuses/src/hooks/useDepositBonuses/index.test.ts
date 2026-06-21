import { act, renderHook, waitFor } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { bulletSubscribe, bulletUnsubscribe } from '@namespace/socket';
import {
  getBsActiveDepositBonuses,
  getFreeSpinBonusesList,
  getFundsBonusesList
} from '../../api';
import {
  BONUS_SLIDER_BONUS_TYPES,
  freeSpinStates,
  fundsStates
} from '../../constants';
import { bsActiveDepositBonus } from '../../mocks';
import { bonusesActions } from '../../store';
import { formatBsActiveDepositBonuses } from '../../utils/formatBsActiveDepositBonuses';
import { useDepositBonuses } from './index';

jest.mock('@namespace/device', () => ({
  FORM_FACTORS_MAP: {
    MOBILE: 'mobile',
    DESKTOP: 'desktop'
  },
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  useLocation: jest.fn(() => ({ search: '' }))
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/socket', () => ({
  bulletSubscribe: jest.fn(),
  bulletUnsubscribe: jest.fn()
}));

// Keep actual helpers to preserve useDidUpdateEffect behavior, but mock storage helpers
jest.mock('@namespace/helpers', () => {
  const actual = jest.requireActual('@namespace/helpers');
  return {
    ...actual,
    LOCAL_STORAGE_KEYS: {
      BONUS_SLIDER_ACTIVE_BONUS: 'bonus_slider_active_bonus'
    },
    setLocalStorageValue: jest.fn()
  };
});

jest.mock('../../api', () => ({
  getBsActiveDepositBonuses: jest.fn(),
  getFreeSpinBonusesList: jest.fn(),
  getFundsBonusesList: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_BONUS_TEMPLATES_IMAGES: jest.fn()
  }
}));

jest.mock('../../utils/formatBsActiveDepositBonuses', () => ({
  formatBsActiveDepositBonuses: jest.fn()
}));

describe('bonuses/src/hooks/useDepositBonuses', () => {
  const mockT = jest.fn((key: string) => key);

  const bsBonusesMock = [
    {
      bonusId: 101,
      isSelectedDeposit: true,
      bonusName: 'BS1'
    }
  ];

  const freeSpinApiResponse = [
    {
      freespinId: 1,
      freespinName: 'FS Should Include',
      bonusModelId: 'fs_model_1',
      state: freeSpinStates.FREESPIN_POTENCIAL
    },
    {
      freespinId: 2,
      freespinName: 'FS Should Be Filtered',
      bonusModelId: 'fs_model_2',
      state: 'OTHER'
    }
  ];

  const fundsApiResponse = [
    {
      bonusId: 201,
      bonusName: 'Funds Include',
      bonusModelId: 'funds_model_1',
      isCashback: false,
      state: fundsStates.BONUS_POTENCIAL
    },
    {
      bonusId: 202,
      bonusName: 'Funds Filtered',
      bonusModelId: 'funds_model_2',
      isCashback: true,
      state: 'OTHER'
    }
  ];

  beforeEach(() => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });
    (useI18n as jest.Mock).mockReturnValue({ t: mockT });
    (useSearchParams as jest.Mock).mockReturnValue({
      isAfterRegistration: false
    });

    (getBsActiveDepositBonuses as jest.Mock).mockResolvedValue({
      campaigns: [bsActiveDepositBonus]
    });
    (formatBsActiveDepositBonuses as jest.Mock).mockReturnValue(bsBonusesMock);

    (getFreeSpinBonusesList as jest.Mock).mockResolvedValue({
      response: freeSpinApiResponse
    });
    (getFundsBonusesList as jest.Mock).mockResolvedValue({
      response: fundsApiResponse
    });

    (
      bonusesActions.FETCH_BONUS_TEMPLATES_IMAGES as jest.Mock
    ).mockResolvedValue({});

    (bulletSubscribe as jest.Mock).mockImplementation(({ callback }) => {
      // store callback on mock for later triggering
      bulletSubscribe.lastCallback = callback;
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch bonuses on mount, map CRM bonuses, set active bonus and call image fetch when enabled', async () => {
    const { result } = renderHook(() =>
      useDepositBonuses({
        isPreWagerBonusesEnabled: true,
        isPreWagerDepositFundsEnabled: true,
        isNewBonusImagesEnabled: true
      })
    );

    // FETCH_BONUS_TEMPLATES_IMAGES called on mount when enabled
    expect(bonusesActions.FETCH_BONUS_TEMPLATES_IMAGES).toHaveBeenCalled();

    // BS bonuses should be fetched and formatted
    await waitFor(() => expect(getBsActiveDepositBonuses).toHaveBeenCalled());
    expect(formatBsActiveDepositBonuses).toHaveBeenCalledWith(
      [bsActiveDepositBonus],
      mockT
    );

    // CRM bonuses should be fetched due to BS bonuses present
    await waitFor(() => expect(getFreeSpinBonusesList).toHaveBeenCalled());
    await waitFor(() => expect(getFundsBonusesList).toHaveBeenCalled());

    await waitFor(() => {
      expect(result.current.isHasFreeSpinsBonuses).toBe(true);
      expect(result.current.isHasBonusSystemBonuses).toBe(true);
      expect(result.current.bonuses.length).toBe(bsBonusesMock.length + 1 + 1);
      expect(result.current.bonusesByType.selectableBonuses[0].type).toBe(
        BONUS_SLIDER_BONUS_TYPES.DEFAULT
      );
      expect(
        result.current.bonusesByType.autoSelectableBonuses.freeSpinsBonuses
          .length
      ).toBe(1);
    });

    // Active bonus id and local storage set
    expect(result.current.activeBonusSystemBonusId).toBe(101);
    expect(setLocalStorageValue).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
      101
    );
  });

  it('should fetch CRM bonuses when requestFreeSpinBonusesSeparately is true even if BS empty', async () => {
    (formatBsActiveDepositBonuses as jest.Mock).mockReturnValueOnce([]);

    renderHook(() =>
      useDepositBonuses({
        isPreWagerBonusesEnabled: true,
        isPreWagerDepositFundsEnabled: true,
        requestFreeSpinBonusesSeparatedly: true
      })
    );

    await waitFor(() => expect(getBsActiveDepositBonuses).toHaveBeenCalled());
    await waitFor(() => expect(getFreeSpinBonusesList).toHaveBeenCalled());
    await waitFor(() => expect(getFundsBonusesList).toHaveBeenCalled());
  });

  it('should respect disableCRMBonusesLoad when calling fetchBonuses', async () => {
    const { result } = renderHook(() =>
      useDepositBonuses({
        isPreWagerBonusesEnabled: true,
        isPreWagerDepositFundsEnabled: true
      })
    );

    // Initial mount will trigger some calls, wait to settle then clear
    await waitFor(() => expect(getBsActiveDepositBonuses).toHaveBeenCalled());
    jest.clearAllMocks();

    await act(async () => {
      await result.current.fetchBonuses({ disableCRMBonusesLoad: true });
    });

    expect(getBsActiveDepositBonuses).toHaveBeenCalledTimes(1);
    expect(formatBsActiveDepositBonuses).toHaveBeenCalledTimes(1);
    expect(getFreeSpinBonusesList).not.toHaveBeenCalled();
    expect(getFundsBonusesList).not.toHaveBeenCalled();
  });

  it('should refetch free spins when bettingCurrency changes and BS bonuses are present', async () => {
    const { rerender } = renderHook((props) => useDepositBonuses(props), {
      initialProps: {
        isPreWagerBonusesEnabled: true,
        isPreWagerDepositFundsEnabled: true,
        bettingCurrency: 'EUR'
      }
    });

    await waitFor(() =>
      expect(getFreeSpinBonusesList).toHaveBeenCalledTimes(1)
    );

    rerender({
      isPreWagerBonusesEnabled: true,
      isPreWagerDepositFundsEnabled: true,
      bettingCurrency: 'USD'
    });

    await waitFor(() =>
      expect(getFreeSpinBonusesList).toHaveBeenCalledTimes(2)
    );
  });

  it('should subscribe to bullet, trigger fetch on deposit update, and unsubscribe on unmount', async () => {
    const { unmount } = renderHook(() =>
      useDepositBonuses({
        isPreWagerBonusesEnabled: true,
        isPreWagerDepositFundsEnabled: true
      })
    );

    expect(bulletSubscribe).toHaveBeenCalled();

    const initialCalls = (getBsActiveDepositBonuses as jest.Mock).mock.calls
      .length;

    // trigger bullet callback with action update
    const cb = bulletSubscribe.lastCallback;
    await act(async () => {
      cb({ action: 'update' });
    });

    await waitFor(() => {
      expect((getBsActiveDepositBonuses as jest.Mock).mock.calls.length).toBe(
        initialCalls + 1
      );
    });

    unmount();
    expect(bulletUnsubscribe).toHaveBeenCalledWith('balance-bullet-1');
  });
});
