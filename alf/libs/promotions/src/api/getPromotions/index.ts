import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms } from '@namespace/helpers';
import { validateScheme } from '@namespace/helpers/src/utils/validateSchema';
import { PromotionType } from '../../store/types';
import { PromotionsSchema } from './schemas';
import { Logger } from './types';

const { SSR, CSR } = ENDPOINTS.CMS.PROMOTIONS;

export const getPromotions = async (options?: {
  isSSR: boolean;
  headers: Record<string, string>;
  logger: Logger;
}): Promise<PromotionType[]> => {
  const { isSSR = false, ...rest } = options ?? {};

  const path = isSSR ? SSR : CSR;

  const response = await getResourceFromCms(path, rest);

  if (Array.isArray(response)) {
    validateScheme(PromotionsSchema, response, { name: 'getPromotions' });
    return response;
  }

  throw new Error('Invalid response format for promotions');
};
