import clsx from 'clsx';
import { AText, Box, EventGroupLabel } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const BetEventName = ({ live, name, eventGroup, isError }) => {
  const { t } = useI18n();
  const classes = clsx(styles.root, isError && styles.error);

  return (
    <Box align="center" className={classes}>
      {isError ? (
        <Icon
          size="xs"
          color="betslip_txt_color_3"
          name="icons/general/state/warning"
        />
      ) : (
        <>
          {eventGroup && (
            <EventGroupLabel
              eventGroup={eventGroup}
              className={styles.eventGroupLabel}
            />
          )}
          {live && (
            <Box align="center" className={styles.liveContainer}>
              <AText size="xs" breed="BU" color="betslip_txt_color_3">
                {t('betslip.title.live')}
              </AText>
            </Box>
          )}
        </>
      )}
      <Box className={clsx(styles.nameContainer)}>
        <AText
          size="s"
          color="betslip_txt_color_3"
          className={styles.name}
          data-role="betslip-bet-event-name"
        >
          {name}
        </AText>
      </Box>
    </Box>
  );
};
