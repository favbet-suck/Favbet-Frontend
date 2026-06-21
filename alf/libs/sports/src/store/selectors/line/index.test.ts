import { MockStore } from '../../mocks';
import { MockLinesState } from '../../mocks/lines';
import { selectLineByKey } from './index';

describe('selectLineByKey', () => {
  it('should return undefined if line not exist by key', () => {
    const selector = selectLineByKey('test');

    const result = selector(MockStore);

    expect(result).toBeUndefined();
  });

  it('should return line by key', () => {
    const selector = selectLineByKey('popularBets-85');

    const result = selector(MockStore);

    expect(result).toStrictEqual(MockLinesState['popularBets-85']);
  });
});
