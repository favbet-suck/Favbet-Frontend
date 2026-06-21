import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';
import { excludedPrewagerGamesList } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  post: jest.fn()
}));

describe('excludedPrewagerGamesList', () => {
  const slug = 'test-slug';
  const apiResponse: IApiResponse<{ gameIds: string[] }> = {
    status: 'success',
    data: { gameIds: ['game1', 'game2'] }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call post with the correct URL and payload', async () => {
    (post as jest.Mock).mockResolvedValueOnce(apiResponse);

    const result = await excludedPrewagerGamesList(slug);

    expect(post).toHaveBeenCalledWith('/service/GM/public/game-list', { slug });
    expect(result).toEqual(apiResponse);
  });

  it('should handle API errors correctly', async () => {
    const error = new Error('Network Error');
    (post as jest.Mock).mockRejectedValueOnce(error);

    await expect(excludedPrewagerGamesList(slug)).rejects.toThrow(
      'Network Error'
    );
  });
});
