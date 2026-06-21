import type { DateTime } from 'luxon';
import { z } from 'zod';

export const GetUsedSidListSchema = z.object({
  response: z.array(z.number())
});

export type GetUsedSidListResponse = z.infer<typeof GetUsedSidListSchema>;

export type GetHistoryParams = {
  amount: string;
  dateOptionId: string;
  startDate?: DateTime | null;
  endDate?: DateTime | null;
  page: number;
  status?: string;
  wallet?: string;
  move?: number;
  type?: string;
  limit?: number;
};

export type GetHistoryRequestBody = {
  move: number;
  min?: string;
  max?: string;
  page?: number;
  limit?: number;
  amount?: string;
  status?: string;
  dt_start: string;
  dt_end: string;
  wallet_hash?: string;
  payment_token?: string;
  service_id?: number[];
};

export const GetHistoryPagesSchema = z.object({
  paginator_current: z.number(),
  paginator_next: z.array(z.number()),
  paginator_prev: z.array(z.number())
});

export const GetBonusesHistoryPagesSchema = z.object({
  limit: z.number(),
  offset: z.number().nullable(),
  total_count: z.number()
});

export const GetHistoryArgsSchema = z.object({
  amount: z.number().nullable(),
  dt_end: z.string(),
  dt_start: z.string(),
  limit: z.number(),
  max: z.number().nullable(),
  min: z.number().nullable(),
  move: z.number().nullable(),
  page: z.number().nullable(),
  payment_token: z.string().nullable(),
  service_id: z.array(z.number()).nullable(),
  status: z.string().nullable(),
  wallet_hash: z.string().nullable()
});

export const HistoryItemSchema = z.object({
  account_id: z.number(),
  amount: z.number(),
  card_mask: z.string().nullable(),
  cashdesk: z.number(),
  check_link: z.string().nullable(),
  client_ip: z.string().nullable(),
  comment: z.string().nullable(),
  currency: z.string(),
  data: z.string().nullable(),
  details: z.string().nullable(),
  dt: z.string(),
  dt_done: z.string().nullable(),
  id: z.number(),
  internal_transaction_id: z.number().nullable(),
  move: z.number(),
  object_id: z.string().nullable(),
  partner_id: z.number(),
  payment_instrument_id: z.number(),
  payment_instrument_name: z.string(),
  refund_check_link: z.string().nullable(),
  service_id: z.number(),
  service_name: z.string(),
  status: z.string(),
  token: z.record(z.any()),
  user_id: z.number(),
  wallet_account_id: z.string(),
  wallet_id: z.string()
});

export const BonusesHistoryItemSchema = z.object({
  amount: z.string(),
  balance_after: z.string(),
  currency: z.string(),
  dt: z.string(),
  id: z.number(),
  side: z.string(),
  storno: z.boolean(),
  type: z.string()
});

export const GetHistoryDataSchema = z.object({
  args: GetHistoryArgsSchema,
  pages: GetHistoryPagesSchema,
  transactions: z.array(HistoryItemSchema)
});

export const GetBonusesHistoryDataSchema = z.object({
  pagination: GetBonusesHistoryPagesSchema,
  items: z.array(HistoryItemSchema)
});

export const GetHistoryResponseSchema = z.object({
  status: z.string(),
  data: GetHistoryDataSchema
});
export const GetBonusesHistoryResponseSchema = z.object({
  status: z.string(),
  data: GetBonusesHistoryDataSchema
});

export type HistoryItem = z.infer<typeof HistoryItemSchema>;
export type GetHistoryResponse = z.infer<typeof GetHistoryResponseSchema>;
export type GetBonusesHistoryResponse = z.infer<
  typeof GetBonusesHistoryResponseSchema
>;
export type FormattedGetHistoryResponse = {
  data: HistoryItem[];
  page: number;
  totalPages: number;
};
