import { ENDPOINTS } from '@namespace/endpoints';
import {
  formatAsUriParameters,
  get,
  pathToUrl,
  PLEX_API_PATH,
  validateScheme
} from '@namespace/helpers';
import { ArticleListItem } from '../../types';
import { ArticlesResponseSchema } from './schemas';

type ArticlesResponse = {
  total: number;
  articles: ArticleListItem[];
};

type GetArticlesProps = {
  device: string;
  language: string;
  categoryId?: string;
  tagId?: string;
  offset?: number;
  limit?: number;
};

export const getArticles = async ({
  device,
  language,
  categoryId,
  tagId,
  offset,
  limit
}: GetArticlesProps): Promise<ArticlesResponse> => {
  const params = formatAsUriParameters({
    categorySlug: categoryId,
    tagSlug: tagId,
    offset,
    limit: limit ?? 16
  });
  const paramsQuery = params ? `?${params}` : '';

  const pathUrl = pathToUrl(ENDPOINTS.PLEX.ARTICLES, {
    plex: PLEX_API_PATH,
    device,
    lang: language,
    params: paramsQuery
  });

  const response = await get<ArticlesResponse>(`${pathUrl}${paramsQuery}`);

  if ('articles' in response && 'total' in response) {
    validateScheme(ArticlesResponseSchema, response, { name: 'getArticles' });
    return response;
  }

  throw new Error('Invalid response format for articles');
};
