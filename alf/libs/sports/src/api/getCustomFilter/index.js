import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { bettorrentPost } from '@namespace/helpers';

export const getCustomFilter = async () =>
  bettorrentPost({
    url: ENDPOINTS.SPORTS.GET_FILTERS,
    mode: 'same-origin',
    body: {}
  }).then(({ response = [], status }) =>
    status === 'ok'
      ? Promise.resolve(response.map((item) => camelizeKeys(item)))
      : Promise.reject(status)
  );
