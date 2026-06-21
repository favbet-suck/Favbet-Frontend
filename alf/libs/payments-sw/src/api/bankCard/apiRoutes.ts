import { ENDPOINTS } from '@namespace/endpoints';
import { pathToUrl } from '@namespace/helpers';

export const apiRoutes = {
  pans: (userId: number, intent?: string) => {
    const pathUrl = pathToUrl(ENDPOINTS.PAYMENTS.PANS, {
      userId
    });

    return `${pathUrl}${intent ? `?intent=${intent}` : ''}`;
  },
  deletePan: () => ENDPOINTS.PAYMENTS.DELETE_PAN,
  savePan: () => ENDPOINTS.PAYMENTS.SAVE_PAN,
  putCvv: () => ENDPOINTS.PAYMENTS.PUT_CVV,
  updateExpDate: () => ENDPOINTS.PAYMENTS.UPDATE_EXP_DATE
};
