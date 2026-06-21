import { z } from 'zod';
import { cardVerificationResponseDataShema } from './schemas';

export interface CardVerificationRequestBody {
  serviceId: number;
  userId: number;
  tokenId: number;
  cardHash: string;
}

export type CardVerificationResponseData = z.infer<
  typeof cardVerificationResponseDataShema
>;
