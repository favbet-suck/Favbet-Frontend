import { ENDPOINTS } from '@namespace/endpoints';
import {
  get,
  pathToUrl,
  PLEX_API_PATH,
  validateScheme
} from '@namespace/helpers';
import { Category } from '../../types';
import { CategoryResponseSchema } from './schemas';

type GetCategoriesProps = {
  device: string;
  language: string;
};

export const getCategories = async ({
  device,
  language
}: GetCategoriesProps): Promise<Category[]> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.CATEGORIES, {
    plex: PLEX_API_PATH,
    device,
    lang: language
  });

  const response = await get<Category[]>(pathUrl);

  if (Array.isArray(response)) {
    validateScheme(CategoryResponseSchema, response, { name: 'getCategories' });
    return response;
  }

  throw new Error('Invalid response format for categories');
};
