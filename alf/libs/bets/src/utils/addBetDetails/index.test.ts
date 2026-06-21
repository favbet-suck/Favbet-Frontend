import { addBetDetails } from './index';

describe('bets/addBetDetails', () => {
  it('should return object with valid data', () => {
    const elements = [
      {
        categoryName: 'categoryName1',
        eventName: 'eventName1',
        tournamentName: 'tournamentName1',
        sportName: 'sportName',
        resultTypeName: 'resultTypeName',
        marketTemplateId: 'marketTemplateId'
      }
    ];
    const result = addBetDetails(elements);
    const expected = {
      categoryNames: ['categoryName1'],
      eventNames: ['eventName1'],
      tournamentNames: ['tournamentName1'],
      sportNames: ['sportName'],
      resultTypeNames: ['resultTypeName'],
      marketTemplateIds: ['marketTemplateId']
    };

    expect(result).toStrictEqual(expected);
  });
});
