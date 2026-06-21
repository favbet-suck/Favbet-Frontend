import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { UnverifiedUserScreen } from './UnverifiedUserScreen';

import styles from './index.module.css';

export const TerminalsForm: DepositPaymentForm = () => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const { verified = false } = useDocumentsStatus();
  const isVerifiedUser = Boolean(verified);
  const { isDesktop } = useDeviceStore();
  const { isDarkModeEnabled } = useColorScheme();
  const { config = {} } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { easyPayUrl = '', city24Url = '' } = config;

  if (!isVerifiedUser) {
    return <UnverifiedUserScreen />;
  }

  return (
    <PaymentFormWrapper hasInfoMessage={false} withLimits={true}>
      <Box
        direction="column"
        align="center"
        padding="ms s"
        className={styles.wrapper}
      >
        <AText breed="BU" size="l" color="po_txt_color_1">
          {t('web.balance.sw.forms.cashin.guide.title')}
        </AText>
        <Box justify="center" padding="m 0 0" className={styles.btns}>
          <AText
            component="a"
            href={easyPayUrl}
            rel="noopener noreferrer"
            target="_blank"
            className={clsx(styles.btn, isDarkModeEnabled && styles.dark_btn)}
          >
            <Image name="payments/easy_pay" className={styles.img} />
            <Icon
              name="icons/general/nav/location"
              color={`accent_color_${isDarkModeEnabled ? '2' : '1'}`}
              size="l"
            />
          </AText>
          <AText
            component="a"
            href={city24Url}
            rel="noopener noreferrer"
            target="_blank"
            className={clsx(styles.btn, isDarkModeEnabled && styles.dark_btn)}
          >
            <Image name="payments/city24" className={styles.img} />
            <Icon
              name="icons/general/nav/location"
              color={`accent_color_${isDarkModeEnabled ? '2' : '1'}`}
              size="l"
            />
          </AText>
        </Box>
        <Box
          direction={isDesktop ? 'row' : 'column'}
          justify="center"
          padding="l 0 0"
          className={styles.btns}
        >
          <Box
            gap={isDesktop ? 's' : 'm'}
            align="center"
            direction={isDesktop ? 'column' : 'row'}
            className={styles.stepItem}
          >
            <Image name="payments/icons/id" className={styles.stepImg} />
            <AText breed="R" size="m" color="po_txt_color_3">
              {t('web.balance.sw.forms.cashin.guide.step1', [userId])}
            </AText>
          </Box>
          <Box
            gap={isDesktop ? 's' : 'm'}
            align="center"
            direction={isDesktop ? 'column' : 'row'}
            className={styles.stepItem}
          >
            <Image name="payments/icons/f_pay" className={styles.stepImg} />
            <AText breed="R" size="m" color="po_txt_color_3">
              {t('web.balance.sw.forms.cashin.guide.step2')}
            </AText>
          </Box>
          <Box
            gap={isDesktop ? 's' : 'm'}
            align="center"
            direction={isDesktop ? 'column' : 'row'}
            className={styles.stepItem}
          >
            <Image
              name="payments/icons/deposit_waiting"
              className={styles.stepImg}
            />
            <AText breed="R" size="m" color="po_txt_color_3">
              {t('web.balance.sw.forms.cashin.guide.step3')}
            </AText>
          </Box>
        </Box>
      </Box>
    </PaymentFormWrapper>
  );
};
