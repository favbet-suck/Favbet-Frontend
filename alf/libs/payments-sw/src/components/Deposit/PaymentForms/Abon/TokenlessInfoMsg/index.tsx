import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../../store';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const TokenlessInfoMsg = () => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { locationsLink = '' } = useGetPaymentService(activePaymentType);

  return (
    <Box className={styles.infoWrapper}>
      <AText color="po_txt_color_3" size="s">
        {t('web.balance.deposit.abon.attentionmessage.part1')}
        &nbsp;
        <a
          className={styles.link}
          href={locationsLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('web.balance.deposit.abon.attentionmessage.link')}
        </a>
        &nbsp;
        {t('web.balance.deposit.abon.attentionmessage.part2')}
      </AText>
    </Box>
  );
};
