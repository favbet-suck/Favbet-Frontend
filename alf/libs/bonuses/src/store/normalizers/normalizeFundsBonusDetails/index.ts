import { isNil } from 'lodash-es';
import { FFunction, TFunction } from '@namespace/i18n';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  acceptModeType,
  BONUS_DETAILS_KEYS,
  BONUSES_TYPES_FOR_IMAGES,
  fundsStates,
  progressBarStates
} from '../../../constants';
import {
  BonusDetailItem,
  CrmFundsBonusType,
  NormalizedCrmFundsBonusType,
  UserDataType
} from '../../../types';
import getOutputBetType from '../../../utils/getOutputBetType';
import prepareBonusDetailsList, {
  type ExtendedBonusDetail
} from '../../../utils/prepareBonusDetailsList';

const getTimerTitle = ({
  state,
  isCashback,
  outputMaxTotal,
  t
}: {
  state: number;
  isCashback?: boolean;
  outputMaxTotal: number | null;
  t: TFunction;
}) => {
  if (state === fundsStates.BONUS_POTENCIAL) {
    return t('web.personaloffice.bonuses.timer.time.to.deposit');
  }

  if (state === fundsStates.BONUS_PROPOSED && isCashback) {
    return t('web.personaloffice.bonuses.timer.time.to.start');
  }

  if (
    Number(outputMaxTotal) > 0 &&
    [fundsStates.BONUS_WAGERING, fundsStates.BONUS_PROPOSED].includes(state)
  ) {
    return t('web.personaloffice.bonuses.timer.hurry.up.to.wager');
  }

  if (state === fundsStates.BONUS_WAGERING && isCashback) {
    return t('web.personaloffice.bonuses.cbb.timer.wagering');
  }

  if (state === fundsStates.BONUS_WAGERING) {
    return t('bonuses.countdownTimer.timeForActivity');
  }

  if (state === fundsStates.BONUS_ACTVATED && isCashback) {
    return t('web.personaloffice.bonuses.timer.time.to.accepts');
  }

  return '';
};

const getProgressBarStatus = ({
  state,
  outputBetTotal
}: {
  state: number;
  outputBetTotal: number | null;
}) => {
  if (state === fundsStates.BONUS_WAGERING) {
    return progressBarStates.ACTIVE;
  }
  if (outputBetTotal === 0 && state === fundsStates.BONUS_PROPOSED) {
    return progressBarStates.NOT_ACTIVE;
  }
  if (
    Number(outputBetTotal) > 0 &&
    [fundsStates.BONUS_PROPOSED].includes(state)
  ) {
    return progressBarStates.DISABLED;
  }
  if (
    [
      fundsStates.BONUS_INCOME_NOT_ACHIEVED,
      fundsStates.BONUS_OUTPUT_NOT_ACHIEVED,
      fundsStates.BONUS_WASNOT_ACTIVATED
    ].includes(state)
  ) {
    return progressBarStates.EXPIRED;
  }

  return '';
};

