import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import {
  ParseRestApiResponseData,
  REST_LIMIT_TYPE_VALUES
} from '../../../types';
import { apiRoutes } from '../apiRoutes';

type Body = {
  types: REST_LIMIT_TYPE_VALUES[];
};

export const getLimits = (body: Body) =>
  post({
    url: apiRoutes.getLimits(),
    body,
    mode: 'cors'
  }).then(camelizeKeys) as Promise<{ data: ParseRestApiResponseData }>;
