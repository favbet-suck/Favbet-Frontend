import { type Camelized, camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { asyncAttempt, get, getResourceFromCms } from '@namespace/helpers';
import type { Teaser } from '../../store';

type GetTeasersResponse = { teasers: Teaser[] };

const { CSR } = ENDPOINTS.CMS.TEASERS;

export const getTeasers = async (): Promise<Camelized<GetTeasersResponse>> => {
  const response = await get<GetTeasersResponse>(
    ENDPOINTS.SPORTS.LINEOUT.TEASER
  );

  return camelizeKeys<GetTeasersResponse>(response);
};

type GetTeasers2Response = Teaser[];

export const getTeasers2 = async ({
  teasersNames = []
}: {
  teasersNames?: string[];
}): Promise<GetTeasers2Response> => {
  const [error, teasers] = await asyncAttempt(
    getResourceFromCms<GetTeasers2Response>,
    `${CSR}?${teasersNames
      .map((teaser, i) => `${i > 0 ? '&' : ''}teasersNames[]=${teaser}`)
      .join('')}`
  );

  if (error) {
    console.log(error);
    return [];
  }

  return teasers;
};
