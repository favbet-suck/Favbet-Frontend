import { z } from 'zod';
import { bodyShema } from './shemas';

export type Body = z.infer<typeof bodyShema>;
