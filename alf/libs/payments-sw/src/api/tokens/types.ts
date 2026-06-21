import { Camelized } from 'humps';
import { z } from 'zod';
import {
  addTokenResponseDataShema,
  AvePayTokenObjectShema,
  getaPayIbanPaymentTokenObjectShema,
  getTokenResponseDataShema,
  IMPSPaymentTokenObjectShema,
  misrBankCardPaymentTokenObjectShema,
  misrIbanPaymentTokenObjectShema,
  misrPhonePaymentTokenObjectShema,
  PayportTokenObjectShema,
  rixusPaymentTokenObjectShema,
  tokenShema,
  updateTokenResponseDataShema
} from './shemas';

export type GetaPayIbanPaymentTokenObject = z.infer<
  typeof getaPayIbanPaymentTokenObjectShema
>;

export type RixusPaymentTokenObject = z.infer<
  typeof rixusPaymentTokenObjectShema
>;

export type IMPSPaymentTokenObject = z.infer<
  typeof IMPSPaymentTokenObjectShema
>;

export type MisrBankCardTokenObject = z.infer<
  typeof misrBankCardPaymentTokenObjectShema
>;

export type MisrIbanTokenObject = z.infer<
  typeof misrIbanPaymentTokenObjectShema
>;

export type MisPhoneTokenObject = z.infer<
  typeof misrPhonePaymentTokenObjectShema
>;

export type AvePayPaymentTokenObject = z.infer<typeof AvePayTokenObjectShema>;

export type PayportPaymentTokenObject = z.infer<typeof PayportTokenObjectShema>;

export type CryptoPaymentTokenObject = {
  crypto_currency: string;
  crypto_wallet: string;
};

export type GetTokensParams = {
  service_id: number;
  only_for_withdraw?: boolean;
  statuses?: boolean;
};

export type GetTokensResponseData = z.infer<typeof getTokenResponseDataShema>;

type CustomTokenObject = {
  accountId: number;
};

type CustomToken = {
  paymentTokenObject: CustomTokenObject;
};

export type AddTokenParams = {
  service_id: number;
  data:
    | Record<
        string,
        | string
        | RixusPaymentTokenObject
        | IMPSPaymentTokenObject
        | GetaPayIbanPaymentTokenObject
        | AvePayPaymentTokenObject
        | CryptoPaymentTokenObject
        | PayportPaymentTokenObject
        | MisPhoneTokenObject
        | MisrBankCardTokenObject
        | MisrIbanTokenObject
      >
    | CustomToken;
};

export type AddTokenResponseData = z.infer<typeof addTokenResponseDataShema>;

export type PaymentTokenObject = {
  first_name: string;
  last_name: string;
  ifsc_code: string;
};

export type UpdateTokenResponseData = z.infer<
  typeof updateTokenResponseDataShema
>;

export type UpdateTokenData = {
  paymentToken: string;
  paymentTokenObject: PaymentTokenObject;
};

export type UpdateTokenParams = {
  serviceId: number;
  data: UpdateTokenData;
};

export type Token = Camelized<z.infer<typeof tokenShema>>;
