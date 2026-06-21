import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../../store';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const InfoMsg = () => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { options } = useGetPaymentService(activePaymentType);
  const { deposit_info: abonInfoLink } = options ?? {};

  return (
    <Box direction="column">
      <InfoMessage icon="info">
        {t('personalOffice.balance.sw.deposit.abon.forms.attentionMessage')}
      </InfoMessage>
      <Box className={styles.infoWrapper}>
        <AText color="po_txt_color_1" size="s">
          {t(
            'personalOffice.balance.sw.deposit.abon.forms.additionalAttentionMessage'
          )}
          <a
            className={`${styles.infoLink} ${styles.link}`}
            href={abonInfoLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('personalOffice.balance.sw.deposit.abon.forms.info.link')}
          </a>
        </AText>
      </Box>
    </Box>
  );
};
