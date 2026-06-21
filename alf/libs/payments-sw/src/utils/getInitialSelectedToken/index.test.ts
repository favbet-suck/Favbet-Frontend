import { Token } from '../../api/tokens/types';
import { getInitialSelectedToken } from '.';

describe('getInitialSelectedToken', () => {
  it('should return an empty string if userTokens is empty', () => {
    const userTokens: Token[] = [];
    expect(getInitialSelectedToken(userTokens)).toEqual('');
  });

  it('should return an empty string if userTokens is undefined', () => {
    const userTokens = undefined;

    expect(getInitialSelectedToken(userTokens)).toEqual('');
  });

  it('should return the paymentToken of the first token if userTokens is not empty', () => {
    const userTokens: Token[] = [
      { paymentToken: 'token1', name: '111****2222' },
      { paymentToken: 'token2', name: '222****3333' }
    ];
    expect(getInitialSelectedToken(userTokens)).toEqual('token1');
  });

  it('should return an empty string if userTokens is null', () => {
    const userTokens = null;

    // @ts-expect-error Intentionally testing with an invalid function arguments type to simulate runtime scenarios
    expect(getInitialSelectedToken(userTokens)).toBe('');
  });

  it('should handle cases where the first token has no paymentToken field', () => {
    const userTokens: Partial<Token>[] = [{ name: '111****2222' }];

    // @ts-expect-error Intentionally testing with an invalid Token structure to simulate runtime scenarios
    expect(getInitialSelectedToken(userTokens)).toEqual('');
  });

  it('should handle cases where the first token has paymentToken as null', () => {
    const userTokens = [{ paymentToken: null, otherField: 'value1' }];

    // @ts-expect-error Intentionally testing with an invalid Token structure to simulate runtime scenarios
    expect(getInitialSelectedToken(userTokens)).toEqual('');
  });

  it('should handle cases where the first token has paymentToken as undefined', () => {
    const userTokens = [{ paymentToken: undefined, otherField: 'value1' }];

    // @ts-expect-error Intentionally testing with an invalid Token structure to simulate runtime scenarios
    expect(getInitialSelectedToken(userTokens)).toEqual('');
  });
});
