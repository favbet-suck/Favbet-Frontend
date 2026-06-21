import { z } from 'zod';

export const responseSchema = z.object({
  status: z.literal('success'),
  data: z.object({
    permitted: z.boolean()
  })
});

export const responseErrorSchema = z.object({
  status: z.literal('error'),
  error_code: z.string(),
  message: z.string(),
  data: z.record(z.unknown())
});
