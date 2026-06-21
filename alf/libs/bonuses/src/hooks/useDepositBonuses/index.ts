import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isUndefined } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import {
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue,
  useDidUpdateEffect
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';
import { bulletSubscribe, bulletUnsubscribe } from '@namespace/socket';
import { checkSpinWheel } from '@namespace/wheel-of-fortune/src/api/checkSpinWheel';
import {
  getBsActiveDepositBonuses,
  getFreeSpinBonusesList,
  getFundsBonusesList
} from '../../api';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BONUS_SLIDER_BONUS_TYPES,
  BONUSES_TYPES_FOR_IMAGES,
  freeSpinStates,
  freeSpinStatesMap,
  fundsStates,
  fundsStatesMap
} from '../../constants';
import { bonusesActions } from '../../store';
import {
  FilterParams,
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus
} from '../../types';
import { formatBsActiveDepositBonuses } from '../../utils/formatBsActiveDepositBonuses';

const { FETCH_BONUS_TEMPLATES_IMAGES } = bonusesActions;

const RETRY_LIMIT = 3;
const RETRY_DELAY = 3000;

export const useDepositBonuses = ({
  isPreWagerBonusesEnabled,
  isPreWagerDepositFundsEnabled,
  isNewBonusImagesEnabled,
  bettingCurrency,
  additionalFundsBonusFilters,
  requestFreeSpinBonusesSeparatedly,
  isRefetchDepositBonusesEnabled = false,
  isWheelEnabled
}: {
  isPreWagerBonusesEnabled: boolean;
  isPreWagerDepositFundsEnabled: boolean;
  isNewBonusImagesEnabled?: boolean;
  bettingCurrency?: string;
  additionalFundsBonusFilters?: FilterParams;
  requestFreeSpinBonusesSeparatedly?: boolean;
  isRefetchDepositBonusesEnabled?: boolean;
  isWheelEnabled?: boolean;
}) => {
  const [bonusSystemBonuses, setBonusSystemBonuses] = useState<
    NormalizedBsDepositBonus[]
  >([]);
  const [freeSpinsBonuses, setFreeSpinsBonuses] = useState<
    NormalizedCrmDepositFreeSpinBonus[]
  >([]);
  const [fundsBonuses, setFundsBonuses] = useState<
    NormalizedCrmDepositFundsBonus[]
  >([]);
  const [isWheelEligible, setIsWheelEligible] = useState(false);
  const retryCount = useRef(0);
  const { isDesktop } = useDeviceStore();
  const platform = isDesktop
    ? FORM_FACTORS_MAP.DESKTOP
    : FORM_FACTORS_MAP.MOBILE;
  const { t } = useI18n();
  const { isAfterRegistration = false } = useSearchParams();

  const fetchFreeSpinBonuses = useCallback(async () => {
    const { response } = await getFreeSpinBonusesList(
      {
        stateList: freeSpinStatesMap.all,
        pageSize: import.meta.env.BONUSES_COUNT_TO_LOAD || 10,
        currentPage: 1
      },
      platform
    );

    if (response) {
      setFreeSpinsBonuses(
        response
          .filter(({ state }) => state === freeSpinStates.FREESPIN_POTENCIAL)
          .map((bonus) => ({
            ...bonus,
            bonusId: bonus.freespinId,
            imageColorAccent:
              ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.CRM_FREE_SPIN_BONUS
              ],
            type: BONUS_SLIDER_BONUS_TYPES.FREE_SPIN,
            fullBonusTitle: t(
              `content.bonus.template.name.${bonus.bonusModelId}`,
              bonus.freespinName
            )
          }))
      );
    }
  }, [platform, t]);

  const fetchFundsBonuses = useCallback(
    async ({
      bonusCurrency = null
    }: { bonusCurrency?: string | null } = {}) => {
      const { response } = await getFundsBonusesList(
        {
          stateList: fundsStatesMap.all,
          pageSize: 10,
          currentPage: 1,
          ...(additionalFundsBonusFilters || {}),
          ...(bonusCurrency ? { bonusCurrency } : {})
        },
        platform
      );

      if (response) {
        setFundsBonuses(
          response
            .filter(({ state }) => state === fundsStates.BONUS_POTENCIAL)
            .map((bonus) => ({
              ...bonus,
              imageColorAccent:
                ACCENT_COLOR_TYPE_BY_BONUS[
                  BONUSES_TYPES_FOR_IMAGES.CRM_FUNDS_BONUS
                ],
              bonusServiceBetType: bonus?.type,
              type: bonus?.isCashback
                ? BONUS_SLIDER_BONUS_TYPES.CASHBACK
                : BONUS_SLIDER_BONUS_TYPES.FUNDS,
              fullBonusTitle: t(
                `content.bonus.template.name.${bonus.bonusModelId}`,
                bonus.bonusName
              )
            }))
        );
      }
    },
    [platform, additionalFundsBonusFilters, t, bettingCurrency]
  );

  const fetchBonuses = useCallback(
    async ({ disableCRMBonusesLoad = false } = {}) => {
      const fetchBonusSystemBonuses = async () => {
        try {
          const { campaigns } = await getBsActiveDepositBonuses();
          const bsBonuses = formatBsActiveDepositBonuses(campaigns, t);
          if (bsBonuses) {
            setBonusSystemBonuses(bsBonuses);
          }
          return bsBonuses;
        } catch {
          return [];
        }
      };

      if (isPreWagerBonusesEnabled) {
        const bonuses = await fetchBonusSystemBonuses();

        if (
          (bonuses?.length || requestFreeSpinBonusesSeparatedly) &&
          !disableCRMBonusesLoad
        ) {
          fetchFreeSpinBonuses();

          if (isPreWagerDepositFundsEnabled) {
            fetchFundsBonuses();
          }
        }
        return bonuses;
      }
      return [];
    },
    [
      isPreWagerBonusesEnabled,
      isPreWagerDepositFundsEnabled,
      fetchFreeSpinBonuses,
      fetchFundsBonuses,
      platform,
      t,
      additionalFundsBonusFilters,
      requestFreeSpinBonusesSeparatedly
    ]
  );

  const fetchIsWheelEligible = async () => {
    if (isWheelEnabled) {
      const { data } = await checkSpinWheel(bettingCurrency || '');

      setIsWheelEligible(!data?.spinAt);
    }
  };

  useEffect(() => {
    if (isNewBonusImagesEnabled) {
      FETCH_BONUS_TEMPLATES_IMAGES();
    }
    fetchBonuses().then((pwbBonuses) => {
      if (isAfterRegistration) {
        logAction(LOG_ACTIONS.DEPOSIT_BONUSES_LOADING, {
          status: 'init'
        });
        if (pwbBonuses.length) {
          logAction(LOG_ACTIONS.DEPOSIT_BONUSES_LOADING, {
            status: '0-success'
          });
        } else if (isRefetchDepositBonusesEnabled) {
          refetchBonuses();
        }
      }
      fetchIsWheelEligible();
    });
  }, []);

  useDidUpdateEffect(() => {
    if (
      bettingCurrency &&
      isPreWagerBonusesEnabled &&
      bonusSystemBonuses.length
    ) {
      fetchFreeSpinBonuses();
    }
  }, [bettingCurrency, isPreWagerBonusesEnabled, fetchFreeSpinBonuses]);

  useEffect(() => {
    bulletSubscribe({
      name: 'balance-bullet-1',
      types: ['deposit'],
      callback: (data: {
        summ: string;
        wallet_hash: string;
        wallet_id: string;
        action: string;
        currency: string;
      }) => {
        if (data.action === 'update') {
          fetchBonuses();
        }
      }
    });

    return () => {
      bulletUnsubscribe('balance-bullet-1');
    };
  }, [fetchBonuses]);

  const refetchBonuses = () => {
    setTimeout(() => {
      retryCount.current += 1;
      fetchBonuses().then((pwbBonuses) => {
        if (pwbBonuses.length) {
          logAction(LOG_ACTIONS.DEPOSIT_BONUSES_LOADING, {
            status: `${retryCount.current}-success`
          });
        } else if (retryCount.current <= RETRY_LIMIT) {
          refetchBonuses();
        } else {
          logAction(LOG_ACTIONS.DEPOSIT_BONUSES_LOADING, {
            status: `failed`
          });
        }
      });
    }, RETRY_DELAY);
  };

  const activeBonusSystemBonusId = useMemo(() => {
    const filteredBonuses = bonusSystemBonuses
      ?.filter(
        ({ isSelectedDeposit, bonusId }) =>
          isSelectedDeposit && !isUndefined(bonusId)
      )
      .map(({ bonusId }) => bonusId);

    return filteredBonuses[0];
  }, [bonusSystemBonuses]);

  useEffect(() => {
    if (activeBonusSystemBonusId) {
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
        activeBonusSystemBonusId || null
      );
    }
  }, [activeBonusSystemBonusId]);

  return {
    // all possible bonuses list, used for almost all partners (except for casinoua)
    bonuses: [...bonusSystemBonuses, ...fundsBonuses, ...freeSpinsBonuses],
    // selectable / auto selectable bonuses. needed for casinoua partner for now
    bonusesByType: {
      selectableBonuses: [
        {
          bonusName: 'web.personaloffice.deposit.nobonus',
          type: BONUS_SLIDER_BONUS_TYPES.DEFAULT
        },
        ...bonusSystemBonuses
      ],
      autoSelectableBonuses: { freeSpinsBonuses }
    },
    isHasBonusSystemBonuses: bonusSystemBonuses?.length > 0,
    isHasFreeSpinsBonuses: freeSpinsBonuses?.length > 0,
    activeBonusSystemBonusId,
    fetchBonuses,
    fetchFundsBonuses,
    isWheelEligible
  };
};
