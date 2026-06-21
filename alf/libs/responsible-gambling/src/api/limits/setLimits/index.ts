import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import { apiRoutes } from '../apiRoutes';
import { SetLimitsBodyRecord } from './types';

export * from './constants';

export const setLimits = (body: object | SetLimitsBodyRecord[]) =>
  post({
    url: apiRoutes.setLimits(),
    body,
    mode: 'cors'
  }).then(camelizeKeys);
