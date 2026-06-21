import {
  type NormalizedBsBonusType,
  type NormalizedBsWagerBonusType,
  type NormalizedCrmFreeSpinBonusType,
  type NormalizedCrmFundsBonusType,
  type NormalizedCrmRiskFreeBonusType,
  type NormalizedJackpotBonusType
} from '@namespace/bonuses';
import { getBonusType } from '../../libs/bonuses/utils/getBonusType';

export const getBonusIcon = ({
  bonus
}: {
  bonus: (
    | NormalizedBsBonusType
    | NormalizedBsWagerBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmFundsBonusType
    | NormalizedCrmRiskFreeBonusType
    | NormalizedJackpotBonusType
  ) & {
    imageUrl?: string;
  };
}) => {
  if (bonus.imageUrl) {
    return bonus.imageUrl;
  }

  const baseUrl = '/minio/bonuses/icons';

  if (
    (bonus as NormalizedCrmFundsBonusType).typeCheckingBonusType === 'crm_funds'
  ) {
    return `${baseUrl}/cashback.png`;
  }

  if (getBonusType(bonus) === 'sports') {
    return `${baseUrl}/sports.png`;
  }

  if (
    (bonus as NormalizedCrmFreeSpinBonusType).type === 'freespin' ||
    (bonus as NormalizedCrmFreeSpinBonusType).typeCheckingBonusType ===
      'crm_free_spins'
  ) {
    return `${baseUrl}/freespin.png`;
  }

  return `${baseUrl}/bs.png`;
};
