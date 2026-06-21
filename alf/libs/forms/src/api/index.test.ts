import { get } from '@namespace/helpers';
import {
  getCurrencyRegistration,
  getServicesCurrencyRegistration
} from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  get: jest.fn()
}));

const getMock = jest.mocked(get);

describe('getServicesCurrencyRegistration', () => {
  it('should call getServicesCurrencyRegistration', async () => {
    const mockResponse = {
      response: ['']
    };

    getMock.mockResolvedValueOnce(mockResponse);

    const result = await getServicesCurrencyRegistration({
      country: 'UA',
      currency: 'UAH'
    });

    expect(getMock).toHaveBeenCalledWith(
      `/accounting/api/v1/lists/services-for-registration?country=UA&currency=UAH`
    );
    expect(result).toEqual(mockResponse.response);
  });
});

describe('getCurrencyRegistration', () => {
  it('should call getCurrencyRegistration', async () => {
    const mockResponse = {
      response: ['']
    };
    getMock.mockResolvedValueOnce(mockResponse);

    const result = await getCurrencyRegistration({ country: 'UA' });

    expect(getMock).toHaveBeenCalledWith(
      `/accounting/api/v1/lists/currencies-for-registration?country=UA`
    );
    expect(result).toEqual(mockResponse.response);
  });
});