const getBonusDetailsList = ({
  bonusData,
  t,
  f,
  isShowServices,
  getCustomBonusDetailsList
}: {
  bonusData: CrmFundsBonusType;
  t: TFunction;
  f: FFunction;
  isShowServices: boolean;
  getCustomBonusDetailsList?: (
    bonusData: CrmFundsBonusType
  ) => ExtendedBonusDetail[];
}): BonusDetailItem[] => {
  const {
    bonusSum,
    currency,
    state,
    maxActivationTime,
    limitCalcPercent,
    bonusMaxSum,
    bonusMinSum,
    incomeDepositMin,
    isCashback,
    outputBetType,
    outputMaxTotal
  } = bonusData;

  const DATE_FORMATS_TYPES = f.getFormats();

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
            isDisplay:
              !isNil(bonusSum) &&
              Number.isFinite(Number(bonusSum)) &&
              !isCashback,
            isBonusAmount: true
          },
          {
            name: t('web.personaloffice.bonuses.required.wager'),
            value: `${outputMaxTotal}${currency ? ` ${currency}` : ''}`,
            isDisplay: Number(outputMaxTotal) > 0,
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
            name: t('web.personaloffice.bonuses.min.deposit.activate'),
            // delete after normalize refactor <Amount />
            value: `${incomeDepositMin}${currency ? ` ${currency}` : ''}`,
            amount: isNil(incomeDepositMin)
              ? undefined
              : Number(incomeDepositMin),
            currency: currency || '',
            isDisplay: Boolean(
              isCashback &&
                (state === fundsStates.BONUS_POTENCIAL ||
                  state === fundsStates.BONUS_INCOME_NOT_ACHIEVED ||
                  state === fundsStates.BONUS_OUTPUT_NOT_ACHIEVED ||
                  state === fundsStates.BONUS_WASNOT_ACTIVATED)
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.CASHBACK,
            name: t('web.personaloffice.bonuses.cashback.interest'),
            value: `${limitCalcPercent}%`,
            isDisplay: Boolean(
              isCashback &&
                state !== fundsStates.BONUS_ACTVATED &&
                state !== fundsStates.BONUS_RELEASED
            )
          },
          {
            key: BONUS_DETAILS_KEYS.CASHBACK_AVAILABLE,
            name: t('web.personaloffice.bonuses.cbb.available.cashback'),
            // delete after normalize refactor <Amount />
            value: `${bonusSum} ${currency}`,
            amount: Number(bonusSum),
            currency,
            isDisplay: Boolean(
              isCashback && state === fundsStates.BONUS_ACTVATED
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.CASHBACK_AMOUNT,
            name: t('web.personaloffice.bonuses.cashback.amount'),
            // delete after normalize refactor <Amount />
            value: `${bonusSum} ${currency}`,
            amount: Number(bonusSum),
            currency,
            isDisplay: Boolean(
              isCashback && state === fundsStates.BONUS_RELEASED
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
            name: t('web.personaloffice.bonuses.min.cashback.amount'),
            // delete after normalize refactor <Amount />
            value: `${bonusMinSum}${currency ? ` ${currency}` : ''}`,
            amount: isNil(bonusMinSum) ? undefined : Number(bonusMinSum),
            currency: currency || '',
            isDisplay: Boolean(
              isCashback &&
                state !== fundsStates.BONUS_ACTVATED &&
                state !== fundsStates.BONUS_RELEASED
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
            name: t('web.personaloffice.bonuses.max.cashback.amount'),
            // delete after normalize refactor <Amount />
            value: `${bonusMaxSum}${currency ? ` ${currency}` : ''}`,
            amount: isNil(bonusMaxSum) ? undefined : Number(bonusMaxSum),
            currency: currency || '',
            isDisplay: Boolean(
              isCashback &&
                state !== fundsStates.BONUS_ACTVATED &&
                state !== fundsStates.BONUS_RELEASED
            ),
            isBonusAmount: true
          },
          {
            key: BONUS_DETAILS_KEYS.SERVICES,
            name: t('web.personaloffice.bonuses.servises'),
            value:
              t(
                `web.personaloffice.bonuses.bet.type.${getOutputBetType(outputBetType)}`
              ) || '',
            isDisplay: Boolean(
              isCashback &&
                isShowServices &&
                state !== fundsStates.BONUS_ACTVATED &&
                state !== fundsStates.BONUS_RELEASED
            )
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('web.personaloffice.bonuses.expired.date'),
            value: f
              .getDateTime({ date: (maxActivationTime?.sec || 0) * 1000 })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: Boolean(
              state === fundsStates.BONUS_INCOME_NOT_ACHIEVED ||
                state === fundsStates.BONUS_OUTPUT_NOT_ACHIEVED ||
                state === fundsStates.BONUS_WASNOT_ACTIVATED
            )
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('web.personaloffice.bonuses.expiry.date'),
            value: f
              .getDateTime({ date: (maxActivationTime?.sec || 0) * 1000 })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: Boolean(
              !isCashback && state === fundsStates.BONUS_ACTVATED
            )
          },
          {
            key: BONUS_DETAILS_KEYS.DATE,
            name: t('web.personaloffice.bonuses.complited'),
            value: f
              .getDateTime({ date: (maxActivationTime?.sec || 0) * 1000 })
              ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
            isDisplay: Boolean(state === fundsStates.BONUS_RELEASED)
          }
        ]
  );
};

export const normalizeFundsBonusDetails = ({
  bonusData,
  userData,
  t,
  f,
  isShowServices,
  getCustomBonusDetailsList
}: {
  bonusData: CrmFundsBonusType;
  userData: UserDataType;
  t: TFunction;
  f: FFunction;
  isShowServices: boolean;
  getCustomBonusDetailsList?: (
    bonusData: CrmFundsBonusType
  ) => ExtendedBonusDetail[];
}): NormalizedCrmFundsBonusType => {
  const {
    state,
    outputBetTotal,
    outputMaxTotal,
    maxActivationTime,
    isCashback,
    acceptMode
  } = bonusData;

  const { userBalance, wallets = [], feWallets } = userData;

  const cashbackBonusType = isCashback ? 'cashback' : 'funds';

  const isCanAccept = acceptModeType.ACCEPT.includes(acceptMode);
  const isPotential = state === fundsStates.BONUS_POTENCIAL;
  const isWagerAvailable = acceptModeType.WAGER.includes(acceptMode);

  const isShowWagerButton =
    state === fundsStates.BONUS_WAGERING &&
    !isCashback &&
    Number(outputMaxTotal) > 0;

  const isNoWallet = feWallets
    ? !feWallets.length
    : wallets.length === 0 &&
      userBalance <= 0 &&
      !isWagerAvailable &&
      !isCanAccept;

  return {
    ...bonusData,
    bonusImageType: cashbackBonusType,
    isShowWagerButton,
    isActivation: state === fundsStates.PROPOSED_ACCEPT_REQUEST_BY_GAMER,
    isPotential,
    isWagerAvailable,
    isCanAccept,
    isShowButton:
      isCanAccept || isPotential || isWagerAvailable || isShowWagerButton,
    isNoWallet,
    buttonType: (() => {
      if (isPotential || isNoWallet) {
        return 'deposit';
      }
      if (isWagerAvailable) {
        return outputBetTotal === 0 ? 'start' : 'resume';
      }
      if (isCanAccept) {
        return 'accept';
      }
      if (isShowWagerButton) {
        return 'wager';
      }
      return '';
    })(),
    isWagerEnabled:
      Number(outputMaxTotal) > 0 &&
      [
        fundsStates.BONUS_WAGERING,
        fundsStates.BONUS_PROPOSED,
        fundsStates.BONUS_INCOME_NOT_ACHIEVED,
        fundsStates.BONUS_OUTPUT_NOT_ACHIEVED,
        fundsStates.BONUS_WASNOT_ACTIVATED
      ].includes(state),
    progressBarStatus: getProgressBarStatus({
      state,
      outputBetTotal
    }),
    isCountdownTimerEnabled:
      state === fundsStates.BONUS_POTENCIAL ||
      state === fundsStates.BONUS_WAGERING ||
      (state === fundsStates.BONUS_PROPOSED && Number(outputMaxTotal) > 0) ||
      ([
        fundsStates.BONUS_PROPOSED,
        fundsStates.BONUS_WAGERING,
        fundsStates.BONUS_ACTVATED
      ].includes(state) &&
        isCashback),
    countdownTimerTitle: getTimerTitle({
      state,
      isCashback,
      outputMaxTotal,
      t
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
      getCustomBonusDetailsList
    }),
    imageColorAccent:
      ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.CRM_FUNDS_BONUS]
  };
};
