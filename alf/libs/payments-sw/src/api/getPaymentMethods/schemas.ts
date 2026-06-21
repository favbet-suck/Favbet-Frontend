import { z } from 'zod';

export const depositPaymentMethodIdSchema = z.enum([
  'deposit-apple-pay',
  'deposit-visa-master',
  'deposit-test-visa-master',
  'deposit-p2p',
  'deposit-test-p2p',
  'deposit-crypto',
  'deposit-mono-c2c'
]);

export const withdrawalPaymentMethodIdSchema = z.enum([
  'withdrawal-visa-master',
  'withdrawal-test-visa-master',
  'withdrawal-p2p',
  'withdrawal-test-p2p',
  'withdrawal-iban-transfer',
  'withdrawal-crypto'
]);

export const tokenSchema = z.object({
  required: z.boolean(),
  can_create_new: z.boolean().optional(),
  type: z.string().optional(),
  schema: z
    .array(
      z.object({
        is_key_field: z.boolean().optional(),
        name: z.string(),
        required: z.boolean(),
        type: z.string()
      })
    )
    .optional()
});

const cryptoCurrencySchema = z.object({
  max: z.number(),
  min: z.number(),
  minAmount: z.number(),
  name: z.string(),
  tagRequired: z.boolean()
});

export const depositPaymentMethodSchema = z.object({
  payment_method_id: depositPaymentMethodIdSchema,
  min: z.number(),
  max: z.number(),
  has_bonus: z.boolean(),
  last_deposit_amount: z.number().nullable(),
  crypto_currencies: z.array(cryptoCurrencySchema).optional(),
  token_service_id: z.number(),
  token: tokenSchema,
  service_ids: z.array(z.number())
});

export const withdrawalPaymentMethodSchema = z.object({
  payment_method_id: withdrawalPaymentMethodIdSchema,
  min: z.number(),
  max: z.number(),
  has_bonus: z.boolean(),
  last_deposit_amount: z.number().nullable(),
  crypto_currencies: z.array(cryptoCurrencySchema).optional(),
  token_service_id: z.number(),
  token: tokenSchema,
  service_ids: z.array(z.number()),
  secret_answer_required: z.boolean().optional()
});

export const getPaymentMethodsDataSchema = z.object({
  deposit: z.array(depositPaymentMethodSchema),
  withdrawal: z.array(withdrawalPaymentMethodSchema)
});

export const getPaymentMethodsSchema = z.object({
  data: getPaymentMethodsDataSchema
});
