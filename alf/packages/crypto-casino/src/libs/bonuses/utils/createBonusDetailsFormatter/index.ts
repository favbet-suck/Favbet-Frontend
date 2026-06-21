import { isUndefined } from 'lodash-es';
import {
  BONUS_DETAILS_KEYS,
  BonusSystemStateKeys,
  bonusSystemStates,
  CrmFundsBonusType,
  fundsBonusAmountType,
  fundsStates,
  getOutputBetType,
  NormalizedBsBonusType,
  PWS_BONUS_TYPE,
  PWS_STATUSES_TO_DISPLAY_AMOUNT
} from '@namespace/bonuses';
import { FFunction, TFunction } from '@namespace/i18n';
import {
  FREE_SPINS_PWS_STATES,
  GAME_PWS_STATES,
  PWS_WAGER_IN_LINE_STATES
} from '../../constants';

type GetCustomBonusDetailsListProps = {
  t: TFunction;
  f: FFunction;
  isShowMaxBonus: boolean;
  isShowServices: boolean;
};

export const createBonusDetailsFormatter =
  (
    t: TFunction,
    f: FFunction,
    { isShowMaxBonus, isShowServices }: GetCustomBonusDetailsListProps
  ) =>
  (bonusData: NormalizedBsBonusType | CrmFundsBonusType) => {
    const {
      bonusSum,
      currency,
      state,
      outputMaxTotal,
      maxActivationTime,
      typeCheckingBonusType,
      freeSpinCount,
      triggeredCurrency,
      status
    } = bonusData;
    const isBsBonusType = typeCheckingBonusType !== 'crm_funds';
    const isCompletedBonus = status === bonusSystemStates.COMPLETED;

    const currencyWithPreposition =
      isCompletedBonus && triggeredCurrency && currency !== triggeredCurrency
        ? `${currency} ${t('web.personaloffice.bonuses.bonus.currency.preposition')} ${triggeredCurrency}`
        : currency || '';

    const {
      triggerSettings,
      services,
      wagerMultiplier,
      gameName,
      updatedAt,
      bonusType
    } = isBsBonusType ? bonusData : {};

    const {
      limitCalcPercent,
      bonusMaxSum,
      bonusMinSum,
      incomeDepositMin,
      isCashback,
      outputBetType
    } = !isBsBonusType ? bonusData : {};

    const {
      bonusAmountType,
      currency: triggerCurrency,
      percentOfDeposit
    } = triggerSettings || {};
    const { minDeposit, maxDeposit } = triggerCurrency || {};

    const DATE_FORMATS_TYPES = f.getFormats();

    const displayBonusAmountPWS =
      typeCheckingBonusType === 'bs' &&
      bonusSum !== null &&
      PWS_STATUSES_TO_DISPLAY_AMOUNT.includes(state);

    return [
      {
        key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
        name: t('web.personaloffice.bonuses.bonus.amount'),
        value: `${bonusSum}${currency ? ` ${currency}` : ''}`,
        amount: Number(bonusSum),
        currency: currencyWithPreposition,
        isDisplay: Boolean(
          bonusType === PWS_BONUS_TYPE
            ? displayBonusAmountPWS
            : !(bonusSum === null || bonusSum === undefined)
        )
      },
      {
        key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
        name: t('web.personaloffice.bonuses.bonus.amount'),
        value: t('web.personaloffice.bonuses.bonus.amount.percent', [
          percentOfDeposit || ''
        ]),
        isDisplay: Boolean(
          bonusType === PWS_BONUS_TYPE
            ? displayBonusAmountPWS &&
                bonusAmountType === fundsBonusAmountType.PERCENT
            : percentOfDeposit &&
                bonusAmountType === fundsBonusAmountType.PERCENT
        )
      },
      {
        key: BONUS_DETAILS_KEYS.GAME,
        name: t('web.personaloffice.bonuses.game'),
        value: gameName || '',
        isDisplay:
          bonusType === PWS_BONUS_TYPE &&
          typeCheckingBonusType === 'bs' &&
          GAME_PWS_STATES.includes(state)
      },
      {
        key: BONUS_DETAILS_KEYS.MIN_DEPOSIT,
        name: t('web.personaloffice.bonuses.potential.min.deposit'),
        value: `${minDeposit} ${currency}`,
        amount: Number(minDeposit),
        currency,
        isDisplay: Boolean(state === bonusSystemStates.POTENTIAL)
      },
      {
        key: BONUS_DETAILS_KEYS.MAX_DEPOSIT,
        name: t('web.personaloffice.bonuses.potential.max.deposit'),
        value: `${maxDeposit} ${currency}`,
        amount: Number(maxDeposit),
        currency,
        isDisplay: Boolean(
          bonusType !== PWS_BONUS_TYPE &&
            maxDeposit &&
            state === bonusSystemStates.POTENTIAL &&
            !isShowMaxBonus
        )
      },
      {
        key: BONUS_DETAILS_KEYS.MAX_BONUS,
        name: t('web.personaloffice.bonuses.potential.max.bonus'),
        value: `${(Number(maxDeposit) * Number(percentOfDeposit)) / 100} ${currency}`,
        amount: (Number(maxDeposit) * Number(percentOfDeposit)) / 100,
        currency,
        isDisplay: Boolean(
          bonusType !== PWS_BONUS_TYPE &&
            maxDeposit &&
            percentOfDeposit &&
            isShowMaxBonus &&
            state === bonusSystemStates.POTENTIAL
        )
      },
      {
        key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
        name: t('web.personalOffice.bonuses.wagerAmount'),
        value: `x${wagerMultiplier}`,
        isDisplay: Boolean(Number(wagerMultiplier) > 0),
        showInLine:
          bonusType === PWS_BONUS_TYPE &&
          PWS_WAGER_IN_LINE_STATES.includes(state as BonusSystemStateKeys)
      },
      {
        name: t('web.personaloffice.bonuses.required.wager'),
        value: `${outputMaxTotal}${currency ? ` ${currency}` : ''}`,
        amount: Number(outputMaxTotal),
        currency: currencyWithPreposition,
        isDisplay:
          bonusType === PWS_BONUS_TYPE && typeCheckingBonusType === 'bs'
            ? [
                bonusSystemStates.SPINNING,
                bonusSystemStates.WAGERING,
                bonusSystemStates.COMPLETED
              ].includes(state) && Number(outputMaxTotal) > 0
            : Boolean(
                Number(outputMaxTotal) > 0 &&
                  state !== bonusSystemStates.POTENTIAL
              )
      },
      {
        key: BONUS_DETAILS_KEYS.FREE_SPINS,
        name: t('web.personaloffice.bonuses.free.spins'),
        value: `${String(freeSpinCount)} ${t('web.personaloffice.bonuses.freespins.count')}`,
        isDisplay: Boolean(
          bonusType === PWS_BONUS_TYPE &&
            typeCheckingBonusType === 'bs' &&
            FREE_SPINS_PWS_STATES.includes(state)
        )
      },
      {
        key: BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
        name: t('web.personaloffice.bonuses.min.deposit.activate'),
        value: isUndefined(incomeDepositMin)
          ? undefined
          : `${incomeDepositMin}${currency ? ` ${currency}` : ''}`,
        amount: isUndefined(incomeDepositMin)
          ? undefined
          : Number(incomeDepositMin),
        currency: currency || '',
        isDisplay: Boolean(
          isCashback &&
            (state === fundsStates.BONUS_POTENCIAL ||
              state === fundsStates.BONUS_INCOME_NOT_ACHIEVED ||
              state === fundsStates.BONUS_OUTPUT_NOT_ACHIEVED ||
              state === fundsStates.BONUS_WASNOT_ACTIVATED ||
              state === bonusSystemStates.POTENTIAL)
        )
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
        value: `${bonusSum} ${currency}`,
        amount: Number(bonusSum),
        currency,
        isDisplay: Boolean(isCashback && state === fundsStates.BONUS_ACTVATED)
      },
      {
        key: BONUS_DETAILS_KEYS.CASHBACK_AMOUNT,
        name: t('web.personaloffice.bonuses.cashback.amount'),
        value: `${bonusSum} ${currency}`,
        amount: Number(bonusSum),
        currency,
        isDisplay: Boolean(isCashback && state === fundsStates.BONUS_RELEASED)
      },
      {
        key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
        name: t('web.personaloffice.bonuses.min.cashback.amount'),
        value: isUndefined(bonusMinSum)
          ? undefined
          : `${bonusMinSum}${currency ? ` ${currency}` : ''}`,
        amount: isUndefined(bonusMinSum) ? undefined : Number(bonusMinSum),
        currency: currency || '',
        isDisplay: Boolean(
          isCashback &&
            state !== fundsStates.BONUS_ACTVATED &&
            state !== fundsStates.BONUS_RELEASED
        )
      },
      {
        key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
        name: t('web.personaloffice.bonuses.max.cashback.amount'),
        value: isUndefined(bonusMaxSum)
          ? undefined
          : `${bonusMaxSum}${currency ? ` ${currency}` : ''}`,
        amount: isUndefined(bonusMaxSum) ? undefined : Number(bonusMaxSum),
        currency: currency || '',
        isDisplay: Boolean(
          isCashback &&
            state !== fundsStates.BONUS_ACTVATED &&
            state !== fundsStates.BONUS_RELEASED
        )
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
        name: t('web.personaloffice.bonuses.servises'),
        value: services || '',
        isDisplay: Boolean(
          isShowServices && services && bonusType !== PWS_BONUS_TYPE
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
        name: t('web.personaloffice.bonuses.complited'),
        value: f
          .getDateTime({ date: (maxActivationTime?.sec || 0) * 1000 })
          ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT),
        isDisplay: Boolean(state === fundsStates.BONUS_RELEASED)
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
        isDisplay: Boolean(
          isBsBonusType &&
            [
              bonusSystemStates.EXPIRED_POTENTIAL,
              bonusSystemStates.EXPIRED_PROPOSED,
              bonusSystemStates.EXPIRED_WAGERING_PERIOD,
              bonusSystemStates.EXPIRED_SPINNING
            ].includes(state)
        ),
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
    ];
  };
