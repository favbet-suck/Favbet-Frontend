import { MouseEvent, useCallback, useState } from 'react';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import {
  LAUNCHED_FROM_BONUS,
  REAL_MODE,
  useGetGameURL,
  useNavigateToGameLaunch
} from '@namespace/games';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { accept } from '../../api/acceptBonus';
import { acceptWager } from '../../api/freeSpinBonuses';
import { unselectBonusSystemBonus } from '../../api/unselectBonusSystemBonus';
import { bonusTab } from '../../constants';
import { useActiveBsDepositBonusId } from '../../store';
import { NormalizedCrmFreeSpinBonusType } from '../../types';
import { fetchGameAndPrepare } from '../../utils/fetchGameAndPrepare';

type UseFreeSpinBonusActionsProps = {
  bonus: NormalizedCrmFreeSpinBonusType;
  onAccept?: (bonus: NormalizedCrmFreeSpinBonusType, platform: string) => void;
  onWagerAccept?: (
    bonus: NormalizedCrmFreeSpinBonusType,
    platform: string
  ) => void;
  isPlayModeInSearch?: boolean;
};

export const useFreeSpinBonusActions = ({
  bonus,
  onAccept,
  onWagerAccept,
  isPlayModeInSearch
}: UseFreeSpinBonusActionsProps) => {
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const {
    currency,
    gameId,
    serviceId,
    freespinId,
    gameCode,
    isGameManagement,
    isShowWagerButton,
    isNoWallet,
    isPotential,
    isWagerAvailable,
    isCanAccept,
    isReleased,
    isActivation,
    bonusModelId,
    outputMaxTotal,
    outputBetTotal
  } = bonus;
  const { t, language, f } = useI18n();

  const { push } = useHistory();
  const { errorNotification, successNotification } = useNotifications();
  const { isMobile, isTablet } = useDeviceStore();
  const platform =
    isMobile || isTablet ? FORM_FACTORS_MAP.MOBILE : FORM_FACTORS_MAP.DESKTOP;
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const {
    deposit,
    casinoWager,
    createWallet: createWalletPage,
    games: casinoPage,
    casinoBonusDetails,
    profilePage,
    promosBonusesActive
  } = useGeneralRoutes();
  const { pathname } = useLocation();
  const { isNotVerified, isNeedSetupLimits } = useStatuses();
  const { isBonusSliderCRMBonusClickable = true } = useOtherSettings();
  const activeBonusSystemBonusId = useActiveBsDepositBonusId();
  const DATE_FORMATS_TYPES = f.getFormats();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();

  const handleAccept = useCallback(async () => {
    try {
      setIsRequestProcessing(true);
      const message = await accept(
        {
          bonus_id: freespinId,
          lang: language,
          platform
        },
        bonusTab.casino
      );
      setIsRequestProcessing(false);
      successNotification(t(message));
      if (onAccept) {
        onAccept(bonus, platform);
      }
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
        attributes: {
          bonus_option: 'freespins',
          bonus_template_id: bonusModelId,
          bonus_source: 'crm',
          ...(outputMaxTotal && {
            amount_for_wager: Number(outputMaxTotal)
          }),
          registration_date: f
            .getDateTime({ date: registrationDate?.replace('Z', '') })
            .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
          entry_point: pathname.includes(promosBonusesActive)
            ? 'promotions_bonuses_active'
            : 'profile'
        }
      });
    } catch (e) {
      setIsRequestProcessing(false);

      const fallbackKey = 'accountingMessages.accounting_error_6';
      const messageKey =
        e instanceof Error ? e.message || fallbackKey : fallbackKey;

      errorNotification(t(messageKey, [currency || '']));
    }
  }, [
    freespinId,
    language,
    platform,
    successNotification,
    t,
    onAccept,
    bonus,
    errorNotification,
    currency,
    logAmplitude,
    bonusModelId,
    outputMaxTotal,
    f,
    registrationDate,
    DATE_FORMATS_TYPES
  ]);

  const handleWagerAccept = useCallback(async () => {
    try {
      setIsRequestProcessing(true);
      const message = await acceptWager(freespinId, language, platform);
      setIsRequestProcessing(false);
      successNotification(t(message));
      if (onWagerAccept) {
        onWagerAccept(bonus, platform);
      }
    } catch (e) {
      setIsRequestProcessing(false);
      const fallbackKey = 'accountingMessages.accounting_error_6';
      const messageKey =
        e instanceof Error && e.message ? e.message : fallbackKey;

      errorNotification(t(messageKey));
    }
  }, [
    bonus,
    freespinId,
    language,
    platform,
    successNotification,
    t,
    onWagerAccept,
    errorNotification
  ]);

  const handlePotential = useCallback(
    async (depositRoute?: string) => {
      if (isBonusSliderCRMBonusClickable) {
        if (activeBonusSystemBonusId) {
          await unselectBonusSystemBonus({
            bonusId: activeBonusSystemBonusId
          });
        }
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
          freespinId
        );
      }
      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
        attributes: {
          entry_point: 'bonuses',
          verified: !isNotVerified,
          deposit_limits_set: !isNeedSetupLimits,
          bonus_option: 'freespins',
          bonus_template_id: bonusModelId
        },
        isMatchPath: true,
        additionalRoutes: {
          profile: profilePage
        }
      });

      push(depositRoute || deposit);
    },
    [
      isBonusSliderCRMBonusClickable,
      activeBonusSystemBonusId,
      freespinId,
      profilePage,
      deposit,
      push,
      isNotVerified,
      isNeedSetupLimits,
      bonusModelId,
      logAmplitude
    ]
  );

  const handleWagerShow = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUS_WAGER_CLICK,
      attributes: {
        bonus_option: 'freespins',
        bonus_template_id: bonusModelId,
        bonus_source: 'crm',
        ...(outputMaxTotal && {
          amount_for_wager: Number(outputMaxTotal)
        }),
        ...(outputMaxTotal && {
          wagered_percent:
            Number(outputMaxTotal) === 0
              ? 0
              : Math.floor((outputBetTotal / Number(outputMaxTotal)) * 100)
        }),
        registration_date: f
          .getDateTime({ date: registrationDate?.replace('Z', '') })
          .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
        entry_point: pathname.includes(promosBonusesActive)
          ? 'promotions_bonuses_active'
          : 'profile'
      }
    });
    push(casinoWager);
  }, [
    casinoWager,
    push,
    outputMaxTotal,
    outputBetTotal,
    f,
    registrationDate,
    bonusModelId,
    logAmplitude,
    DATE_FORMATS_TYPES
  ]);

  const handleGameLaunch = useCallback(async () => {
    let gameIdGM;
    let providerIdGM;

    if (isGameManagement) {
      const { gameId: launchId, providerId } = await fetchGameAndPrepare({
        lang: language,
        platform,
        launchId: gameCode
      });

      gameIdGM = launchId;
      providerIdGM = providerId;
    }

    const gameUrl = getGameURL(
      {
        gameCode: gameIdGM || gameId,
        gameProvider: providerIdGM || serviceId || '',
        playMode: REAL_MODE,
        serviceURL: casinoPage,
        type: 'launch',
        launchInfo: LAUNCHED_FROM_BONUS
      },
      { isPlayModeInSearch }
    );
    logAction(LOG_ACTIONS.FREESPIN_LAUNCH_GAME, {
      gameUrl,
      freespinId,
      platform
    });
    navigateToGameLaunch(gameUrl);
  }, [
    isGameManagement,
    gameCode,
    gameId,
    serviceId,
    casinoPage,
    isPlayModeInSearch,
    getGameURL,
    push,
    freespinId,
    platform
  ]);

  const acceptFreeSpin = useCallback(
    async (e: MouseEvent, depositRoute?: string) => {
      e.stopPropagation();

      if (isNoWallet) {
        push(createWalletPage);
      } else if (isPotential) {
        await handlePotential(depositRoute);
      } else if (isShowWagerButton) {
        handleWagerShow();
      } else if (isWagerAvailable) {
        await handleWagerAccept();
      } else if (isCanAccept) {
        await handleAccept();
      } else if (isReleased) {
        await handleGameLaunch();
      }
    },
    [
      pathname,
      isNoWallet,
      isPotential,
      isShowWagerButton,
      isWagerAvailable,
      isCanAccept,
      isReleased,
      push,
      createWalletPage,
      handlePotential,
      handleWagerShow,
      handleWagerAccept,
      handleAccept,
      handleGameLaunch,
      isGameManagement,
      getGameURL,
      gameId,
      serviceId,
      casinoPage,
      platform,
      gameCode,
      navigateToGameLaunch,
      language
    ]
  );

  const openDetails = useCallback(() => {
    const isAllowed = !(isRequestProcessing || isActivation);

    if (isAllowed) {
      push(`${casinoBonusDetails}/${freespinId}`);
    }
  }, [isRequestProcessing, isActivation, push, casinoBonusDetails, freespinId]);

  return {
    acceptFreeSpin,
    openDetails,
    isRequestProcessing
  };
};
