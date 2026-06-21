import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useFiatExchange } from '@namespace/user';
import { PAYMENT_SERVICES } from '../../../constants';
import { convertAmountToNumber } from '../utils';

export const AmountColumn = ({
  currency,
  amount,
  currencyExtra,
  serviceId
}) => {
  const { isDesktop } = useDeviceStore();
  const { convertToFiat } = useFiatExchange();

  const convertedAmount = convertToFiat(amount, currency);

  const cellValue = `${convertAmountToNumber(
    amount
  )} ${currency} | ${convertedAmount} ${currencyExtra}`;
  return (
    <Box data-role="transaction-amount" align="center" gap="s">
      <img
        src={`/minio/currencies/wallets/${PAYMENT_SERVICES[serviceId]}.svg`}
        alt=""
        width={isDesktop ? '24px' : '16px'}
        height={isDesktop ? '24px' : '16px'}
      />
      <AText size={isDesktop ? 'm' : 's'} breed={isDesktop ? 'R' : 'B'}>
        {cellValue}
      </AText>
    </Box>
  );
};
