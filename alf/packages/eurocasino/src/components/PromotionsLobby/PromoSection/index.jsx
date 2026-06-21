import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PromotionsItemWrapper } from '@namespace/promotions';
import PromoCarousel from './PromoCarousel';

export const PromoSection = ({ name, promos = [] }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  return (
    <Box gap="m" direction="column">
      <Box gap="s" direction="row" align="center">
        <Icon size="l" name="icons/categories/dice_games" />

        <AText size="xl" breed="B">
          {t(`web.promos.sections.${name}`)}
        </AText>
      </Box>
      <Box wrap={isDesktop} {...(isDesktop ? { gap: 'm' } : {})}>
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
