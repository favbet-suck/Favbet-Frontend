import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PAYMENT_TYPES } from '../../../../../constants';
import { useGetPaymentService } from '../../../../../store';

import styles from './index.module.css';

export const InfoMsg = () => {
  const { t } = useI18n();
  const { options } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { cashdesk_overview_url: poslovnicaInfoLink } = options ?? {};
  const login = useUserStore('login');

  return (
    <Box direction="column" align="center" className={styles.infoWrapper}>
      <AText color="po_txt_color_3" size="s">
        {t('personalOffice.balance.sw.deposit.poslovnica.forms.infoMessage1')}
      </AText>
      <AText color="po_txt_color_3" size="s" className={styles.rowItem}>
        {t('personalOffice.balance.sw.deposit.poslovnica.forms.infoMessage2')}
      </AText>
      <AText
        color="po_txt_color_1"
        size="l"
        transform="uppercase"
        breed="BU"
        className={styles.rowItem}
      >
        {login}
      </AText>
      <AText color="po_txt_color_3" size="s" className={styles.rowItem}>
        {t('personalOffice.balance.sw.deposit.poslovnica.forms.infoMessage3')}
      </AText>
      <a href={poslovnicaInfoLink} className={styles.link}>
        <AText color="po_txt_color_1" size="s" transform="uppercase">
          {t(
            'personalOffice.balance.sw.deposit.poslovnica.forms.infoMessage.link'
          )}
        </AText>
      </a>
    </Box>
  );
};
