import { camelizeKeys, decamelizeKeys } from 'humps';
import { bettorrentPost } from '@namespace/helpers';

export const getCustomFilterSports = async ({
  sportIds,
  lang,
  serviceId,
  partnerId
}) =>
  bettorrentPost({
    url: '/service/bettorrent/custom_filter/sport/get',
    mode: 'same-origin',
    body: decamelizeKeys({
      sportId: sportIds,
      lang,
      serviceId,
      partnerId
    })
  }).then(({ response = [] }) => response.map((item) => camelizeKeys(item)));
