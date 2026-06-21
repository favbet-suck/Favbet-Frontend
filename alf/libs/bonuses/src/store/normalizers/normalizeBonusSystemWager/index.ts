import { BsWagerBonusType, NormalizedBsWagerBonusType } from '../../../types';
import { detectSplitBsBonus } from '../../../utils/detectSplitBsBonus';

export const normalizeBonusSystemWager = ({
  wageredPercent,
  wageredAmount,
  amountForWager,
  campaignId,
  campaignName,
  currency,
  maxBonusAmount,
  state
}: Omit<
  BsWagerBonusType,
  'bonusId' | 'campaignUserId' | 'contentTemplate'
>): NormalizedBsWagerBonusType => {
  const splitBonusData = detectSplitBsBonus(campaignName);

  return {
    name: campaignName,
    campaignId,
    outputMaxTotal: amountForWager,
    outputBetTotal: wageredAmount,
    wageredPercent,
    bonusCurrency: currency,
    maxBonusAmount,
    status: state,
    ...(splitBonusData?.isSplitBsBonus
      ? {
          isSplitBsBonus: splitBonusData?.isSplitBsBonus,
          splitBonusFreeSpinsCount: splitBonusData?.freeSpinsCount,
          splitBonusTranslationKey: splitBonusData?.translationKey
        }
      : {
          isSplitBsBonus: false
        })
  };
};
