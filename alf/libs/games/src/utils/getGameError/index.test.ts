import { ErrorCode, getGameError } from '.';

describe('getGameError', () => {
  it('should return value from errorsMap', () => {
    expect(getGameError('ihub_1003' as ErrorCode)).toBe(
      `casino.gameContainer.error.noActiveWallet`
    );
  });
  it('should return value from errorsMap', () => {
    expect(getGameError(9999 as unknown as ErrorCode)).toBe(
      `casino.gameContainer.error.9999`
    );
    expect(getGameError('ddd' as ErrorCode)).toBe(
      `casino.gameContainer.error.ddd`
    );
    expect(getGameError(undefined as unknown as ErrorCode)).toBe(
      `casino.gameContainer.error.undefined`
    );
  });
});
