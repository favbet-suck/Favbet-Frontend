import {
  BONUS_TYPE,
  useBffBonusesData,
  useIsBsWagerBonusActive
} from '@namespace/bonuses';
import {
  BsBonusType,
  CrmFreeSpinBonusType,
  CrmFundsBonusType,
  CrmRiskFreeBonusType
} from '@namespace/bonuses/src/types';
import type { FormFactor, FreeSpinBonusType } from '../../types';
import BsBonusCard from '../BsBonusCard';
import FreeSpinBonusCard from '../FreeSpinBonusCard';
import FundsBonusCard from '../FundsBonusCard';
import PwsBonusCard from '../PwsBonusCard';

const componentsMapByBonusType = {
  [BONUS_TYPE.BS_PWB]: BsBonusCard,
  [BONUS_TYPE.BS_PWS]: PwsBonusCard,
  [BONUS_TYPE.BS_FS]: BsBonusCard,
  [BONUS_TYPE.CRM_FUNDS]: FundsBonusCard,
  [BONUS_TYPE.CRM_FREE_SPINS]: FreeSpinBonusCard
};

export const BonusCardByTypeBff = ({
  bonusId,
  onAccept,
  onWagerAccept
}: {
  bonusId: number;
  onAccept?:
    | (() => void)
    | ((bonus: FreeSpinBonusType, platform: FormFactor) => void);
  onWagerAccept?: () => void;
}) => {
  const isBsWagerActive = useIsBsWagerBonusActive();
  const bffBonusesData = useBffBonusesData<
    | CrmFundsBonusType
    | CrmFreeSpinBonusType
    | CrmRiskFreeBonusType
    | BsBonusType
  >();
  const { fullBonusType } = bffBonusesData[bonusId] || {};

  if (!fullBonusType) {
    return null;
  }

  // @ts-expect-error: TODO: fix this
  const CardComponent = componentsMapByBonusType[fullBonusType];

  return (
    <CardComponent
      bonusId={bonusId}
      onAccept={onAccept}
      onWagerAccept={onWagerAccept}
      isThereActiveBonus={isBsWagerActive}
    />
  );
};
