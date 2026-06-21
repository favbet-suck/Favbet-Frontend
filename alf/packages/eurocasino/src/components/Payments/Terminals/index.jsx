import { AText, Box } from '@alf/uikit';
import { useVerifyDocuments } from '@namespace/account';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  useGetPaymentService
} from '@namespace/payments-sw';
import { useUserStore } from '@namespace/user/src/store';
import { UnverifiedUserScreen } from './UnverifiedUserScreen';

import styles from './index.module.css';

export const TerminalsForm = () => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const { verified = false } = useVerifyDocuments();
  const isVerifiedUser = Boolean(verified);
  const { isDesktop } = useDeviceStore();
  const { config = {} } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { easyPayUrl = '', city24Url = '' } = config;

  if (!isVerifiedUser) {
    return <UnverifiedUserScreen />;
  }

  return (
    <PaymentFormWrapper
      customServiceWrapper={styles.serviceWrapper}
      hasInfoMessage={false}
      withLimits={true}
    >
      <Box className={styles.wrapper} top="s" direction="column" align="center">
        <AText breed="B" size="l" color="po_txt_color_1">
          {t('web.balance.sw.forms.cashin.guide.title')}
        </AText>
        <Box gap="s" justify="center" padding="m 0 0" className={styles.btns}>
          <AText
            component="a"
            href={city24Url}
            rel="noopener noreferrer"
            target="_blank"
            className={styles.btn}
          >
            <Image name="payments/city24" className={styles.img} />
            <Icon
              color="btn_primary_txt_color_1"
              name="icons/general/arrow-right"
              size="auto"
            />
          </AText>
          <AText
            component="a"
            href={easyPayUrl}
            rel="noopener noreferrer"
            target="_blank"
            className={styles.btn}
          >
            <Image name="payments/easy_pay" className={styles.img} />
            <Icon
              color="btn_primary_txt_color_1"
              name="icons/general/arrow-right"
              size="auto"
            />
          </AText>
        </Box>
        <Box
          direction="column"
          justify="center"
          align="center"
          padding="ms 0 0"
          className={styles.btns}
        >
          <Box bottom="s">
            <AText align="center" breed="B" size="l" color="po_txt_color_1">
              {t('web.balance.sw.forms.cashin.guide.subtitle')}
            </AText>
          </Box>
          <Box direction={isDesktop ? 'row' : 'column'}>
            <Box
              gap="s"
              align="center"
              padding="s"
              direction="column"
              className={styles.stepItem}
            >
              <Image name="payments/icons/id" className={styles.stepImg} />
              <Box direction="column" align="center">
                <AText align="center" breed="R" size="m" color="po_txt_color_3">
                  {t('web.balance.sw.forms.cashin.guide.step1.text')}
                </AText>
                <AText breed="R" size="m" color="po_txt_color_3">
                  {t('web.balance.sw.forms.cashin.guide.step1.id', [userId])}
                </AText>
              </Box>
            </Box>
            <Box
              gap="s"
              align="center"
              padding="s"
              direction="column"
              className={styles.stepItem}
            >
              <Image name="payments/icons/f_pay" className={styles.stepImg} />
              <AText align="center" breed="R" size="m" color="po_txt_color_3">
                {t('web.balance.sw.forms.cashin.guide.step2')}
              </AText>
            </Box>
            <Box
              gap="s"
              align="center"
              padding="s"
              direction="column"
              className={styles.stepItem}
            >
              <Image
                name="payments/icons/dep_success"
                className={styles.stepImg3}
              />
              <AText align="center" breed="R" size="m" color="po_txt_color_3">
                {t('web.balance.sw.forms.cashin.guide.step3')}
              </AText>
            </Box>
          </Box>
        </Box>
      </Box>
    </PaymentFormWrapper>
  );
};
