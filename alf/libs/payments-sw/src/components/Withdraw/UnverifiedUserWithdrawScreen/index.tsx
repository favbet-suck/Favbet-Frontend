import { useCallback } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { PaymentCarousel } from '../../../common/PaymentCarousel';
import { PaymentSimpleCarousel } from '../../../common/PaymentSimpleCarousel';
import { useVerifyUrl } from '../../../hooks';
import { STORE_PROPS, usePaymentsStore } from '../../../store';
import { UnverifiedUserServiceProperties } from '../UnverifiedUserServiceProperties';

import styles from './index.module.css';

const { IS_PAYMENT_SERVICES_LOADED, IS_PAYMENT_METHODS_LOADED } = STORE_PROPS;

export const UnverifiedUserWithdrawScreen = () => {
  const { isPaymentServicesLoaded, isPaymentMethodsLoaded } = usePaymentsStore([
    IS_PAYMENT_SERVICES_LOADED,
    IS_PAYMENT_METHODS_LOADED
  ]);

  const { payments = {} } = useOtherSettings();
  const { balanceCarouselType } = payments;

  const { t } = useI18n();
  const { push } = useHistory();
  const getVerifyUrl = useVerifyUrl();

  const handleClick = useCallback(() => {
    const redirectUrl = getVerifyUrl();

    push(redirectUrl);
  }, [getVerifyUrl, push]);

  if (!isPaymentServicesLoaded && !isPaymentMethodsLoaded) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {balanceCarouselType === 'simple' ? (
        <PaymentSimpleCarousel inactive={true} />
      ) : (
        <PaymentCarousel
          inactive={true}
          sliderContainerClassName={styles.sliderContainer}
        />
      )}

      <Box className={styles.message}>
        <AText color="po_txt_color_3">
          {t('personaloffice.balance.sw.withdraw.header')}
        </AText>
      </Box>

      <UnverifiedUserServiceProperties />

      <Box direction="column">
        <Box top="m">
          <AText breed="B" size="l" color="po_txt_color_3">
            {t('web.balance.sw.withdraw.NTFverification')}
          </AText>
        </Box>

        <Button
          className={styles.verifyButton}
          intent="primary"
          actionType="color1"
          size="m"
          onClick={handleClick}
        >
          {t('web.balance.sw.withdraw.verification')}
        </Button>
      </Box>
    </Box>
  );
};
