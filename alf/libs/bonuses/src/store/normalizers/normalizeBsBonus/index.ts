import { find, pipe, propOr } from 'ramda';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BONUSES_TYPES_FOR_IMAGES,
  bonusSystemStates,
  PREWAGER_BONUS_TYPE
} from '../../../constants';
import {
  BonusTemplateType,
  BsBonusType,
  NormalizedBsBonusType
} from '../../../types';

export const normalizeBsBonus = (
  bonus: BsBonusType,
  currency: string,
  bonusTmpl?: BonusTemplateType,
  formattedCurrency?: string
) => {
  const {
    campaignId: bonusTemplateId,
    campaignName,
    status,
    type: types,
    wageredAmount,
    amountForWager,
    bonusAmount,
    activationExpiredAtTimestamp,
    wageringExpiredAtTimestamp,
    triggerSettings,
    bonusType,
    currency: currencyData
  } = bonus;

  const actualBonusCurrency = currencyData.currency || currency;

  const { currencies = [] } = triggerSettings || {};
  const triggerCurrency = currencies.find(
    ({ currency: c }) => c === actualBonusCurrency
  );

  return {
    ...bonus,
    typeCheckingBonusType: 'bs' as const,
    bonusModelId: bonusTemplateId,
    bonusName: campaignName,
    bonusSum: bonusAmount,
    currency: actualBonusCurrency,
    currencyData: {
      ...currencyData,
      formattedCurrency: formattedCurrency || actualBonusCurrency
    },
    outputBetTotal: wageredAmount,
    outputMaxTotal: amountForWager,
    state: status,
    services: Array.isArray(types)
      ? types
          .map((type) => type.charAt(0).toUpperCase() + type.slice(1))
          .join(' + ')
      : '',
    ...([
      bonusSystemStates.POTENTIAL,
      bonusSystemStates.PROPOSED,
      bonusSystemStates.WAGERING,
      bonusSystemStates.SPINNING
    ].includes(status) && {
      maxActivationTime: {
        sec:
          status === bonusSystemStates.PROPOSED ||
          status === bonusSystemStates.POTENTIAL ||
          status === bonusSystemStates.SPINNING
            ? activationExpiredAtTimestamp
            : wageringExpiredAtTimestamp
      }
    }),
    isBsBonus: true, // identify as bonus from Bonus System,
    triggerSettings: triggerSettings
      ? {
          currency: triggerCurrency,
          ...triggerSettings
        }
      : null,
    bonusContentId: pipe(
      propOr<BonusTemplateType[]>([], 'bonusStatesDescriptions'),
      find((item: BonusTemplateType) => item.state === status),
      (item) => item?.snippetId ?? ''
    )(bonusTmpl),
    bonusContent: pipe(
      propOr<BonusTemplateType[]>([], 'bonusStatesDescriptions'),
      find((item: BonusTemplateType) => item.state === status),
      (item) => item?.content ?? ''
    )(bonusTmpl),
    imageColorAccent:
      bonusType === PREWAGER_BONUS_TYPE
        ? ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWB_BONUS]
        : ACCENT_COLOR_TYPE_BY_BONUS[BONUSES_TYPES_FOR_IMAGES.BS_PWS_BONUS]
  } as NormalizedBsBonusType;
};
