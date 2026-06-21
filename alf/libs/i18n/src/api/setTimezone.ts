import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';

export const setTimezone = (tz: string) =>
  post({ url: ENDPOINTS.TIMEZONE.SET, body: `tz=${tz}`, timeout: 11000 });
