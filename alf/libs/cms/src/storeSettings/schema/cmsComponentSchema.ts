import { z } from 'zod';

// TODO: this may potentially break if CMS gives us even single invalid record (ex. without id)
export const CmsComponentSchema = z
  .object({
    id: z.string(),
    type: z.string()
  })
  .passthrough();
