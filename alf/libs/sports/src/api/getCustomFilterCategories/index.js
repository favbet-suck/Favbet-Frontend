import { camelizeKeys, decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';

export const getCustomFilterCategories = async ({
  sportId,
  lang,
  serviceId,
  partnerId
}) =>
  bettorrentPost({
    url: '/service/bettorrent/custom_filter/category/get',
    mode: 'same-origin',
    body: decamelizeKeys({
      sportId,
      lang,
      serviceId,
      partnerId
    })
  }).then(({ response = [] }) => response.map((item) => camelizeKeys(item)));
