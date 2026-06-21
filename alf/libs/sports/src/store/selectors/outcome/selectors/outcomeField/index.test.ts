import { MockStore } from '../../../../mocks';
import { MockOutcomeA } from '../../../../mocks/outcome';
import { selectOutcomeField } from './index';

describe('selectOutcomeField', () => {
  it('should undefined if store does not have existing outcome by id', () => {
    const selector = selectOutcomeField(111, 'outcomeName');

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return outcome field by id', () => {
    const selector = selectOutcomeField(MockOutcomeA.outcomeId, 'outcomeName');

    const result = selector(MockStore);

    expect(result).toStrictEqual(MockOutcomeA.outcomeName);
  });

  it('should return outcome field by outcome id and path array', () => {
    const selector = selectOutcomeField(MockOutcomeA.outcomeId, [
      'outcomeName'
    ]);

    const result = selector(MockStore);

    expect(result).toStrictEqual(MockOutcomeA.outcomeName);
  });
});
