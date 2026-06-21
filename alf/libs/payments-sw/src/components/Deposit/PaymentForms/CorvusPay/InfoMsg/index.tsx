import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { PAYMENT_TYPES } from '../../../../../constants';
import { useGetPaymentService } from '../../../../../store';

import styles from './index.module.css';

export const InfoMsg = () => {
  const { t } = useI18n();
  const { options } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { deposit_info: corvusInfoLink, paymentCards = [] } = options ?? {};

  return (
    <Box direction="column">
      <AText color="txt_color_2" size="m">
        {t('balance.deposit.form.corvus.info1')}
        <a
          href={corvusInfoLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.link} ${styles.corvusLink}`}
        >
          {t('balance.deposit.form.corvus.info2')}
        </a>
        {t('balance.deposit.form.corvus.info3')}
      </AText>
      <Box margin="m 0 0">
        {paymentCards.map(({ name, src, link }) => (
          <a key={name} href={link} target="blank" rel="noopener noreferrer">
            <Image className={styles.cardIcon} name={src} alt="" />
          </a>
        ))}
      </Box>
    </Box>
  );
};
