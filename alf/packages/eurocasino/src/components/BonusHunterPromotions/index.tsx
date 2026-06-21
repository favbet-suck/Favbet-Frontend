import { PROMO_TYPES } from '@namespace/promotions';
import { BonusHunterErrorScreen } from '../BonusHunterErrorScreen';

const promoTypeToTranslationRoot = {
  [PROMO_TYPES.promotion]: `web.promo.blocked`,
  [PROMO_TYPES.tournament]: 'web.tournaments.blocked'
};

const promoTypeToTitleKey = {
  [PROMO_TYPES.promotion]: 'web.promotions.customTitle',
  [PROMO_TYPES.tournament]: 'web.tournaments.lobby.title'
};

// for now we only support promotion and tournament
type PartnerPromoType =
  | typeof PROMO_TYPES.promotion
  | typeof PROMO_TYPES.tournament;

type BonusHunterPromotionsProps = {
  activePromoType: PartnerPromoType;
};

export const BonusHunterPromotions = ({
  activePromoType
}: BonusHunterPromotionsProps) => {
  return (
    <BonusHunterErrorScreen
      textMobileHeader={promoTypeToTitleKey[activePromoType]}
      textMain1={`${promoTypeToTranslationRoot[activePromoType]}.1`}
      textMain2={`${promoTypeToTranslationRoot[activePromoType]}.2`}
      textMain3={`${promoTypeToTranslationRoot[activePromoType]}.3`}
      subtext={`${promoTypeToTranslationRoot[activePromoType]}.subtext`}
      buttonText={`${promoTypeToTranslationRoot[activePromoType]}.button`}
    />
  );
};
