import { z } from 'zod';

const depositPayoutInfoSchema = z.object({
  dt: z.string(),
  id: z.number()
});

const bankCardTokenStatusSchema = z.object({
  doc_reject: z.boolean(),
  doc_requested: z.boolean(),
  first_deposit: depositPayoutInfoSchema.optional(),
  is_blocked_by_client: z.boolean(),
  is_blocked_by_risk: z.boolean(),
  is_first_deposit: z.boolean(),
  is_first_payout: z.boolean(),
  is_new: z.boolean(),
  is_verified: z.boolean(),
  last_deposit: depositPayoutInfoSchema.optional(),
  last_payout: depositPayoutInfoSchema.optional(),
  not_verified: z.boolean(),
  pending_review: z.boolean(),
  is_added_on_payout: z.boolean().optional(),
  is_doc_required: z.boolean().optional(),
  first_payout: depositPayoutInfoSchema.optional()
});

export const bankCardTokenSchema = z.object({
  account_id: z.number(),
  bank_name: z.string().nullable().optional(),
  card_hash: z.string(),
  card_holder_name: z.string(),
  card_mask: z.string(),
  card_status: z.number(),
  description: z.string(),
  exp_month: z.string(),
  exp_year: z.string(),
  partner_id: z.number().optional(),
  scheme: z.string(),
  service_id: z.number().optional(),
  status: bankCardTokenStatusSchema,
  type: z.enum(['pan', 'wallet', 'pan_token']),
  hasNtf: z.boolean().optional()
});

export const getBankCardTokensResponseDataSchema = z.array(bankCardTokenSchema);

export const getBankCardTokensResponseSchema = z.object({
  status: z.string(),
  data: getBankCardTokensResponseDataSchema
});
