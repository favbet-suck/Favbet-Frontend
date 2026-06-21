import { z } from 'zod';

const tokenStatusesShema = z.object({
  doc_requested: z.boolean(),
  is_blocked_by_client: z.boolean(),
  is_blocked_by_risk: z.boolean(),
  is_first_deposit: z.boolean(),
  is_first_payout: z.boolean(),
  is_new: z.boolean(),
  is_verified: z.boolean()
});

export const AvePayTokenObjectShema = z.object({
  type: z.string(),
  cardNumber: z.string()
});

export const PayportTokenObjectShema = z.object({
  type: z.string(),
  cardNumber: z.string(),
  holderName: z.string()
});

const misrPaymentTokenObjectShema = z.object({
  accountHolderName: z.string()
});

export const misrIbanPaymentTokenObjectShema =
  misrPaymentTokenObjectShema.extend({
    iban: z.string(),
    bankName: z.string()
  });

export const misrBankCardPaymentTokenObjectShema =
  misrPaymentTokenObjectShema.extend({
    cardNumber: z.string(),
    bankName: z.string()
  });

export const misrPhonePaymentTokenObjectShema =
  misrPaymentTokenObjectShema.extend({
    phoneNumber: z.string()
  });

export const rixusPaymentTokenObjectShema = z.object({
  cpf_number: z.string(),
  pix_key: z.string(),
  pix_key_type: z.string()
});

export const getaPayIbanPaymentTokenObjectShema = z.object({
  type: z.string(),
  iban: z.string(),
  taxId: z.string(),
  name: z.string()
});

export const IMPSPaymentTokenObjectShema = z.object({
  first_name: z.string(),
  last_name: z.string(),
  ifsc_code: z.string()
});

export const tokenShema = z.object({
  name: z.string(),
  paymentToken: z.string(),
  statuses: tokenStatusesShema.optional(),
  paymentTokenObject: z
    .union([
      rixusPaymentTokenObjectShema,
      IMPSPaymentTokenObjectShema,
      AvePayTokenObjectShema,
      misrIbanPaymentTokenObjectShema,
      misrBankCardPaymentTokenObjectShema,
      misrPhonePaymentTokenObjectShema
    ])
    .optional(),
  hasNtf: z.boolean().optional()
});

export const getTokenResponseDataShema = z.object({
  data: z.array(tokenShema),
  status: z.string(),
  error_code: z.string().optional()
});

export const addTokenResponseDataShema = z.object({
  data: z.object({
    paymentToken: z.string()
  }),
  status: z.string(),
  error_code: z.string().optional()
});

export const updateTokenResponseDataShema = z.object({
  response: z.string().nullable(),
  status: z.string(),
  error_code: z.string().optional()
});
