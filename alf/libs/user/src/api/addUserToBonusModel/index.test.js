import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import addUserToBonusModel from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

const userId = '88';
const bonusModelId = '17';
const mockResponse = {};
const camelizeKeysResult = {};

post.mockResolvedValue(mockResponse);
camelizeKeys.mockReturnValue(camelizeKeysResult);

describe('user/src/api/addUserToBonusModel', () => {
  it('should call post and camelizeKeys with correct data', async () => {
    const data = await addUserToBonusModel({ userId, bonusModelId });

    expect(post).toHaveBeenCalledWith(
      '/service/crm_proxy/crm_api/gamegate/addbonusmodelparticipant',
      {
        user_id: userId,
        bonus_model_id: bonusModelId
      },
      { 'Content-Type': 'application/json' },
      'include',
      'same-origin'
    );
    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse);
    expect(data).toBe(camelizeKeysResult);
  });
});
