import { postAsJson } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';

export const logoutUser = (id: number) =>
  postAsJson(apiRoutes.logout, { user_id: id });
