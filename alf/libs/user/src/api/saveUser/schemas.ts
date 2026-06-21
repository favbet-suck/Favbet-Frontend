import { z } from 'zod';

const pepStatusesShema = z.object({
  PEP: z.boolean()
});

export const bodyShema = z.object({
  email: z.string().optional(),
  password: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  middle_name: z.string().optional(),
  date_of_birth: z.string().date(),
  phone_number: z.string().optional(),
  zip: z.string().optional(),
  adress: z.string().optional(),
  title: z.string().optional(),
  timezone: z.string().optional(),
  city: z.string().optional(),
  country_id: z.string(),
  lang: z.string(),
  spam_ok: z.number().optional(),
  fav_bet_club_user: z.number().optional(),
  region: z.string().optional(),
  nationality: z.string().optional(),
  iban: z.string().optional(),
  question: z.string().optional(),
  answer: z.string().optional(),
  username: z.string().optional(),
  coupon: z.string().optional(),
  currency: z.string().optional(),
  document_type_id: z.string().optional(),
  document_number: z.string().optional(),
  document_place: z.string().optional(),
  document_date: z.string().date().optional(),
  document_country: z.string().optional(),
  pin_type: z.string().optional(),
  pin: z.string().optional(),
  user_auth_referrer: z.string().optional(),
  are_you_politicaly_exposed_person: z.string().optional(),
  sk_user_title: z.string().optional(),
  user_phone_country_code: z.string().optional(),
  politicalStatus: z.string().optional(),
  politicallyExposed: z.string().optional(),
  politicalDuty: z.string().optional(),
  sourceOfTheAssets: z.string().optional(),
  agreement_receive_notifications: z.string().optional(),
  welcome_pack_id: z.number().optional(),
  affiliateParams: z.object({}).optional(),
  statuses: z.array(pepStatusesShema).optional(),
  pep_ground: z.string().optional(),
  pep_position: z.string().optional()
});

export const saveUserResponseDataShema = z.object({
  user_info: z.object({
    depo_bns: z.string(),
    deposit: z.string(),
    id: z.number(),
    language: z.string(),
    login: z.union([z.string(), z.number()]),
    system: z.object({
      agreement_receive_notifications: z.string(),
      politicalStatus: z.string(),
      source_of_notifications: z.string(),
      quickbet: z.string()
    })
  })
});

export const saveUserResponseShema = z.object({
  status: z.string(),
  data: saveUserResponseDataShema
});
const fieldErrorSchema = z.object({
  error: z.string(),
  error_code: z.string(),
  value: z.string()
});

export const saveUserResponseErrorShema = z.object({
  status: z.string(),
  error_code: z.string(),
  message: z.string().optional(),
  data: z.record(fieldErrorSchema).optional()
});
