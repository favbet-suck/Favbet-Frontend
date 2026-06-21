import { z } from 'zod';

const CityItem = z.object({
  id: z.number(),
  name: z.string()
});

export const GetCitiesSchema = z.object({
  error: z.enum(['yes', 'no', '']),
  error_code: z.string(),
  response: z.union([z.string(), z.record(CityItem)])
});
