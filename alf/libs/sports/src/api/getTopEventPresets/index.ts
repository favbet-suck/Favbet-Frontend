import { Camelized, camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { ServiceId } from '../../store/types';
import { TopEvent } from '../../store/types/topEvent';

type GetTopEventPresetsParams = {
  lang: string;
  serviceId: ServiceId;
  tzDiff: number;
};

type Response = { presets: TopEvent[] };

export const getTopEventPresets = async ({
  lang,
  serviceId,
  tzDiff
}: GetTopEventPresetsParams): Promise<Camelized<Response>> => {
  const body = {
    lang,
    service_id: serviceId,
    tz_diff: tzDiff
  };

  const response = await post<Response>(
    ENDPOINTS.SPORTS.LINEOUT.TOP_EVENTS_PRESETS,
    body
  );

  return camelizeKeys<Response>(response);
};
