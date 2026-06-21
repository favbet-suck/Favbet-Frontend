import { MouseEvent, useCallback, useState } from 'react';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { REAL_MODE } from '@namespace/games/src/constants';
import { useGetGameURL } from '@namespace/games/src/hooks/useGetGameURL';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { accept } from '../../api/acceptBonus';
import { activateBsBonus } from '../../api/activateBsBonus';
import { acceptWager } from '../../api/fundsBonuses';
import { selectBonusSystemBonus } from '../../api/selectBonusSystemBonus';
import { bonusTab } from '../../constants';
import { useActiveBsDepositBonusId } from '../../store';
import { DoubleNormalizedBsBonusType } from '../../types';
import { fetchGameAndPrepare } from '../../utils/fetchGameAndPrepare';

type UseFundsBonusActionsProps = {
  bonus: DoubleNormalizedBsBonusType;
  onAccept?: () => void;
  onWagerAccept?: () => void;
  userActiveCurrency?: string;
};

export const useBsBonusActions = (
  bonus: UseFundsBonusActionsProps['bonus'],
  onAccept: UseFundsBonusActionsProps['onAccept'],
  onWagerAccept: UseFundsBonusActionsProps['onWagerAccept'],
  userActiveCurrency?: UseFundsBonusActionsProps['userActiveCurrency']
) => {
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const { t, f, language, timezone } = useI18n();
  const getGameURL = useGetGameURL();
  const { isBonusSliderCRMBonusClickable = true } = useOtherSettings();
  const activeBonusSystemBonusId = useActiveBsDepositBonusId();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const {
    liveSportAll,
    casinoWager,
    deposit,
    games: gamesPage,
    createWallet: createWalletPage,
    profilePage,
    promosBonusesActive,
    bsBonusDetails
  } = useGeneralRoutes();
  const { isNotVerified, isNeedSetupLimits } = useStatuses();
  const {
    isNoWallet,
    isShowWagerButton,
    isBonusSystemPotential,
    isBonusSystemProposed,
    bonusId,
    bonusModelId,
    currency,
    triggeredCurrency,
    outputMaxTotal,
    outputBetTotal,
    isBonusSpinning,
    bonusType,
    services,
    gameId
  } = bonus;

  const casinoWagerLink = casinoWager || gamesPage;

  const isPwsBonus = bonusType === 'freespin';
  const isWagerAcceptCasino = services?.toLowerCase()?.includes('casino');

  const { isDesktop } = useDeviceStore();
  const platform = isDesktop
    ? FORM_FACTORS_MAP.DESKTOP
    : FORM_FACTORS_MAP.MOBILE;

  const DATE_FORMATS_TYPES = f.getFormats();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();

  const { errorNotification, successNotification } = useNotifications();

  const handleWagerShow = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUS_WAGER_CLICK,
      attributes: {
        bonus_option: 'funds',
        bonus_template_id: bonusModelId,
        bonus_source: 'bonus_system',
        amount_for_wager: Number(outputMaxTotal),
        wagered_percent:
          Number(outputMaxTotal) === 0
            ? 0
            : Math.floor(
                (Number(outputBetTotal) / Number(outputMaxTotal)) * 100
              ),
        registration_date: f
          .getDateTime({ date: registrationDate?.replace('Z', '') })
          .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
        entry_point: pathname.includes(promosBonusesActive)
          ? 'promotions_bonuses_active'
          : 'profile'
      }
    });
    push(isWagerAcceptCasino ? casinoWagerLink : liveSportAll);
  }, [
    logAmplitude,
    bonusModelId,
    outputMaxTotal,
    outputBetTotal,
    f,
    registrationDate,
    DATE_FORMATS_TYPES.API_WITH_TIME,
    pathname,
    promosBonusesActive,
    push,
    isWagerAcceptCasino,
    casinoWagerLink,
    liveSportAll
  ]);

  const handleBonusSystemPotential = useCallback(
    async (depositRoute?: string) => {
      await selectBonusSystemBonus({ bonusId });
      if (isBonusSliderCRMBonusClickable) {
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.BONUS_SLIDER_ACTIVE_BONUS,
          bonusId
        );
      }
      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
        attributes: {
          entry_point: 'bonuses',
          verified: !isNotVerified,
          deposit_limits_set: !isNeedSetupLimits,
          bonus_option: 'funds',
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
      bonusModelId,
      isNotVerified,
      isNeedSetupLimits,
      profilePage,
      deposit,
      push,
      isBonusSliderCRMBonusClickable,
      activeBonusSystemBonusId,
      bonusId
    ]
  );

  const handleAccept = useCallback(async () => {
    try {
      setIsRequestProcessing(true);
      const message = await accept(
        {
          bonus_id: bonusId,
          lang: language,
          time_zone: timezone,
          platform
        },
        bonusTab.bonus
      );
      setIsRequestProcessing(false);
      successNotification(t(message));
      if (onAccept) {
        onAccept();
      }
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
        attributes: {
          bonus_option: 'funds',
          bonus_template_id: bonusModelId,
          bonus_source: 'bonus_system',
          amount_for_wager: Number(outputMaxTotal),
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

      let messageKey = 'accountingMessages.accounting_error_6';

      if (e instanceof Error && e.message) {
        messageKey = e.message;
      } else if (e && typeof e === 'object' && 'errorCode' in e) {
        messageKey = `accountingMessages.${e.errorCode}`;
      }

      errorNotification(t(messageKey, [currency]));
    }
  }, [
    bonusId,
    language,
    timezone,
    platform,
    successNotification,
    t,
    onAccept,
    errorNotification,
    currency
  ]);

  const handleWagerAccept = useCallback(async () => {
    try {
      setIsRequestProcessing(true);
      const message = await acceptWager(bonusId, language, platform);
      setIsRequestProcessing(false);
      successNotification(t(message));
      if (onWagerAccept) {
        onWagerAccept();
      }
    } catch (e) {
      setIsRequestProcessing(false);
      let messageKey = 'accountingMessages.accounting_error_6';

      if (e instanceof Error && e.message) {
        messageKey = e.message;
      }

      errorNotification(t(messageKey));
    }
  }, [
    bonusId,
    language,
    platform,
    successNotification,
    t,
    onWagerAccept,
    errorNotification
  ]);

  const handlePlayGame = useCallback(async () => {
    const { gameId: launchId, providerId } = await fetchGameAndPrepare({
      lang: language,
      platform,
      launchId: gameId
    });

    if (launchId && providerId) {
      const gameUrl = getGameURL({
        gameCode: launchId,
        gameProvider: providerId,
        playMode: REAL_MODE,
        serviceURL: gamesPage,
        type: 'launch'
      });
      push(gameUrl);
    }
  }, [gameId, gamesPage, getGameURL, push, language, platform]);

  const handleStartPrewagerBonus = useCallback(
    async (options?: { isRedirectToGameOnStartPwsBonus?: boolean }) => {
      try {
        const { isRedirectToGameOnStartPwsBonus = true } = options || {};

        setIsRequestProcessing(true);
        await activateBsBonus({
          bonusId: bonusModelId,
          triggeredCurrency: userActiveCurrency
            ? triggeredCurrency || userActiveCurrency
            : undefined
        });
        setIsRequestProcessing(false);
        if (isPwsBonus && isRedirectToGameOnStartPwsBonus) {
          await handlePlayGame();
        }
        successNotification(t('bonus.notification.startwagering'));
        if (onAccept) {
          onAccept();
        }
      } catch {
        setIsRequestProcessing(false);
        errorNotification(t('accountingMessages.accounting_error_6'));
      }
    },
    [
      bonusModelId,
      errorNotification,
      handlePlayGame,
      isPwsBonus,
      onAccept,
      successNotification,
      t,
      triggeredCurrency,
      userActiveCurrency
    ]
  );

  const acceptBonus = useCallback(
    async ({
      e,
      options,
      depositRoute
    }: {
      e: MouseEvent;
      options?: { isRedirectToGameOnStartPwsBonus?: boolean };
      depositRoute?: string;
    }) => {
      e.stopPropagation();
      const { isRedirectToGameOnStartPwsBonus = true } = options || {};

      if (isNoWallet) {
        push(createWalletPage);
      } else if (isShowWagerButton) {
        handleWagerShow();
      } else if (isBonusSystemPotential) {
        await handleBonusSystemPotential(depositRoute);
      } else if (isBonusSpinning) {
        await handlePlayGame();
      } else if (isBonusSystemProposed) {
        await handleStartPrewagerBonus({
          isRedirectToGameOnStartPwsBonus
        });
      }
    },
    [
      isNoWallet,
      isShowWagerButton,
      isBonusSpinning,
      isBonusSystemPotential,
      isBonusSystemProposed,
      push,
      createWalletPage,
      isWagerAcceptCasino,
      casinoWagerLink,
      liveSportAll,
      isBonusSliderCRMBonusClickable,
      deposit,
      activeBonusSystemBonusId,
      bonusId,
      handleWagerAccept,
      handleAccept,
      handleStartPrewagerBonus,
      handlePlayGame
    ]
  );

  const openDetails = useCallback(() => {
    if (!isRequestProcessing) {
      push(`${bsBonusDetails}/${bonusId}`);
    }
  }, [isRequestProcessing, push, bsBonusDetails, bonusId]);

  return {
    openDetails,
    acceptBonus,
    isRequestProcessing
  };
};
