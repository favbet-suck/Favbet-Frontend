import { ENDPOINTS } from '@namespace/endpoints';
import {
  get,
  pathToUrl,
  PLEX_API_PATH,
  validateScheme
} from '@namespace/helpers';
import { Article } from '../../types';
import { ArticleResponseSchema } from './schemas';

type GetArticleProps = {
  device: string;
  language: string;
  slug: string;
};

export const getArticle = async ({
  device,
  language,
  slug
}: GetArticleProps): Promise<Article> => {
  const pathUrl = pathToUrl(ENDPOINTS.PLEX.ARTICLE, {
    plex: PLEX_API_PATH,
    device,
    lang: language,
    slug
  });

  const response = await get<Article>(pathUrl);

  if (
    'slug' in response &&
    'pageItems' in response &&
    Array.isArray(response.pageItems)
  ) {
    validateScheme(ArticleResponseSchema, response, { name: 'getArticle' });
    return response;
  }

  throw new Error('Invalid response format for article');
};
