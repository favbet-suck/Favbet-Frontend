import { camelizeKeys } from 'humps';
import { post } from '@namespace/helpers';
import { getReferences } from '.';

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  post: jest.fn(),
  validateScheme: jest.fn()
}));

const baseUrl = '/service/pds/form_data/get';

describe('getReferences', () => {
  it('should call getReferences with default lang = ""', async () => {
    (post as jest.Mock).mockResolvedValue({ response: {}, status: 'ok' });

    await getReferences();

    expect(post).toHaveBeenCalledWith(baseUrl, {
      lang: ''
    });
  });

  it('should call getReferences with provided lang = "en"', async () => {
    (post as jest.Mock).mockResolvedValue({ response: {}, status: 'ok' });

    await getReferences('en');

    expect(post).toHaveBeenCalledWith(baseUrl, {
      lang: 'en'
    });
  });

  it('should call getReferences and return camelized response', async () => {
    const mockResponse = {
      response: {
        full_country: [],
        locked_country: [],
        reg_country: [],
        phone_codes: [],
        questions: []
      },
      status: 'ok'
    };
    (post as jest.Mock).mockResolvedValue(mockResponse);
    const expected = camelizeKeys(mockResponse.response);

    const result = await getReferences('en');

    expect(result).toEqual(expected);
  });
});
