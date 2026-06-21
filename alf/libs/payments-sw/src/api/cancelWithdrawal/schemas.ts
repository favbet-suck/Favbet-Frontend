import z from 'zod';

export const cancelWithdrawalSchema = z.object({
  status: z.string(),
  data: z
    .object({
      ids: z.array(z.number()),
      message: z.string()
    })
    .optional(),
  error_code: z.string().optional()
});
