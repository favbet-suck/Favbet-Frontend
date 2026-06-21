import { MockStore } from '../../../../mocks';
import { MockOutcomeA } from '../../../../mocks/outcome';
import { selectOutcomeById } from './index';

describe('selectOutcomeById', () => {
  it('should return empty object is store does not have outcome by id', () => {
    const selector = selectOutcomeById(111);

    const result = selector(MockStore);

    expect(result).toStrictEqual({});
  });

  it('should return outcome by id', () => {
    const selector = selectOutcomeById(MockOutcomeA.outcomeId);

    const result = selector(MockStore);

    expect(result).toEqual(MockOutcomeA);
  });
});
