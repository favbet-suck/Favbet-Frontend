import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import { ParseRestApiResponseData } from '../../../types';
import { apiRoutes } from '../apiRoutes';
import { UnsetLimitsRecord } from './types';

export const unsetLimits = (body: UnsetLimitsRecord[]) =>
  post({
    url: apiRoutes.unsetLimits(),
    body,
    mode: 'cors'
  }).then(camelizeKeys) as Promise<{ data: ParseRestApiResponseData }>;
