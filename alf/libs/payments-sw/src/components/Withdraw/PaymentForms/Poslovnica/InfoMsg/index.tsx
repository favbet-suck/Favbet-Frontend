import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '../../../../../constants';
import { useGetPaymentService } from '../../../../../store';

import styles from './index.module.css';

export const InfoMsg = () => {
  const { t } = useI18n();
  const { options } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { cashdesk_overview_url: poslovnicaInfoLink } = options ?? {};

  return (
    <Box direction="column">
      <InfoMessage icon="info">
        {t('web.balance.withdraw.poslovnica.guide.step1')}
        <AText className={styles.infoLink} size="s">
          {t('web.balance.withdraw.poslovnica.guide.step2')}
        </AText>
        <a
          className={`${styles.infoLink} ${styles.link}`}
          href={poslovnicaInfoLink}
          rel="noopener noreferrer"
        >
          {t('web.balance.withdraw.poslovnica.guide.step3')}
        </a>
      </InfoMessage>
    </Box>
  );
};
