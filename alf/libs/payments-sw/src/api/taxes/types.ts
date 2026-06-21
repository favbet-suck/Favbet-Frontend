import { z } from 'zod';
import {
  getTaxesByCodeResponseSchema,
  getTaxesNewResponseDataSchema,
  getTaxesNewResponseSchema,
  getTaxesResponseDataSchema
} from './schemas';

export type GetTaxesResponseData = z.infer<typeof getTaxesResponseDataSchema>;

export type GetTaxesRequestParams = {
  amount: number;
  currency: string;
  paymentType: string;
  serviceId: number;
};

export type GetTaxesByCodeRequestParams = {
  voucherId: string;
  serviceId: number;
  lang: string;
};

export type GetTaxesNewResponseData = z.infer<
  typeof getTaxesNewResponseDataSchema
>;

export type GetTaxesNewResponse = z.infer<typeof getTaxesNewResponseSchema>;
export type GetTaxesByCodeResponse = z.infer<
  typeof getTaxesByCodeResponseSchema
>;
