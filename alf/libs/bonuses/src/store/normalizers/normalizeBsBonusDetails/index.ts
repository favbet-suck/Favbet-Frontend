import { FFunction, TFunction } from '@namespace/i18n';
import {
  BONUS_DETAILS_KEYS,
  bonusSystemStates,
  fundsBonusAmountType,
  progressBarStates,
  PWS_BONUS_TYPE,
  PWS_STATUSES_TO_DISPLAY_AMOUNT
} from '../../../constants';
import {
  BonusDetailItem,
  BonusSystemStateKeys,
  DoubleNormalizedBsBonusType,
  NormalizedBsBonusType,
  UserDataType
} from '../../../types';
import { detectSplitBsBonus } from '../../../utils/detectSplitBsBonus';
import prepareBonusDetailsList, {
  type ExtendedBonusDetail
} from '../../../utils/prepareBonusDetailsList';

const getTimerTitle = ({
  state,
  t
}: {
  state: BonusSystemStateKeys;
  t: TFunction;
}) => {
  if (state === bonusSystemStates.WAGERING) {
    return t('web.personaloffice.bonuses.timer.hurry.up.to.wager');
  }

  if (
    state === bonusSystemStates.PROPOSED ||
    state === bonusSystemStates.POTENTIAL ||
    state === bonusSystemStates.SPINNING
  ) {
    return t('web.personalOffice.bonuses.timeToActivate');
  }

  return '';
};

const getProgressBarStatus = ({
  state,
  outputBetTotal,
  isShowWagerWithZeroTotal
}: {
  state: BonusSystemStateKeys;
  outputBetTotal: number | null;
  isShowWagerWithZeroTotal: boolean;
}) => {
  if (state === bonusSystemStates.WAGERING) {
    return progressBarStates.ACTIVE;
  }
  if (
    [
      bonusSystemStates.CANCELED_BY_MANAGER,
      bonusSystemStates.CANCELED_BY_PLAYER,
      bonusSystemStates.EXPIRED_PROPOSED,
      bonusSystemStates.EXPIRED_WAGERING_PERIOD
    ].includes(state)
  ) {
    return progressBarStates.COMPLETED;
  }
  if (
    (Number(outputBetTotal) > 0 || isShowWagerWithZeroTotal) &&
    [bonusSystemStates.PROPOSED, bonusSystemStates.COMPLETED].includes(state)
  ) {
    return progressBarStates.DISABLED;
  }

  return '';
};

