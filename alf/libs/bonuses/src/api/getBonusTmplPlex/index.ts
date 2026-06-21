import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import {
  get,
  pathToUrl,
  PLEX_API_PATH,
  validateScheme
} from '@namespace/helpers';

const PlexBonusStateSchema = z
  .object({
    state: z.enum([
      'potential',
      'expired_potential',
      'proposed',
      'wagering',
      'expired_proposed',
      'expired_wagering_period',
      'spinning',
      'expired_spinning',
      'cancelled_by_manager',
      'cancelled_by_player',
      'completed'
    ]),
    content: z.string()
  })
  .passthrough();

const PlexBonusTemplateSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    enabled: z.boolean(),
    active: z.boolean(),
    type: z.string(),
    bonusStatesDescriptions: z.array(PlexBonusStateSchema)
  })
  .passthrough();

const ResponseSchema = z.array(PlexBonusTemplateSchema);

type ResponseType = z.infer<typeof ResponseSchema>;
export type PlexBonusTemplate = z.infer<typeof PlexBonusTemplateSchema>;

interface GetBonusTmplPlexParams {
  platform: string;
  lang: string;
  contentTemplate: string;
}

export const getBonusTmplPlex = ({
  platform,
  lang,
  contentTemplate
}: GetBonusTmplPlexParams): Promise<ResponseType> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.BONUS_TEMPLATES, {
    plex: PLEX_API_PATH,
    platform,
    lang
  });

  return get<ResponseType>(
    `${pathUrl}?bonusTemplateIds=${contentTemplate}`
  ).then((response) => {
    validateScheme(ResponseSchema, response, { name: 'bonusTmplCms' });

    return response;
  });
};
