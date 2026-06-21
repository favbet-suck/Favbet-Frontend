import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { get } from '@namespace/helpers';
import { TimeZone } from '../types/timezone';

export const getTimeZones = async () =>
  get<TimeZone[]>(ENDPOINTS.TIMEZONE.GET).then(camelizeKeys<TimeZone[]>);
