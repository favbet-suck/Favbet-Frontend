import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_TYPES,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';

const { ACTIVE_PAYMENT_TYPE, PAYMENT_SERVICES } = STORE_PROPS;

export const WithdrawPaymentsInfo = () => {
  const { t } = useI18n();

  const { paymentServices, activePaymentType } = usePaymentsStore([
    PAYMENT_SERVICES,
    ACTIVE_PAYMENT_TYPE
  ]);

  if (activePaymentType === PAYMENT_TYPES.DEPOSIT) {
    return null;
  }

  return (
    <Box direction="column" gap="m">
      {(Object.values(paymentServices?.withdraw?.data || {}) || []).map(
        (paymentService) => {
          const { limits, tax = {}, icon, serviceId } = paymentService;
          const { min, max } = limits || {};
          const { amount } = tax;
          return (
            <Box align="center" gap="m" key={serviceId}>
              <img src={icon} alt="payment icon" width="54px" />
              <AText color="input_help_txt" size="s">
                {t('personalOffice.balance.sw.forms.cardAmount.casinoUa.hint', [
                  min,
                  max,
                  amount
                ])}
              </AText>
            </Box>
          );
        }
      )}
    </Box>
  );
};
