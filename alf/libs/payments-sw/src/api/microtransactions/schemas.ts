import { z } from 'zod';
import { RedirectMethods } from '../../constants/redirectMethods';

export const cardVerificationResponseDataShema = z.object({
  error: z.enum(['yes', 'no', '']),
  error_code: z.string(),
  response_query: z.string(),
  operation_id: z.number(),
  api_redirect_url: z.string().optional(),
  response: z.union([z.string(), z.record(z.unknown())]),
  redirect_method: z.nativeEnum(RedirectMethods),
  redirect_method_new: z.nativeEnum(RedirectMethods).optional()
});
