import { useThemeComponents } from '@namespace/themes';

export const BonusesConvertationWrapper = () => {
  const {
    BonusesConvertationWrapper: PartnerBonusesConvertationWrapper
  }: { BonusesConvertationWrapper?: React.ComponentType | null } =
    useThemeComponents();

  return PartnerBonusesConvertationWrapper ? (
    <PartnerBonusesConvertationWrapper />
  ) : null;
};
