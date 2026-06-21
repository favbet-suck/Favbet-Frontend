import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useThemeComponents } from '@namespace/themes';
import { PromotionsBack } from '../../../../PromotionsBack';
import { PromotionsCategories } from '../../../../PromotionsCategories';

import styles from './index.module.css';

const NO_DATA_MAP = {
  promotions: {
    image: 'general/fire',
    titleKey: 'web.promo.nopromo.title',
    hintKey: 'web.promo.nopromo.hint',
    buttonHint: 'web.promo.nopromo.button'
  },
  tournaments: {
    image: 'general/cup',
    titleKey: 'web.tournaments.notournaments.1',
    hintKey: 'web.tournaments.notournaments.2',
    buttonHint: 'web.tournaments.notournaments.button'
  },
  hunter: {
    image: 'general/shield_exclamation',
    titleKey: 'web.promo.blocked.1',
    hintKey: 'web.promo.blocked.subtext',
    buttonHint: 'web.promo.blocked.button'
  }
} as const;

type PromotionsEmptyStateCompactProps = {
  enabledTypes: string[];
  activePromoType: keyof typeof NO_DATA_MAP;
  withCategories?: boolean;
  onClick?: () => void;
  customCategoriesWrapperClassName?: string;
};

export const PromotionsEmptyStateCompact = ({
  enabledTypes,
  activePromoType,
  withCategories = true,
  onClick,
  customCategoriesWrapperClassName = ''
}: PromotionsEmptyStateCompactProps) => {
  const { lobby } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();

  const { PromotionsNoData } = useThemeComponents();

  const noDataProps = NO_DATA_MAP[activePromoType] || {};

  return (
    <>
      {!isDesktop && <PromotionsBack onClick={onClick} />}
      <Box className={styles.wrapper} direction="column">
        {withCategories && (
          <Box
            className={clsx(
              styles.categoriesWrapper,
              customCategoriesWrapperClassName
            )}
          >
            <PromotionsCategories
              enabledTypes={enabledTypes}
              className={styles.promotionsCategories}
            />
          </Box>
        )}

        <PromotionsNoData
          actionUrl={lobby}
          bottomSpacing="b-spacing-xl"
          {...noDataProps}
        />
      </Box>
    </>
  );
};
