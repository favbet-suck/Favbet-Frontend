import { AText, Box } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import EmptyImage from './img/notfound.png';

import styles from './index.module.css';

export const NotFoundCategory = () => {
  const { t } = useI18n();

  useHead({
    meta: [{ name: 'prerender-status-code', content: '404' }]
  });

  return (
    <Box justify="center" flex="1" bottom="ms">
      <Box direction="column" align="center">
        <img src={EmptyImage} alt="" className={styles.emptyImage} />
        <AText breed="R" size="m" color="txt_color_4">
          {t('casinoGames.notFound')}
        </AText>
      </Box>
    </Box>
  );
};
