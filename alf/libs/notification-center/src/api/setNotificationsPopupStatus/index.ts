import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';

export const setNotificationsPopupStatus = (popupId: number, status: string) =>
  post('/service/nc/v1/popups/status', {
    popup_id: popupId,
    status
  }).then(camelizeKeys);
