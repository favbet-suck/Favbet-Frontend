import { BONUS_TYPE } from '../../constants';
import { useBffBonusesData, useIsBsWagerBonusActive } from '../../store';
import {
  BsBonusType,
  CrmFreeSpinBonusType,
  CrmFundsBonusType,
  CrmRiskFreeBonusType
} from '../../types';
import { BsBonusCard } from '../BsBonusCard';
import { FreeSpinBonusCard } from '../FreeSpinBonusCard';
import { FundsBonusCard } from '../FundsBonusCard';
import { RiskFreeBonusCard } from '../RiskFreeBonusCard';

const componentsMapByBonusType = {
  [BONUS_TYPE.BS_PWB]: BsBonusCard,
  [BONUS_TYPE.BS_PWS]: BsBonusCard,
  [BONUS_TYPE.BS_FS]: BsBonusCard,
  [BONUS_TYPE.CRM_FUNDS]: FundsBonusCard,
  [BONUS_TYPE.CRM_CASHBACK]: FundsBonusCard,
  [BONUS_TYPE.CRM_RISK_FREE]: RiskFreeBonusCard,
  [BONUS_TYPE.CRM_FREE_SPINS]: FreeSpinBonusCard
};

export const BonusCardByType = ({
  bonusId,
  onAccept,
  onWagerAccept
}: {
  bonusId: number;
  onAccept?: () => void;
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

  // TODO: Should be removed after NWS bonus merge !
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  if (!fullBonusType || fullBonusType === 'bs_nws') {
    return null;
  }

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
