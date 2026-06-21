import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { PromotionsBack, PromotionsCategories } from '@namespace/promotions';
import { PromoSection } from './PromoSection';

import styles from './index.module.css';

export const PromotionsLobby = ({
  activePromotions,
  enabledTypes,
  splitCategories
}) => {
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
    <>
      {!isDesktop && <PromotionsBack />}
      <Box
        direction="column"
        className={clsx([styles.promotionsWrapper])}
        data-role="tournaments-wrapper"
        align="start"
      >
        <Box padding="0 0 l 0" className={styles.categoriesWrapper}>
          <PromotionsCategories enabledTypes={enabledTypes} />
        </Box>

        <Box direction="column" flexGrow={1} className={styles.contentWrapper}>
          {splitCategories.map((name) => {
            if (categorizedPromos[name].length === 0) {
              return null;
            }

            return (
              <PromoSection
                name={name}
                key={name}
                isUseShowMoreSplitButton={true}
                promos={categorizedPromos[name]}
                slideGap="16px"
                lobbyGap="m"
              />
            );
          })}
        </Box>
      </Box>
    </>
  );
};
