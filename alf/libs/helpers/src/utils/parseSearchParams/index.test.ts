import { parseSearchParams } from './index';

const paramsA = '?sports=true';
const paramsB = '?sports=true&testArray=[1,2,3]';

describe('parseSearchParams', () => {
  it('check return value if search params "?sports=true"', () => {
    expect(parseSearchParams(paramsA)).toEqual({
      sports: 'true'
    });
  });
  it('check return value if search params "?sports=true&testArray=[1,2,3]"', () => {
    expect(parseSearchParams(paramsB)).toEqual({
      sports: 'true',
      testArray: '[1,2,3]'
    });
  });
});
