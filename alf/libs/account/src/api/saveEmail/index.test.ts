import { postAsJson } from '@namespace/helpers';
import { saveEmail } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  postAsJson: jest.fn()
}));

describe('libs/account/src/api/saveEmail', () => {
  const mockedPostAsJson = postAsJson as jest.Mock;

  beforeEach(() => {
    mockedPostAsJson.mockClear();
  });

  it('should call postAsJson with correct url and payload', () => {
    const email = 'test@example.com';

    saveEmail(email);

    expect(mockedPostAsJson).toHaveBeenCalledWith(
      '/service/pds/v1/users/save_email',
      { email }
    );
  });

  it('should return whatever postAsJson resolves to', async () => {
    const mockResponse = { success: true };
    mockedPostAsJson.mockResolvedValueOnce(mockResponse);

    const result = await saveEmail('john@example.com');

    expect(result).toBe(mockResponse);
  });
});
