import { checkUsername } from './checkUsername';

describe('checkUsername', () => {
  const mockUsername = 'testUser';

  beforeEach(() => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: jest.fn().mockResolvedValue({ username: { error: 'no' } })
    } as unknown as Response);
  });

  it('should run checkUsername', async () => {
    const response = await checkUsername(mockUsername);

    expect(response).toEqual({ error: false, errorCode: '' });
  });

  it('should return an object with error', async () => {
    const mockErrorCode = 'username_taken';

    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        username: { error: 'yes', errorCode: mockErrorCode }
      })
    } as unknown as Response);

    const response = await checkUsername(mockUsername);

    expect(response).toEqual({ error: true, errorCode: mockErrorCode });
  });
});
