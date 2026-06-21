import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Categories } from '../../common';
import { MODE } from '../../constants';
import { useGetPathParams } from '../../hooks/useGetPathParams';

import styles from './index.module.css';

export const PreMatchCategoriesMenu = () => {
  const { isMobile } = useDeviceStore();
  const { preMatchCategory } = useGeneralRoutes();
  const { t } = useI18n();

  const { activeSport } = useGetPathParams(MODE.PRE_MATCH);
  const { sportSlug } = activeSport || {};

  if (isMobile && !sportSlug) {
    return null;
  }

  return (
    <Box
      data-role="prematch-categories-menu"
      direction="column"
      className={styles.wrapper}
    >
      <Box padding="0 s" align="center" className={styles.title}>
        <AText breed="BU" size="m" color="sm_txt_color_1">
          {t('sportsBook.sportsMenu.categories.title')}
        </AText>
      </Box>
      <Categories
        serviceId={MODE.PRE_MATCH}
        categoryRoute={preMatchCategory}
        sportSlug={sportSlug}
      />
    </Box>
  );
};
