import { normalizeAccountStatuses } from './index';

describe('user/src/utils/normalizeAccountStatuses', () => {
  it('normalizeAccountStatuses should return normalized data', () => {
    const mockAccountStatuses = [
      {
        alias: 'LOYALTY_LOCKED',
        shift: 7,
        value: false
      },
      {
        alias: 'NOT_VERIFIED',
        shift: 9,
        value: false
      }
    ];
    const result = normalizeAccountStatuses(mockAccountStatuses);

    expect(result).toEqual({ isNotVerified: false });
  });

  it('normalizeAccountStatuses with empty data', () => {
    const result = normalizeAccountStatuses();

    expect(result).toEqual({});
  });
});
