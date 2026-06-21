import { AText, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const BonusCountdownTimer = ({
  time,
  title,
  className
}: {
  time: number;
  title?: string;
  className?: string;
}) => {
  const { days, hours, minutes, seconds } = useCountdown(time);
  const { t } = useI18n();

  return (
    <Box
      padding="xs 0"
      direction="column"
      align="center"
      className={className}
      data-role="bonus-count-down-timer"
    >
      <AText
        data-testid="countdown-timer-title"
        breed="R"
        size="s"
        color="po_txt_color_3"
        className={styles.title}
        data-role="bonus-count-down-timer-title"
      >
        {title}
      </AText>
      <Box data-role="bonus-count-down-timer-data-container">
        <Box
          align="center"
          direction="column"
          className={styles.dataItem}
          data-role="bonus-count-down-timer-data-item"
        >
          <AText
            data-testid="countdown-timer-days"
            color="po_txt_color_1"
            breed="B"
            size="2xl"
            data-role="bonus-count-down-timer-days"
          >
            {days}
          </AText>
          <AText
            breed="R"
            size="xs"
            color="po_txt_color_3"
            data-role="bonus-count-down-timer-days-label"
          >
            {t('web.personaloffice.bonuses.timer.days')}
          </AText>
        </Box>
        <Box
          align="center"
          direction="column"
          className={styles.dataItem}
          data-role="bonus-count-down-timer-data-item"
        >
          <AText
            data-testid="countdown-timer-hours"
            color="po_txt_color_1"
            breed="B"
            size="2xl"
            data-role="bonus-count-down-timer-hours"
          >
            {hours}
          </AText>
          <AText
            breed="R"
            size="xs"
            color="po_txt_color_3"
            data-role="bonus-count-down-timer-hours-label"
          >
            {t('web.personaloffice.bonuses.timer.hours')}
          </AText>
        </Box>
        <Box
          align="center"
          direction="column"
          className={styles.dataItem}
          data-role="bonus-count-down-timer-data-item"
        >
          <AText
            data-testid="countdown-timer-minutes"
            color="po_txt_color_1"
            breed="B"
            size="2xl"
            data-role="bonus-count-down-timer-minutes"
          >
            {minutes}
          </AText>
          <AText
            breed="R"
            size="xs"
            color="po_txt_color_3"
            data-role="bonus-count-down-timer-minutes-label"
          >
            {t('web.personaloffice.bonuses.timer.minutes')}
          </AText>
        </Box>
        <Box
          align="center"
          direction="column"
          className={styles.dataItem}
          data-role="bonus-count-down-timer-data-item"
        >
          <AText
            data-testid="countdown-timer-seconds"
            color="po_txt_color_1"
            breed="B"
            size="2xl"
            data-role="bonus-count-down-timer-seconds"
          >
            {seconds}
          </AText>
          <AText
            breed="R"
            size="xs"
            color="po_txt_color_3"
            data-role="bonus-count-down-timer-seconds-label"
          >
            {t('web.personaloffice.bonuses.timer.seconds')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