const getBonusDetailsList = ({
  bonusData,
  t,
  f,
  isShowServices,
  isShowMaxBonus,
  isShowBonusAmountText,
  isShowFreeSpinsCount,
  isWagerAmountBeforeGameName = false,
  getCustomBonusDetailsList
}: {
  bonusData: NormalizedBsBonusType;
  t: TFunction;
  f: FFunction;
  isShowServices: boolean;
  isShowMaxBonus?: boolean;
  isShowBonusAmountText?: boolean;
  isShowFreeSpinsCount?: boolean;
  isWagerAmountBeforeGameName?: boolean;
  getCustomBonusDetailsList?: (
    bonusData: NormalizedBsBonusType
  ) => ExtendedBonusDetail[];
}): BonusDetailItem[] => {
  const {
    bonusSum,
    currency,
    state,
    outputMaxTotal,
    freeSpinCount,
    triggerSettings,
    services,
    wagerMultiplier,
    gameName,
    updatedAt,
    bonusType
  } = bonusData;

  const {
    bonusAmountType,
    currency: triggerCurrency,
    percentOfDeposit
  } = triggerSettings || {};
  const { minDeposit, maxDeposit } = triggerCurrency || {};

  const DATE_FORMATS_TYPES = f.getFormats();

  const gameNameItem: ExtendedBonusDetail = {
    key: BONUS_DETAILS_KEYS.GAME,
    name: t('web.personaloffice.bonuses.game'),
    value: gameName || '',
    isDisplay:
      bonusType === PWS_BONUS_TYPE &&
      ![bonusSystemStates.COMPLETED, bonusSystemStates.WAGERING].includes(state)
  };

  const wagerAmountItem: ExtendedBonusDetail = {
    key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
    name: t('web.personalOffice.bonuses.wagerAmount'),
    value: `x${wagerMultiplier}`,
    isDisplay: Boolean(Number(wagerMultiplier) > 0)
  };

  return prepareBonusDetailsList(
    getCustomBonusDetailsList
      ? getCustomBonusDetailsList(bonusData)
      : [
          {
            key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
            name: t('web.personaloffice.bonuses.bonus.amount'),
            // delete after normalize refactor <Amount />
            value: `${bonusSum}${currency ? ` ${currency}` : ''}`,
            amount: Number(bonusSum),
            currency: currency || '',
            isDisplay: Boolean(
              bonusType === PWS_BONUS_TYPE
                ? bonusSum !== null &&
                    PWS_STATUSES_TO_DISPLAY_AMOUNT.includes(state)
                : Number.isFinite(Number(bonusSum)) &&
                    state !== bonusSystemStates.POTENTIAL &&
                    state !== bonusSystemStates.EXPIRED_POTENTIAL
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
            name: t('web.personaloffice.bonuses.bonus.amount'),
            value: isShowBonusAmountText
              ? t('web.personaloffice.bonuses.bonus.amount.percent', [
                  percentOfDeposit || ''
                ])
              : `${percentOfDeposit}%`,
            isDisplay: Boolean(
              state === bonusSystemStates.POTENTIAL &&
                bonusAmountType === fundsBonusAmountType.PERCENT
            )
          },
          {
            key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
            name: t('web.personaloffice.bonuses.bonus.amount'),
            // delete after normalize refactor <Amount />
            value: `${bonusSum}${currency ? ` ${currency}` : ''}`,
            amount: Number(bonusSum),
            currency: currency || '',
            isDisplay: Boolean(
              bonusSum !== null && state === bonusSystemStates.POTENTIAL
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MIN_DEPOSIT,
            name: t('web.personaloffice.bonuses.potential.min.deposit'),
            // delete after normalize refactor <Amount />
            value: `${minDeposit} ${currency}`,
            amount: Number(minDeposit),
            currency,
            isDisplay: Boolean(state === bonusSystemStates.POTENTIAL),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MAX_DEPOSIT,
            name: t('web.personaloffice.bonuses.potential.max.deposit'),
            // delete after normalize refactor <Amount />
            value: `${maxDeposit} ${currency}`,
            amount: Number(maxDeposit),
            currency,
            isDisplay: Boolean(
              bonusType !== PWS_BONUS_TYPE &&
                maxDeposit &&
                state === bonusSystemStates.POTENTIAL &&
                !isShowMaxBonus
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MAX_BONUS,
            name: t('web.personaloffice.bonuses.potential.max.bonus'),
            // delete after normalize refactor <Amount />
            value: `${(Number(maxDeposit) * Number(percentOfDeposit)) / 100} ${currency}`,
            amount: (Number(maxDeposit) * Number(percentOfDeposit)) / 100,
            currency,
            isDisplay: Boolean(
              bonusType !== PWS_BONUS_TYPE &&
                state === bonusSystemStates.POTENTIAL &&
                maxDeposit &&
                percentOfDeposit &&
                isShowMaxBonus
            ),
            isBonusAmount: true
          },
          ...(isWagerAmountBeforeGameName
            ? [wagerAmountItem, gameNameItem]
            : [gameNameItem, wagerAmountItem]),
          {
            name: t('web.personaloffice.bonuses.required.wager'),
            // delete after normalize refactor <Amount />
            value: `${outputMaxTotal}${currency ? ` ${currency}` : ''}`,
            amount: Number(outputMaxTotal),
            currency: currency || '',
            isDisplay:
              bonusType === PWS_BONUS_TYPE
                ? [
                    bonusSystemStates.WAGERING,
                    bonusSystemStates.COMPLETED
                  ].includes(state)
                : Boolean(
                    Number(outputMaxTotal) > 0 &&
                      state !== bonusSystemStates.POTENTIAL &&
                      state !== bonusSystemStates.EXPIRED_POTENTIAL
                  ),
            isBonusAmount: true
          },
          {
            name: t('web.personaloffice.bonuses.free.spins'),
            value: String(freeSpinCount || ''),
            isDisplay: Boolean(
              isShowFreeSpinsCount &&
                [
                  bonusSystemStates.PROPOSED,
                  bonusSystemStates.POTENTIAL,
                  bonusSystemStates.SPINNING,
                  bonusSystemStates.EXPIRED_POTENTIAL,
                  bonusSystemStates.EXPIRED_PROPOSED,
                  bonusSystemStates.EXPIRED_WAGERING_PERIOD,
                  bonusSystemStates.EXPIRED_SPINNING,
                  bonusSystemStates.CANCELED_BY_PLAYER,
                  bonusSystemStates.CANCELED_BY_MANAGER
                ].includes(state)
            )
          },
          {
            name: t('web.personaloffice.bonuses.servises'),
            value: services || '',
            isDisplay: Boolean(
              isShowServices && services && bonusType !== PWS_BONUS_TYPE
            )
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('web.personalOffice.bonuses.expiredDate'),
            value: f
              .getDateTime({
                date: updatedAt || '',
                fromUTC: true,
                format: DATE_FORMATS_TYPES.EXPIRED_BONUS_DATE_FORMAT
              })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: [
              bonusSystemStates.EXPIRED_POTENTIAL,
              bonusSystemStates.EXPIRED_PROPOSED,
              bonusSystemStates.EXPIRED_WAGERING_PERIOD,
              bonusSystemStates.EXPIRED_SPINNING
            ].includes(state),
            isAlwaysWithoutOpacity: true
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('bonuses.details.completed'),
            value: f
              .getDateTime({
                date: updatedAt || '',
                fromUTC: true,
                format: DATE_FORMATS_TYPES.EXPIRED_BONUS_DATE_FORMAT
              })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: Boolean(state === bonusSystemStates.COMPLETED),
            isAlwaysWithoutOpacity: true
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('bonuses.details.canceled'),
            value: f
              .getDateTime({
                date: updatedAt || '',
                fromUTC: true,
                format: DATE_FORMATS_TYPES.EXPIRED_BONUS_DATE_FORMAT
              })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: Boolean(state === bonusSystemStates.CANCELED_BY_PLAYER),
            isAlwaysWithoutOpacity: true
          }
        ]
  );
};

export const normalizeBsBonusDetails = ({
  bonusData,
  userData,
  t,
  f,
  isShowServices,
  isShowMaxBonus,
  isShowBonusAmountText = true,
  isShowFreeSpinsCount = false,
  isWagerAmountBeforeGameName = false,
  isShowWagerWithZeroTotal = false,
  pwsAdditionalWagerStates = [],
  getCustomBonusDetailsList
}: {
  bonusData: NormalizedBsBonusType;
  userData: UserDataType;
  t: TFunction;
  f: FFunction;
  isShowServices: boolean;
  isShowMaxBonus?: boolean;
  isShowBonusAmountText?: boolean;
  isShowFreeSpinsCount?: boolean;
  isWagerAmountBeforeGameName?: boolean;
  isShowWagerWithZeroTotal?: boolean;
  pwsAdditionalWagerStates?: BonusSystemStateKeys[];
  getCustomBonusDetailsList?: (
    bonusData: NormalizedBsBonusType
  ) => ExtendedBonusDetail[];
}): DoubleNormalizedBsBonusType => {
  const {
    state,
    outputMaxTotal,
    maxActivationTime,
    bonusType,
    outputBetTotal
  } = bonusData;

  const { userBalance, wallets = [], feWallets } = userData;
  const isBonusSystemProposed = state === bonusSystemStates.PROPOSED;
  const isBonusSystemPotential = state === bonusSystemStates.POTENTIAL;
  const isBonusSpinning = state === bonusSystemStates.SPINNING;
  const isShowWagerButton = state === bonusSystemStates.WAGERING;

  const isNoWallet = feWallets
    ? !feWallets.length
    : wallets.length === 0 && userBalance <= 0;

  const splitBonusData = detectSplitBsBonus(bonusData.campaignName);

  return {
    ...bonusData,
    bonusImageType: 'bonussystem',
    isShowWagerButton,
    isBonusSystemProposed,
    isBonusSystemPotential,
    isShowButton:
      isBonusSystemProposed ||
      isBonusSystemPotential ||
      isShowWagerButton ||
      isBonusSpinning,
    isNoWallet,
    isBonusSpinning,
    buttonType: (() => {
      if (isNoWallet || isBonusSystemPotential) {
        return 'deposit';
      }
      if (isBonusSystemProposed) {
        return 'start';
      }
      if (isShowWagerButton) {
        return 'wager';
      }
      if (isBonusSpinning) {
        return 'play';
      }
      return '';
    })(),
    isWagerEnabled:
      (Number(outputMaxTotal) > 0 || isShowWagerWithZeroTotal) &&
      [
        bonusSystemStates.WAGERING,
        bonusSystemStates.COMPLETED,
        ...(bonusType === PWS_BONUS_TYPE
          ? pwsAdditionalWagerStates
          : [
              bonusSystemStates.CANCELED_BY_PLAYER,
              bonusSystemStates.EXPIRED_WAGERING_PERIOD,
              bonusSystemStates.EXPIRED_PROPOSED
            ])
      ].includes(state),
    progressBarStatus: getProgressBarStatus({
      state,
      outputBetTotal,
      isShowWagerWithZeroTotal
    }),
    isCountdownTimerEnabled: [
      bonusSystemStates.POTENTIAL,
      bonusSystemStates.PROPOSED,
      bonusSystemStates.WAGERING,
      bonusSystemStates.SPINNING
    ].includes(state),
    countdownTimerTitle: getTimerTitle({
      state,
      t
    }),
    isBsBonus: true, // identify as bonus from Bonus System,
    ...(splitBonusData?.isSplitBsBonus && {
      isSplitBsBonus: splitBonusData?.isSplitBsBonus,
      splitBonusFreeSpinsCount: splitBonusData?.freeSpinsCount,
      splitBonusTranslationKey: splitBonusData?.translationKey
    }),
    expireTime: {
      ...maxActivationTime,
      ms: (maxActivationTime?.sec || 0) * 1000
    },
    bonusDetailsList: getBonusDetailsList({
      bonusData,
      f,
      t,
      isShowServices,
      isShowMaxBonus,
      isShowBonusAmountText,
      isShowFreeSpinsCount,
      isWagerAmountBeforeGameName,
      getCustomBonusDetailsList
    })
  };
};
