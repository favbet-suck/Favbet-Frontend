import { clearRedirectAction } from './index';

const mockGetSessionStorageValue = jest.fn();
const mockRemoveSessionStorageItem = jest.fn();

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: (...args: unknown[]) =>
    mockGetSessionStorageValue(...args),
  removeSessionStorageItem: (...args: unknown[]) =>
    mockRemoveSessionStorageItem(...args),
  SESSION_STORAGE_KEYS: {
    REDIRECT_URL: '/sports'
  }
}));

describe('libs/common/utils/clearRedirectAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('clears redirect url when present', () => {
    mockGetSessionStorageValue.mockReturnValue('/casino');

    const result = clearRedirectAction();

    expect(mockGetSessionStorageValue).toHaveBeenCalledWith('/sports', '');
    expect(mockRemoveSessionStorageItem).toHaveBeenCalledWith('/sports');
    expect(result).toBe('/casino');
  });

  it('does not clear redirect url when missing', () => {
    mockGetSessionStorageValue.mockReturnValue('');

    const result = clearRedirectAction();

    expect(mockRemoveSessionStorageItem).not.toHaveBeenCalled();
    expect(result).toBe('');
  });
});
