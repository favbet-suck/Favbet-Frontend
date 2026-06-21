import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

export const EexwalletForm: DepositPaymentForm = () => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const { options } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { redirect_link: redirectLink = '', ps_link: psLink = '' } =
    options ?? {};
  const exWalletRedirectLink = `${redirectLink}${userId}`;

  return (
    <PaymentFormWrapper hasInfoMessage={false}>
      <Box direction="column" className={clsx(styles.wrapper)}>
        <AText color="po_txt_color_1" size="m">
          {t('personalOffice.balance.sw.deposit.exwallet.forms.instructions')}
          <AText
            component="a"
            color="txt_link"
            href={psLink}
            rel="noopener noreferrer"
            target="_blank"
            className={clsx(styles.link, styles.lightTxtLink)}
          >
            Telegram Bot Eexwallet
          </AText>
          {t('personalOffice.balance.sw.deposit.exwallet.forms.instructions0')}
        </AText>
        <Box component="ul" direction="column" className={clsx(styles.list)}>
          <Box component="li" className={clsx(styles.listItem)}>
            <AText size="m" color="po_txt_color_1">
              {t(
                'personalOffice.balance.sw.deposit.exwallet.forms.instructions1'
              )}
            </AText>
          </Box>
          <Box component="li" className={clsx(styles.listItem)}>
            <AText size="m" color="po_txt_color_1">
              {t(
                'personalOffice.balance.sw.deposit.exwallet.forms.instructions2'
              )}
            </AText>
          </Box>
          <Box component="li" className={clsx(styles.listItem)}>
            <AText size="m" color="po_txt_color_1">
              {t(
                'personalOffice.balance.sw.deposit.exwallet.forms.instructions3'
              )}
            </AText>
          </Box>
          <Box component="li" className={clsx(styles.listItem)}>
            <AText size="m" color="po_txt_color_1">
              {t(
                'personalOffice.balance.sw.deposit.exwallet.forms.instructions4'
              )}
            </AText>
          </Box>
        </Box>
        <AText color="po_txt_color_1" size="m">
          {t('personalOffice.balance.sw.deposit.exwallet.forms.instructions5')}
        </AText>
        <a
          className={clsx([styles.btn, styles.redirectBtn])}
          href={exWalletRedirectLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('personalOffice.balance.sw.deposit.exwallet.forms.btn')}
        </a>
      </Box>
    </PaymentFormWrapper>
  );
};
