import { sortFSByAscendingOrder } from './index';

test('Sort bonuses by ascending order of incomeDepositMin', () => {
  const bonuses = [
    { incomeDepositMin: '50', incomeDepositMax: '100' },
    { incomeDepositMin: '100', incomeDepositMax: '200' },
    { incomeDepositMin: '30', incomeDepositMax: '150' }
  ];

  const sortedBonuses = sortFSByAscendingOrder(bonuses);

  expect(sortedBonuses[0].incomeDepositMin).toBe('30');

  expect(sortedBonuses[sortedBonuses.length - 1].incomeDepositMin).toBe('100');
});

test('Sort empty array of bonuses', () => {
  const bonuses: Array<{
    incomeDepositMin?: string | null;
    incomeDepositMax?: string | null;
  }> = [];
  const sortedBonuses = sortFSByAscendingOrder(bonuses);
  expect(sortedBonuses).toEqual([]);
});

test('Sort array with one bonus', () => {
  const bonuses = [
    {
      incomeDepositMin: '50',
      incomeDepositMax: '100'
    }
  ];
  const sortedBonuses = sortFSByAscendingOrder(bonuses);
  expect(sortedBonuses).toEqual([
    { incomeDepositMin: '50', incomeDepositMax: '100' }
  ]);
});

test('Sort bonuses by ascending order of incomeDepositMin', () => {
  const bonuses = [
    { incomeDepositMin: '100', incomeDepositMax: '100' },
    { incomeDepositMin: '100', incomeDepositMax: '200' },
    { incomeDepositMin: '100', incomeDepositMax: '150' },
    { incomeDepositMin: '100', incomeDepositMax: '300' }
  ];

  const sortedBonuses = sortFSByAscendingOrder(bonuses);

  expect(sortedBonuses[0].incomeDepositMin).toBe('100');
  expect(sortedBonuses[0].incomeDepositMax).toBe('100');

  expect(sortedBonuses[sortedBonuses.length - 1].incomeDepositMin).toBe('100');
  expect(sortedBonuses[sortedBonuses.length - 1].incomeDepositMax).toBe('300');
});
