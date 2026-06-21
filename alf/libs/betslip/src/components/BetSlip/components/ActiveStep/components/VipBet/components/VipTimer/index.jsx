import { useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const normalizeTime = (num) => {
  if (num < 10 && num >= 0) {
    return `0${num}`;
  }

  return num;
};

const getTimer = (time) => ({
  min: parseInt(time / 60, 10),
  sec: Math.abs(time % 60)
});

const VipTimer = ({ vipTime, timestamp }) => {
  const { t } = useI18n();
  const [from, setFrom] = useState(timestamp);

  useEffect(() => {
    const interval = setInterval(() => setFrom((prev) => prev + 1), 1000);
    return () => clearInterval(interval);
  });

  useEffect(() => {
    setFrom(timestamp);
  }, [timestamp]);

  const { min, sec } = getTimer(vipTime - from);

  return (
    <Box direction="column" align="center" className={styles.general}>
      <Box justify="center" className={styles.topMessageContainer}>
        <AText
          align="center"
          size="m"
          breed="B"
          color="betslip_txt_color_1"
          data-role="vip-bet-waiting-for-approve-text"
        >
          {t('betslip.vipBet.waitingForApprove')}
        </AText>
      </Box>
      <Box align="center" justify="center" className={styles.vipTimer}>
        <div className={styles.spinner}>
          <div className={styles.spinnerCircle}>
            <div className={styles.spinnerCircleGradient} />
            <div className={styles.spinnerCircleInner} />
          </div>
        </div>
        <AText
          size="2xl"
          color="betslip_txt_color_1"
          className={styles.timerText}
          data-role="vip-bet-waiting-for-approve-time"
        >
          {`${normalizeTime(min)}:${normalizeTime(sec)}`}
        </AText>
      </Box>
    </Box>
  );
};

export default VipTimer;
