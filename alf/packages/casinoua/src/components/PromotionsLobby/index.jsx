import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PromoSection } from './PromoSection';

import styles from './index.module.css';

export const PromotionsLobby = ({ activePromotions, splitCategories }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  const categorizedPromos = splitCategories.reduce((acc, category) => {
    acc[category] = activePromotions
      .filter((item) => item?.tags?.includes(category))
      .map((item) => ({
        ...item,
        tags: item?.tags?.filter((value) => value !== category)
      }));
    return acc;
  }, {});

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="promotions-wrapper"
    >
      {!isDesktop && (
        <AText
          breed="B"
          color="txt_color_1"
          size="xl"
          className={styles.titleClass}
        >
          {t('web.promotions.customTitle')}
        </AText>
      )}

      <Box
        data-role="promotions-list-of-promos"
        align="center"
        className={styles.promotionsContainer}
      >
        {splitCategories.length > 0 && (
          <Box
            direction="column"
            flexGrow={1}
            className={styles.contentWrapper}
          >
            {splitCategories.map((name) => {
              if (categorizedPromos[name].length === 0) {
                return null;
              }

              return (
                <PromoSection
                  name={name}
                  key={name}
                  promos={categorizedPromos[name]}
                />
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
};
