import z from 'zod';
import { cancelWithdrawalSchema } from './schemas';

export type cancelWithdrawalRespose = z.infer<typeof cancelWithdrawalSchema>;
