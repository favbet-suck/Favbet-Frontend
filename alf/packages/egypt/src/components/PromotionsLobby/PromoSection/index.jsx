import { useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '@namespace/promotions';
import { PromoCarousel } from './PromoCarousel';

const MAX_ITEMS = 6;

export const PromoSection = ({
  name,
  slideGap,
  lobbyGap = 's',
  promos = [],
  isUseShowMoreSplitButton = false
}) => {
  const [visibleItems, setVisibleItems] = useState(MAX_ITEMS);

  const showMoreItems = () => {
    setVisibleItems((prev) => prev + MAX_ITEMS);
  };

  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const mapPromos =
    isDesktop && isUseShowMoreSplitButton
      ? promos.slice(0, visibleItems)
      : promos;

  return (
    <Box gap="m" direction="column">
      {isDesktop && (
        <AText size="xl" breed="B">
          {t(`web.promos.sections.${name}`)}
        </AText>
      )}
      <Box wrap={isDesktop} {...(isDesktop ? { gap: lobbyGap } : {})}>
        {isDesktop ? (
          mapPromos.map((promo, index) => (
            <PromotionsItemWrapper
              key={promo.promoId}
              promo={promo}
              index={index + 1}
              tagPath="all"
              isNeedWideImage={false}
              isNeedLink={true}
            />
          ))
        ) : (
          <PromoCarousel
            promosList={promos}
            slideGap={slideGap}
            sectionName={t(`web.promos.sections.${name}`)}
          />
        )}
      </Box>
      {visibleItems < promos.length &&
        isUseShowMoreSplitButton &&
        isDesktop && (
          <Button
            size="l"
            intent="quaternary"
            actionType="color3"
            onClick={showMoreItems}
          >
            <AText size="m" breed="B">
              {t(`web.promos.sections.showMore`)}
            </AText>
          </Button>
        )}
    </Box>
  );
};
