import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { get, validateScheme } from '@namespace/helpers';

const expressDayEventSchema = z.object({
  event_id: z.number(),
  event_name: z.string(),
  market_id: z.number(),
  market_name: z.string(),
  outcome_id: z.number(),
  outcome_name: z.string(),
  outcome_coef: z.number(),
  sport_id: z.number(),
  sport_name: z.string(),
  tournament_name: z.string(),
  category_name: z.string(),
  event_dt: z.number()
});

const expressDayItemSchema = z.object({
  express_day_id: z.number(),
  events: z.array(expressDayEventSchema).default([])
});

const expressDaySchema = z.object({
  express: z.array(expressDayItemSchema).default([])
});

type ExpressDayResponse = z.infer<typeof expressDaySchema>;

export const getExpressDay = () =>
  get<ExpressDayResponse>(ENDPOINTS.SPORTS.LINEOUT.EXPRESS_DAY).then(
    (response) => {
      validateScheme(expressDaySchema, response, { name: 'getExpressDay' });
      return response;
    }
  );
