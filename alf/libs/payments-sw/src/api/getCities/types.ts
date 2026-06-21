import { z } from 'zod';
import { GetCitiesSchema } from './schemas';

export type GetCitiesParams = {
  walletHash: string;
  cashdesk: number;
  language: string;
};

export type GetCitiesResponse = z.infer<typeof GetCitiesSchema>;
