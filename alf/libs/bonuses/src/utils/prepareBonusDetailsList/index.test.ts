import prepareBonusDetailsList from './index';

describe('prepareBonusDetailsList', () => {
  it('Prepare Bonus details list', () => {
    const details = [
      {
        isDisplay: true,
        name: 'Bonus-1',
        value: 'Bonus value 1'
      },
      {
        isDisplay: false,
        name: 'Bonus-2',
        value: 'Bonus value 2'
      },
      {
        isDisplay: true,
        name: 'Bonus-3',
        value: 'Bonus value 3'
      }
    ];

    const result = prepareBonusDetailsList(details);

    expect(result).toEqual([
      { name: 'Bonus-1', value: 'Bonus value 1' },
      { name: 'Bonus-3', value: 'Bonus value 3' }
    ]);
  });

  it('Details is empty', () => {
    const emptyResult = prepareBonusDetailsList([]);
    expect(emptyResult).toEqual([]);
  });
});
