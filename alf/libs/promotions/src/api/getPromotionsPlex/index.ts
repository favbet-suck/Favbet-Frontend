import { formatAsUriParameters, get } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';
import { PromotionsPlexProps, PromotionType } from '../../store/types';
import { PromotionsPlexSchema } from './schemas';

export const getPromotionsPlex = async ({
  promoIds,
  types,
  platform,
  language
}: PromotionsPlexProps): Promise<PromotionType[]> => {
  const params = formatAsUriParameters({
    promoId: promoIds,
    types
  });
  const paramsQuery = params ? `?${params}` : '';
  const response = await get(
    `/service/plex/v1/${platform}/${language}/promotions${paramsQuery}`
  );

  if (Array.isArray(response)) {
    validateScheme(PromotionsPlexSchema, response, { name: 'getPromotions' });
    return response;
  }

  throw new Error('Invalid response format for promotions');
};
