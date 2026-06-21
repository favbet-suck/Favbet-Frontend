import { MockStore } from '../../mocks';
import { MockLinesState } from '../../mocks/lines';
import { selectLineField } from './index';

describe('selectLineField', () => {
  const field = 'offset';

  it('should return undefined, if line key not exist in store', () => {
    const selector = selectLineField('test', field);

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return selected field', () => {
    const selector = selectLineField('popularBets-85', field);

    const result = selector(MockStore);

    expect(result).toStrictEqual(MockLinesState['popularBets-85'][field]);
  });
});
