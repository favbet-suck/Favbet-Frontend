import { z } from 'zod';
import { responseContentSchema, responseSchema } from './schemas';

export type GetReferencesResponse = z.infer<typeof responseSchema>;
export type GetReferencesResponseContent = z.infer<
  typeof responseContentSchema
>;
