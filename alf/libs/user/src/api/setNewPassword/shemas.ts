import { z } from 'zod';

export const bodyShema = z.object({
  token: z.string(),
  password: z.string()
});
