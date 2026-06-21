import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

type RecommendedDepositData = {
  customData?: {
    depositAmount?: number;
  };
};

type RecommendedDepositResponse = {
  data: RecommendedDepositData;
  status: string;
};

export const getRecommendedDepositAmount =
  (): Promise<RecommendedDepositData> =>
    post<RecommendedDepositResponse>(apiRoutes.userInfo)
      .then((response) => camelizeKeys<RecommendedDepositResponse>(response))
      .then(({ data, status }) => (status === 'success' ? data : {}));
