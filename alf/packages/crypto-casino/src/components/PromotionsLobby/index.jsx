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
  const categorizedPromos = splitCategories.reduce((acc, { name }) => {
    acc[name] = activePromotions
      .filter((item) => item?.tags?.includes(name))
      .map((item) => ({
        ...item,
        tags: item?.tags?.filter((value) => value !== name)
      }));
    return acc;
  }, {});

  const showConfig = splitCategories.reduce((acc, { name, showListCount }) => {
    if (name && showListCount) {
      acc[name] = showListCount;
    }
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
        <Box
          padding={isDesktop ? '0 0 m 0' : '0'}
          className={styles.categoriesWrapper}
        >
          <PromotionsCategories enabledTypes={enabledTypes} />
        </Box>

        <Box direction="column" flexGrow={1} className={styles.contentWrapper}>
          {splitCategories.map(({ name }) => {
            if (
              !categorizedPromos[name] ||
              categorizedPromos[name].length === 0
            ) {
              return null;
            }

            return (
              <PromoSection
                name={name}
                key={name}
                isUseShowMoreSplitButton={true}
                promos={categorizedPromos[name]}
                showConfig={showConfig}
                lobbyGap="m"
              />
            );
          })}
        </Box>
      </Box>
    </>
  );
};
