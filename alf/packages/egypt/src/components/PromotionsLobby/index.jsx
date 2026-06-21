import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  PROMO_TYPES,
  PromotionsBack,
  PromotionsCategories,
  PromotionsEmptyStateCompact
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import { PromoSection } from './PromoSection';

import styles from './index.module.css';

export const PromotionsLobby = ({
  activePromotions,
  enabledTypes,
  splitCategories
}) => {
  const { isDesktop } = useDeviceStore();

  const { goBack, push } = useHistory();
  const { home } = useGeneralRoutes();

  const handleClick = () => {
    if (!window.history.state || !window.history.state.idx) {
      return push(home);
    }

    return goBack();
  };

  const categorizedPromos = splitCategories.reduce((acc, category) => {
    acc[category] = activePromotions
      .filter((item) => item?.tags?.includes(category))
      .map((item) => ({
        ...item,
        tags: item?.tags?.filter((value) => value !== category)
      }));
    return acc;
  }, {});

  const hasNoPromos = splitCategories.every(
    (category) => categorizedPromos[category]?.length === 0
  );

  if (hasNoPromos) {
    return (
      <PromotionsEmptyStateCompact
        enabledTypes={enabledTypes}
        activePromoType={PROMO_TYPES.promotion}
        onClick={handleClick}
      />
    );
  }

  return (
    <>
      {!isDesktop && <PromotionsBack onClick={handleClick} />}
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
