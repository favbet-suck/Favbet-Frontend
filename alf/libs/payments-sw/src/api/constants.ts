const paymentsReqTimout = 60 * 1000;
const paymentsReqMode: RequestMode = 'cors';

export const PAYMENTS_COMMON_REQ_PARAMS = {
  mode: paymentsReqMode,
  timeout: paymentsReqTimout
};
