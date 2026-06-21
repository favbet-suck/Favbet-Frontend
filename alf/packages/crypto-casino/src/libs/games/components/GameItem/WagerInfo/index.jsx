import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const WagerInfo = ({ isGameWagerExcluded }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.wagerBlock} direction="column">
      <AText color="txt_color_1" size="xs" align="center">
        {t(`web.games.${isGameWagerExcluded ? t('nowager') : t('iswager')}`)}
      </AText>
    </Box>
  );
};
