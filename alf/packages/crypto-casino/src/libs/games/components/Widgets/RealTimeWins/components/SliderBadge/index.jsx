import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const SliderBadge = () => {
  const { t } = useI18n();
  const content = t('web.games.widget.recentwins');

  return (
    <Box justify="center" align="center" className={styles.wrapper}>
      <Icon name="icons/nav_menu/recent-wins" size="l" color="tag_txt_3" />
      <AText
        breed="BU"
        size="s"
        color="txt_color_1"
        dangerouslySetInnerHTML={{
          __html: content
        }}
      />
    </Box>
  );
};
