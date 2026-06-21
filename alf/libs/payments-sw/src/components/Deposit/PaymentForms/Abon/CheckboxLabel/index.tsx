import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../../store';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const CheckboxLabel = () => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { options, withoutToken } = useGetPaymentService(activePaymentType);
  const { accept_info: abonTermsConditionsLink } = options ?? {};

  return withoutToken ? (
    <AText color="po_txt_color_1">
      {t('web.balance.deposit.abon.accept')}
      &nbsp;
      <AText
        color="txt_link"
        component="a"
        href={abonTermsConditionsLink}
        rel="noopener noreferrer"
        target="_blank"
      >
        {t('web.balance.deposit.abon.terms')}
      </AText>
    </AText>
  ) : (
    <Box>
      {t('balance.deposit.form.abon.accept')}
      <a
        href={abonTermsConditionsLink}
        className={styles.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t('balance.deposit.form.abon.terms')}
      </a>
    </Box>
  );
};
