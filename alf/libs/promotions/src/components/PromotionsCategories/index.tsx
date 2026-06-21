import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';

import styles from './index.module.css';

type PromotionsCategoriesProps = {
  enabledTypes?: string[];
  className: string;
};

export const PromotionsCategories = ({
  enabledTypes = [],
  className = ''
}: PromotionsCategoriesProps) => {
  const { t } = useI18n();
  const { promotions } = useGeneralRoutes();
  const { pathname } = useLocation();

  return (
    <Box
      className={clsx([styles.categoriesWrapper, className])}
      justify="center"
    >
      {enabledTypes?.map((category) => {
        const isActive = pathname.includes(category);

        return (
          <LocalizedLink
            className={clsx([
              styles.filtersContainerItem,
              isActive && styles.filtersContainerItemActive
            ])}
            data-role={`promotions-category-${category}`}
            key={category}
            to={`${promotions}/${category}/all`}
            replace={true}
          >
            <Box className={styles.categoryTxtWrapper} align="center">
              <AText breed="R" size="m">
                {t(`web.${category}.lobby.title`)}
              </AText>
            </Box>
          </LocalizedLink>
        );
      })}
    </Box>
  );
};
