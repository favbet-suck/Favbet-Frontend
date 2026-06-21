import { Box } from '@alf/uikit';
import { PrizeAndTimer } from '../PrizeAndTimer';
import { TimerOrPeriod } from '../TimerOrPeriod';

import styles from './index.module.css';

export const BannerImage = ({
  imageSrc,
  setIsError,
  isWithPrizeAndTimer,
  isWithTimerOrPeriod,
  promoData,
  showTimerInsteadPeriod,
  activePromoType
}) => {
  return (
    <Box className={styles.bannerImageWrapper} direction="column">
      <img
        src={imageSrc}
        onError={() => setIsError(true)}
        alt="promoImage"
        data-role="promotion-item-banner"
        className={styles.image}
      />
      {isWithPrizeAndTimer && (
        <Box className={styles.prizeAndTimerWrapper}>
          <PrizeAndTimer
            promoData={promoData}
            showTimerInsteadPeriod={showTimerInsteadPeriod}
            activePromoType={activePromoType}
          />
        </Box>
      )}
      {isWithTimerOrPeriod && (
        <Box className={styles.timerOrPeriodWrapper}>
          <TimerOrPeriod
            promoData={promoData}
            showTimerInsteadPeriod={showTimerInsteadPeriod}
            activePromoType={activePromoType}
          />
        </Box>
      )}
    </Box>
  );
};
