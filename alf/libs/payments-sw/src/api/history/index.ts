import { camelizeKeys } from 'humps';
import { FILTER_ALL_VALUE, getDateOptionIdDates } from '@namespace/common';
import { ENDPOINTS } from '@namespace/endpoints';
import {
  getAsJson,
  pathToUrl,
  postAsJson,
  standartPost,
  validateScheme
} from '@namespace/helpers';
import {
  FormattedGetHistoryResponse,
  GetBonusesHistoryResponse,
  GetHistoryParams,
  GetHistoryRequestBody,
  GetHistoryResponse,
  GetUsedSidListResponse,
  GetUsedSidListSchema
} from './types';

export const getUsedSidList = (userId: number) => {
  const pathUrl = pathToUrl(ENDPOINTS.PAYMENTS.SID_LIST, {
    userId
  });

  return getAsJson<GetUsedSidListResponse>(pathUrl).then((data) => {
    validateScheme(GetUsedSidListSchema, data, { name: 'getUsedSidList' });
    return data.response;
  });
};

export const getHistory = ({
  amount,
  dateOptionId,
  startDate: startDateProp,
  endDate: endDateProp,
  wallet,
  page,
  status,
  move
}: GetHistoryParams) => {
  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });

  let body: GetHistoryRequestBody = {
    move: move ?? 0,
    page,
    amount: amount === FILTER_ALL_VALUE ? undefined : amount,
    status: status === FILTER_ALL_VALUE ? undefined : status,
    dt_start: startDate.toISODate(),
    dt_end: endDate.toISODate()
  };

  if (wallet && wallet !== FILTER_ALL_VALUE) {
    body = {
      ...body,
      service_id: wallet.includes(',')
        ? wallet.split(',').map(Number)
        : [Number(wallet)]
    };
  }

  return postAsJson<GetHistoryResponse>(
    ENDPOINTS.PAYMENTS.GET_HISTORY,
    body
  ).then(({ data }) => {
    const { pages, transactions } = data;
    return camelizeKeys<FormattedGetHistoryResponse>({
      data: transactions,
      page: pages.paginator_current,
      totalPages: pages.paginator_next.at(-1) || pages.paginator_current
    });
  });
};

export const getDepositHistory = (data: GetHistoryParams) =>
  getHistory({
    ...data,
    move: 0
  });

export const getWithdrawHistory = (data: GetHistoryParams) =>
  getHistory({
    ...data,
    move: 1
  });

export const getBonusesHistory = (historyData: GetHistoryParams) => {
  const {
    type,
    amount,
    dateOptionId,
    startDate: startDateProp,
    endDate: endDateProp,
    page,
    limit: pageLimit = 20
  } = historyData;
  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });

  const extractAmountValue = (
    value: string | undefined,
    fieldType: 'amount_from' | 'amount_to'
  ) => {
    if (value === FILTER_ALL_VALUE || !value) {
      return undefined;
    }

    if (fieldType === 'amount_from' && value.startsWith('<')) {
      return undefined;
    }

    if (fieldType === 'amount_to' && value.startsWith('>')) {
      return undefined;
    }

    return value.replace(/^[><=]+/, '');
  };

  const body = {
    type: type === FILTER_ALL_VALUE ? undefined : type,
    amount_from: extractAmountValue(amount, 'amount_from'),
    amount_to: extractAmountValue(amount, 'amount_to'),
    date_from: startDate.toFormat('yyyy-MM-dd HH:mm:ss'),
    date_to: endDate.toFormat('yyyy-MM-dd HH:mm:ss'),
    offset: (page - 1) * pageLimit
  };

  return standartPost<GetBonusesHistoryResponse>(
    ENDPOINTS.PAYMENTS.BONUSES_HISTORY,
    body
  ).then(({ data }) => {
    const { pagination, items } = data;
    const { limit, offset, total_count: totalCount } = pagination;
    return camelizeKeys<FormattedGetHistoryResponse>({
      data: items,
      page: offset === null ? 1 : Math.floor(offset / limit) + 1,
      totalPages: Math.ceil(totalCount / limit)
    });
  });
};
