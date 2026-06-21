import { PaymentMethod, Payments } from '../../api/config/types';
import { PaymentRedirectMap } from '../../api/getPaymentRedirectMap';
import { CMSPaymentServicesDescription } from '../../types/paymentService';
import { parseServices } from '../parseServices';

interface CryptoConfig {
  fiatCurrencies?: { currency: string }[];
  providers?: { providerId: string; icon: string }[];
}

interface NormalizeCryptoServiceResult {
  fiat: { currency: string }[];
}
const filterCryptoCurrencies = (
  fiat?: string[],
  cryptoConfig: CryptoConfig = {}
): NormalizeCryptoServiceResult => {
  const { fiatCurrencies: availableFiatCurrencies = [] } = cryptoConfig;

  const allowedFiat = availableFiatCurrencies.filter(({ currency }) =>
    fiat?.includes(currency)
  );

  return {
    fiat: allowedFiat
  };
};

export const normalizePaymentServices = (
  {
    withdraw: withdrawServiceList = [],
    deposit: depositServiceList = [],
    buyCrypto,
    sellCrypto,
    providers = [],
    depositFiat,
    withdrawFiat
  }: Payments,
  paymentServicesDescription: CMSPaymentServicesDescription,
  currency: string,
  cryptoConfig: CryptoConfig = {},
  paymentRedirectMap: PaymentRedirectMap = {}
) => ({
  deposit: parseServices(
    'deposit',
    depositServiceList,
    paymentServicesDescription,
    currency,
    paymentRedirectMap
  ),
  depositFiat: depositFiat
    ? parseServices(
        'depositFiat' as 'deposit' | 'withdraw',
        depositFiat,
        paymentServicesDescription,
        currency
      )
    : {},
  withdraw: parseServices(
    'withdraw',
    withdrawServiceList,
    paymentServicesDescription,
    currency,
    paymentRedirectMap
  ),
  withdrawFiat: withdrawFiat
    ? parseServices(
        'withdrawFiat' as 'deposit' | 'withdraw',
        withdrawFiat as unknown as PaymentMethod[],
        paymentServicesDescription,
        currency
      )
    : {},
  sellCrypto:
    sellCrypto && sellCrypto?.crypto
      ? parseServices(
          'sellCrypto' as 'deposit' | 'withdraw',
          sellCrypto.crypto,
          paymentServicesDescription,
          currency,
          paymentRedirectMap
        )
      : {},
  buyCrypto:
    buyCrypto && buyCrypto?.crypto
      ? {
          ...parseServices(
            'buyCrypto' as 'deposit' | 'withdraw',
            buyCrypto.crypto,
            paymentServicesDescription,
            currency
          ),
          ...filterCryptoCurrencies(buyCrypto.fiat, cryptoConfig)
        }
      : {},
  providers: providers.map((item) => ({
    ...item,
    icon: cryptoConfig?.providers?.find(
      ({ providerId }) => providerId === item.providerId
    )?.icon
  }))
});

export type NormalizedPaymentServices = ReturnType<
  typeof normalizePaymentServices
>;
