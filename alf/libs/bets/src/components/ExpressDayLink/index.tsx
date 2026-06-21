import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const ExpressDayLink = () => {
  const { multipleDay } = useGeneralRoutes();
  const { t } = useI18n();

  return (
    <Box className={styles.container} data-role="express-day-wrapper">
      <LocalizedLink to={multipleDay} className={styles.wrapper}>
        <Box
          className={styles.header}
          align="center"
          justify="between"
          bottom="xs"
          gap="xs"
        >
          <Box className={styles.titleWrapper} align="end">
            <AText
              data-role="express-day-title"
              className={styles.title}
              size="l"
              breed="BU"
              color="txt_color_4"
            >
              {t('expressDay.teaser.title')}
            </AText>
          </Box>
          <Button
            intent="primary"
            actionType="color4"
            size="l"
            data-role="express-day-btn"
            iconRight={<Icon name="icons/general/nav/go-to" />}
          >
            {t('expressDay.teaser.link')}
          </Button>
        </Box>
        <AText
          className={styles.content}
          size="m"
          breed="R"
          color="txt_color_4"
        >
          {t('expressDay.teaser.content')}
        </AText>
      </LocalizedLink>
    </Box>
  );
};
