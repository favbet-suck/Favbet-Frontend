import { AText, Box } from '@alf/uikit';
import { PlainTimer } from '../../../../../../../common/PlainTimer';

import styles from './index.module.css';

export const Timer = ({ t, timeLeft }) => (
  <Box padding="xs s" gap="s" className={styles.wrapper}>
    <AText size="s" color="txt_color_2">
      {t('web.paymentspopup.bonustimer.timertitle')}
    </AText>
    <PlainTimer time={timeLeft} className={styles.timer} />
  </Box>
);
