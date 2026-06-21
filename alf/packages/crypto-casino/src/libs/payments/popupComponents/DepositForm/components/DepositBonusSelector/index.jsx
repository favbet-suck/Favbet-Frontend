import { BonusSelector } from '../../../../../../components/BonusSelector';
import { WheelBonusOffer } from '../../../../components/DepositForm/components/WheelBonusOffer';

export const DepositBonusSelector = ({
  normalizedBsBonuses,
  normalizedCashbackBonuses,
  normalizedFreeSpinBonuses,
  selectedDepositCurrency,
  activeBonusSystemBonusId,
  onChange,
  isWheelEligible,
  hasPotentialBonuses
}) => {
  if (hasPotentialBonuses) {
    return (
      <BonusSelector
        normalizedBsBonuses={normalizedBsBonuses}
        normalizedCashbackBonuses={normalizedCashbackBonuses}
        normalizedFreeSpinBonuses={normalizedFreeSpinBonuses}
        activeBonusSystemBonusId={activeBonusSystemBonusId}
        selectedDepositCurrency={selectedDepositCurrency}
        handleBonusClick={onChange}
      />
    );
  }

  if (isWheelEligible) {
    return <WheelBonusOffer />;
  }

  return null;
};
