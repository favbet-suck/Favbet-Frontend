import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '@namespace/promotions';
import PromoCarousel from './PromoCarousel';

export const PromoSection = ({ name, promos = [] }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  return (
    <Box gap="s" direction="column">
      <AText size="m" breed="B">
        {t(`web.promos.sections.${name}`)}
      </AText>
      <Box wrap={isDesktop} {...(isDesktop ? { gap: 's' } : {})}>
        {isDesktop ? (
          promos.map((promo, index) => (
            <PromotionsItemWrapper
              key={promo.promoId}
              promo={promo}
              index={index + 1}
              tagPath="all"
            />
          ))
        ) : (
          <PromoCarousel promosList={promos} />
        )}
      </Box>
    </Box>
  );
};
