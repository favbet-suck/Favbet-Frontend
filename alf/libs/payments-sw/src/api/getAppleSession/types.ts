import { z } from 'zod';
import { appleSessionResponseShema } from './shemas';

export type AppleSessionResponse = z.infer<typeof appleSessionResponseShema>;
