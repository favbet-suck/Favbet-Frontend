import { z } from 'zod';

const countrySchema = z.object({
  iso1_code: z.string(),
  gdpr: z.number(),
  country_name: z.string(),
  default_currencies: z.union([z.array(z.string()), z.null(), z.string()])
});

const phoneSchema = z.object({
  country_code: z.string(),
  iso1_code: z.string(),
  gdpr: z.number(),
  phone_code: z.string(),
  country_name: z.string()
});

export const responseContentSchema = z.object({
  geo_code: z.string(),
  pid: z.number(),
  full_country: z.array(countrySchema),
  locked_country: z.array(countrySchema),
  reg_country: z.array(countrySchema),
  phone_codes: z.array(phoneSchema),
  questions: z.record(z.string())
});

export const responseSchema = z.object({
  response: responseContentSchema,
  status: z.string()
});
