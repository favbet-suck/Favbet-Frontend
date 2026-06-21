import { z } from 'zod';

export const editIbanResponseDataShema = z.object({
  status: z.string(),
  data: z.object({})
});
