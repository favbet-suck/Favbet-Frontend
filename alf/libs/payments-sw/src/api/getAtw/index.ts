import { post } from '@namespace/helpers';
import { GetItemsResponse } from './types';

export const getAtw = () =>
  post<GetItemsResponse>({
    url: '/service/fin_engine/v2/transactions/atw',
    body: {},
    headers: {
      'Content-Type': 'application/json'
    }
  }).then(({ data, status }) => {
    if (status === 'success' && data?.items?.length) {
      const { atw, currency } = data.items[0];

      return { atw: Number(atw), currency };
    }

    return null;
  });
