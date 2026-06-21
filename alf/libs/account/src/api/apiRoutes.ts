import { PDS_API } from '../constants';

export const apiRoutes = {
  updateEmail: `${PDS_API}/email_verification/init`,
  confirmEmail: `${PDS_API}/email_verification/confirm`
} as const;
