import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import type { Lang, ServiceId, UnparsedHeadGroup } from '../../store';

export const getHeadGroups = ({
  lang,
  serviceIds
}: {
  lang: Lang;
  serviceIds: ServiceId[];
}) => {
  const body = {
    lang,
    service_id: {
      $in: serviceIds
    }
  };

  return post<UnparsedHeadGroup[]>(
    ENDPOINTS.SPORTS.LINEOUT.HEAD_GROUPS,
    body
  ).then(camelizeKeys) as Promise<UnparsedHeadGroup[]>;
};
