import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { Body } from './types';

export const setNewPassword = (body: Body) =>
  postAsJson({
    url: apiRoutes.setNewPassword,
    body
  });
