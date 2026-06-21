import { Box } from '@alf/uikit';
import DateTime from '../components/DateTime';

import styles from './index.module.css';

export const TimerOrPeriod = ({
  promoData,
  showTimerInsteadPeriod,
  activePromoType
}) => {
  const { periodStart, periodEnd } = promoData;
  const currentDate = new Date();
  const periodEndDate = new Date(periodEnd);
  const isPromotionFinished = periodEndDate <= currentDate;

  return (
    <Box className={styles.timerOrPeriod} justify="end" align="end">
      <Box padding="m 0 0 0">
        <DateTime
          showTimerInsteadPeriod={
            showTimerInsteadPeriod && !isPromotionFinished
          }
          periodStart={periodStart}
          periodEnd={periodEnd}
          isPromoItem={true}
          dateTextColor="po_txt_color_1"
          dateTextSize="l"
          className={styles.dateTimeWrapper}
          classNamesTimer={{ wrapperColumn: styles.dateTimeWrapperColumn }}
          isColumnDirection={true}
          activePromoType={activePromoType}
          finishedTextColor="state_info"
          isHideWhenFinished={true}
          isPeriodLabelVisible={false}
        />
      </Box>
    </Box>
  );
};
