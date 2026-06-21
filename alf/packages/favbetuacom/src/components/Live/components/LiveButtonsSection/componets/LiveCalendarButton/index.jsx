import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const LiveCalendarButton = () => {
  const { t } = useI18n();
  const { push } = useHistory();

  const { liveCalendar } = useGeneralRoutes();
  return (
    <Box className={styles.wrapper}>
      <Button
        onClick={() => push(liveCalendar)}
        data-role="sports-lobby-live-calendar-button"
        className={styles.liveCalendarButton}
        size="xl"
      >
        <Box gap="s" align="center">
          <Icon
            name="icons/general/item/calendar"
            color="btn_secondary_color_3"
            size="m"
          />
          <AText
            size="xl"
            transform="uppercase"
            color="btn_secondary_color_3"
            breed="BU"
          >
            {t('header.submenu.liveCalendar')}
          </AText>
        </Box>
      </Button>
    </Box>
  );
};
