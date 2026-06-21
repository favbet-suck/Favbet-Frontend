import { stringifySearchParams } from './index';

describe('test stringifySearchParams', () => {
  it('should should return work correctly without params', async () => {
    const result = stringifySearchParams({});

    expect('').toEqual(result);
  });
  it('should work correctly with params', async () => {
    const result = stringifySearchParams({
      hello: 'i`m test',
      and: 'I`m working',
      number: 36,
      boolean: true
    });

    expect('hello=i%60m+test&and=I%60m+working&number=36&boolean=true').toEqual(
      result
    );
  });
});
