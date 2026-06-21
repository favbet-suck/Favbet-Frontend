import { post } from '@namespace/helpers';
import { unsetLimits } from './index';
import { UnsetLimitsRecord } from './types';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn()
}));
jest.mock('../apiRoutes', () => ({
  apiRoutes: {
    unsetLimits: jest.fn(() => '/unset-limits')
  }
}));

describe('unsetLimits', () => {
  const mockPost = jest.mocked(post);

  const mockResponseData = { success: true, data: 'mockedData' };

  beforeEach(() => {
    jest.clearAllMocks();
    mockPost.mockResolvedValue(mockResponseData);
  });

  it('should return correct response', async () => {
    const body: UnsetLimitsRecord[] = [
      { type: 'max_deposit', id: 123, reason: 'Test reason' },
      { type: 'max_loss' }
    ];

    const result = await unsetLimits(body);

    expect(result).toEqual(mockResponseData);
  });

  it('should call post with the correct parameters', async () => {
    const body: UnsetLimitsRecord[] = [
      { type: 'max_deposit', id: 123, reason: 'Test reason' },
      { type: 'max_loss' }
    ];

    await unsetLimits(body);

    expect(mockPost).toHaveBeenCalledWith({
      url: '/unset-limits',
      body,
      mode: 'cors'
    });
  });

  it('should propagate errors from the post request', async () => {
    const body: UnsetLimitsRecord[] = [
      { type: 'max_loss', id: 456, reason: 'Another test reason' }
    ];
    const mockError = new Error('Network error');
    mockPost.mockRejectedValue(mockError);

    await expect(unsetLimits(body)).rejects.toThrow(mockError);
  });
});
