import { convertOutcomeName } from './index';

jest.mock('@namespace/analytics', () => ({}));

jest.mock('@namespace/common', () => ({
  isOdd: (value: number) => Math.abs(value % 2) === 1
}));

describe('bets/utils', () => {
  it('convertOutcomeName with default data', async () => {
    const result = convertOutcomeName();
    expect(result).toEqual('');
  });

  it('convertOutcomeName with outcomeName=-0.5 and isAlwaysShowParam=false', async () => {
    const result = convertOutcomeName('-0.5');
    expect(result).toEqual('-0.5');
  });

  it('convertOutcomeName with outcomeName=(1) and isAlwaysShowParam=false', async () => {
    const result = convertOutcomeName('(1)');
    expect(result).toEqual('');
  });

  it('convertOutcomeName with outcomeName=(-1) and isAlwaysShowParam=false', async () => {
    const result = convertOutcomeName('(-1)');
    expect(result).toEqual('(1)');
  });

  it('convertOutcomeName with outcomeName=(X-1) and isAlwaysShowParam=false', async () => {
    const result = convertOutcomeName('(X1)');
    expect(result).toEqual('(X1)');
  });
});
