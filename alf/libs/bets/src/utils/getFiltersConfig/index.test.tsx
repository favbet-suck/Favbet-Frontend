import { getFiltersConfig } from './index';

jest.mock('../../constants', () => ({
  BETS_STATUS_FILTER: [{ value: 1, label: 'betsStatusFilter' }],
  BETS_TYPE_FILTER: [{ value: 1, label: 'betsTypeFilter' }],
  BET_TYPES: { ALL: 1 },
  SIMPLE_BETS_TYPE_FILTER: [{ value: 1, label: 'betsTypeFilter' }]
}));

jest.mock('@namespace/common', () => ({
  DateSelect: () => <div data-testid="date-option" />,
  DATE_FILTER: '',
  FILTER_ALL_VALUE: 'FILTER_ALL_VALUE'
}));

const dateFilterOptions = [{ value: '1', label: 'dateFilter' }];

describe('libs/bets/utils/getFiltersConfig', () => {
  it('should return valid data', () => {
    const t = (value: string) => value;
    const data = {
      t,
      maxMinDate: { years: 3 },
      dateFilter: dateFilterOptions,
      amountFilter: [
        {
          value: '1',
          label: 'amountFilter'
        }
      ],
      payoutFilter: [
        {
          value: '1',
          label: 'payoutFilter'
        }
      ]
    };
    const result = getFiltersConfig(data);
    const expected = [
      {
        label: 'bets.betsSport.filter.dateRange',
        key: 'dateOptionId',
        options: dateFilterOptions,
        defaultValue: '2',
        Component: expect.anything(),
        componentProps: { isWithDateRange: true, maxMinDate: { years: 3 } }
      },
      {
        label: 'bets.betsSport.filter.status',
        defaultValue: 'FILTER_ALL_VALUE',
        key: 'resultStatus',
        options: [{ value: 1, label: 'betsStatusFilter' }]
      },
      {
        defaultValue: '1',
        label: 'bets.betsSport.filter.bidType',
        key: 'cardType',
        options: [{ value: 1, label: 'betsTypeFilter' }]
      },
      {
        defaultValue: 'FILTER_ALL_VALUE',
        label: 'bets.betsSport.filter.amount',
        key: 'cardIn',
        options: [
          {
            value: 'FILTER_ALL_VALUE',
            label: 'personalOffice.filter.options.betsSport.bets.all'
          },
          {
            value: '1',
            label: 'amountFilter'
          }
        ]
      },
      {
        defaultValue: 'FILTER_ALL_VALUE',
        label: 'bets.betsSport.filter.payout',
        key: 'cardOut',
        options: [
          {
            value: 'FILTER_ALL_VALUE',
            label: 'personalOffice.filter.options.betsSport.payout.all'
          },
          {
            value: '1',
            label: 'payoutFilter'
          }
        ]
      }
    ];

    expect(result).toEqual(expected);
  });
});
