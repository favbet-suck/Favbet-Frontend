import { decamelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { bettorrentPost } from '@namespace/helpers';

export const setCustomFilter = async ({ filter = [] }) =>
  bettorrentPost({
    url: ENDPOINTS.SPORTS.SET_FILTERS,
    mode: 'same-origin',
    body: { filter: filter.map((item) => decamelizeKeys(item)) }
  });
