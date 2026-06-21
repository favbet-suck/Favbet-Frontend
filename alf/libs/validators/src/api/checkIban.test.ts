import { camelizeKeys } from 'humps';
import { postAsUriParameters } from '@namespace/helpers';
import { checkIban } from './checkIban';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest.fn()
}));

const postAsUriParametersMock = postAsUriParameters as jest.Mock;
const camelizeKeysMock = camelizeKeys as jest.Mock;

describe('checkIban', () => {
  const mockIban = 'UA313375745668275292345416488';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return object with error', async () => {
    const mockResponse = {
      iban: { error: 'no' }
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const response = await checkIban(mockIban);

    expect(response).toEqual({ error: false, errorCode: '' });
  });

  it('should return an object with error about invalid format', async () => {
    const mockErrorCode = 'invalid_iban_format';

    const mockResponse = {
      iban: { error: 'yes', errorCode: mockErrorCode }
    };

    postAsUriParametersMock.mockResolvedValueOnce(mockResponse);
    camelizeKeysMock.mockReturnValueOnce(mockResponse);

    const response = await checkIban(mockIban);

    expect(response).toEqual({ error: true, errorCode: mockErrorCode });
  });
});
