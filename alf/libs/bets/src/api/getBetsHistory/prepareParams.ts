import { isUndefined } from 'lodash-es';
import { FILTER_ALL_VALUE, getDateOptionIdDates } from '@namespace/common';
import { DATE_FORMATS_TYPES } from '@namespace/i18n';
import { formatSum } from '../../utils/formatSum';
import { GetBetsHistoryParams, GetBetsHistorySocketParams } from './types';

const { assign } = Object;

export const prepareParams: (
  args: GetBetsHistoryParams
) => GetBetsHistorySocketParams = ({
  page = 1,
  startDate: startDateProp,
  endDate: endDateProp,
  dateOptionId,
  startDateDone,
  endDateDone,
  resultStatus,
  cardType,
  cardIn,
  cardOut,
  services = []
}) => {
  const params: GetBetsHistorySocketParams = { page };

  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });

  if (startDate) {
    params.dt_start = startDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  }

  if (endDate) {
    params.dt_end = endDate.toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);
  }

  if (startDateDone && endDateDone) {
    assign(params, {
      dt_done_start: startDateDone,
      dt_done_end: endDateDone
    });
  }

  if (!isUndefined(resultStatus) && resultStatus !== FILTER_ALL_VALUE) {
    params.result_status = resultStatus;
  }

  if (!isUndefined(cardType) && cardType !== FILTER_ALL_VALUE) {
    params.cardcontainer_cc_type =
      cardType.toString() === '3' ? [3, 4] : Number(cardType); // for systems & multisystems
  }

  if (!isUndefined(cardIn) && cardIn !== FILTER_ALL_VALUE) {
    assign(params, formatSum('in', cardIn));
  }

  if (!isUndefined(cardOut) && cardOut !== FILTER_ALL_VALUE) {
    assign(params, formatSum('out', cardOut));
  }

  params.service_id = services;
  return params;
};
