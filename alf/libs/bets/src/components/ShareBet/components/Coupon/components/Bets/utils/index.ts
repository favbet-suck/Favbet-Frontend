import { formatters } from '@namespace/i18n';
import { BET_RESULT_STATUS } from '../../../../../../../constants';
import { BetElement } from '../../../../../../../store';

export const getFormatedDate = ({
  value,
  f
}: {
  value: number;
  f: ReturnType<typeof formatters>;
}) => {
  const FORMATS = f.getFormats();

  return f
    .getDateTime({
      date: value * 1000
    })
    .toFormat(`${FORMATS.dd_MM} | ${FORMATS.EVENTS_DETAILS_TIME}`);
};

const BET_STATUS_PRIORITY_MAP: Record<string, number> = {
  [BET_RESULT_STATUS.WIN]: 1,
  [BET_RESULT_STATUS.LOSE]: 2,
  [BET_RESULT_STATUS.UNDEFINED]: 3
};

const sortStatsByStatusPriority = (stats: [string, number][]) =>
  [...stats].sort(([status1], [status2]) =>
    BET_STATUS_PRIORITY_MAP[status1] && BET_STATUS_PRIORITY_MAP[status2]
      ? BET_STATUS_PRIORITY_MAP[status1] - BET_STATUS_PRIORITY_MAP[status2]
      : 1
  );

export const getSummaryStats = (
  bets: BetElement[],
  t: (key: string) => string
) => {
  const summaryStats = bets.reduce((acc: Record<string, number>, bet) => {
    const key = String(bet.carditemResult ?? '');
    return {
      ...acc,
      [key]: acc[key] ? acc[key] + 1 : 1
    };
  }, {});

  return sortStatsByStatusPriority(Object.entries(summaryStats))
    .map(([key, value]) => `${value} ${t(`bets.betsSport.status.${key}`)}`)
    .join(' | ');
};
