import { standartPost as post } from '@namespace/helpers';
import { MoneyboxBalance } from '../../types/moneybox';
import { apiRoutes } from './apiRoutes';

type MoneyboxBalanceResponse = {
  data: MoneyboxBalance[];
};

type MoneyboxUpdateResponse = Record<string, unknown>;

type MoneyboxUpdatePayload = Record<string, unknown>;

export const getBalance = () =>
  post<MoneyboxBalanceResponse>(apiRoutes.getBalance(), {}).then(
    ({ data }) => data
  );

export const topUpBalance = (data: MoneyboxUpdatePayload) =>
  post<MoneyboxUpdateResponse>(apiRoutes.topUpBalance(), data);

export const withdraw = (data: MoneyboxUpdatePayload) =>
  post<MoneyboxUpdateResponse>(apiRoutes.withdraw(), data);
