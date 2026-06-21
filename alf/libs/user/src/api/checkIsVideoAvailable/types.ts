import { z } from 'zod';
import { responseErrorSchema, responseSchema } from './schemas';

export type CheckIsVideoAvailableResponse = z.infer<typeof responseSchema>;
export type CheckIsVideoAvailableResponseError = z.infer<
  typeof responseErrorSchema
>;
