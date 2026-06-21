import { MouseEvent, useCallback, useState } from 'react';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { accept } from '../../api/acceptBonus';
import { acceptWager } from '../../api/fundsBonuses';
import { unselectBonusSystemBonus } from '../../api/unselectBonusSystemBonus';
import { bonusTab } from '../../constants';
import { useActiveBsDepositBonusId } from '../../store';
import { NormalizedCrmFundsBonusType } from '../../types';
import getOutputBetType from '../../utils/getOutputBetType';

type UseFundsBonusActionsProps = {
  bonus: NormalizedCrmFundsBonusType;
  onAccept?: () => void;
  onWagerAccept?: () => void;
};

export const useFundsBonusActions = (
  bonus: UseFundsBonusActionsProps['bonus'],
  onAccept: UseFundsBonusActionsProps['onAccept'],
  onWagerAccept: UseFundsBonusActionsProps['onWagerAccept']
) => {
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const { t, f, language, timezone } = useI18n();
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
    fundsBonusDetails,
    profilePage,
    promosBonusesActive
  } = useGeneralRoutes();
  const { isNotVerified, isNeedSetupLimits } = useStatuses();
  const {
    isNoWallet,
    isShowWagerButton,
    isPotential,
    isWagerAvailable,
    isCanAccept,
    bonusId,
    bonusModelId,
    currency,
    outputMaxTotal,
    outputBetTotal,
    isCashback,
    outputBetType
  } = bonus;

  const casinoWagerLink = casinoWager || gamesPage;
  const { isDesktop } = useDeviceStore();
  const platform = isDesktop
    ? FORM_FACTORS_MAP.DESKTOP
    : FORM_FACTORS_MAP.MOBILE;

  const DATE_FORMATS_TYPES = f.getFormats();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();
  const wagerType = getOutputBetType(outputBetType);
  const isWagerAcceptCasino = wagerType?.toLowerCase()?.includes('casino');

  const { errorNotification, successNotification } = useNotifications();

  const handleWagerShow = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.BONUS_WAGER_CLICK,
      attributes: {
        bonus_option: 'funds',
        bonus_template_id: bonusModelId,
        bonus_source: 'crm',
        ...(!isCashback && { amount_for_wager: Number(outputMaxTotal) }),
        ...(!isCashback && {
          wagered_percent:
            Number(outputMaxTotal) === 0
              ? 0
              : Math.floor(
                  (Number(outputBetTotal) / Number(outputMaxTotal)) * 100
                )
        }),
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
    isCashback,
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
      isBonusSliderCRMBonusClickable,
      logAmplitude,
      isNotVerified,
      isNeedSetupLimits,
      bonusModelId,
      profilePage,
      push,
      deposit,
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
          bonus_source: 'crm',
          ...(!isCashback && { amount_for_wager: Number(outputMaxTotal) }),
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
    logAmplitude,
    bonusModelId,
    isCashback,
    outputMaxTotal,
    f,
    registrationDate,
    DATE_FORMATS_TYPES.API_WITH_TIME,
    pathname,
    promosBonusesActive,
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

  const acceptBonus = useCallback(
    async ({ e, depositRoute }: { e: MouseEvent; depositRoute?: string }) => {
      e.stopPropagation();
      if (isNoWallet) {
        push(createWalletPage);
      } else if (isShowWagerButton) {
        handleWagerShow();
      } else if (isPotential) {
        await handlePotential(depositRoute);
      } else if (isWagerAvailable) {
        await handleWagerAccept();
      } else if (isCanAccept) {
        await handleAccept();
      }
    },
    [
      isNoWallet,
      isShowWagerButton,
      isPotential,
      isWagerAvailable,
      isCanAccept,
      push,
      createWalletPage,
      handleWagerShow,
      handlePotential,
      handleWagerAccept,
      handleAccept
    ]
  );

  const openDetails = useCallback(() => {
    if (!isRequestProcessing) {
      push(`${fundsBonusDetails}/${bonusId}`);
    }
  }, [isRequestProcessing, push, fundsBonusDetails, bonusId]);

  return {
    openDetails,
    acceptBonus,
    isRequestProcessing
  };
};
