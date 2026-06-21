import { getAsJson } from '@namespace/helpers';
import { getPaymentRedirectMap, PaymentRedirectMap } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getAsJson: jest.fn()
}));

describe('payments-sw/api/getPaymentRedirectMap', () => {
  beforeEach(() => {
    jest.spyOn(Date, 'now').mockReturnValue(1234567890);
  });

  it('should call getAsJson with correct URL including timestamp', async () => {
    const mockResponse: PaymentRedirectMap = {
      1: { deposit: 2, withdraw: 3 },
      4: { deposit: 5 }
    };
    (getAsJson as jest.Mock).mockResolvedValue(mockResponse);

    await getPaymentRedirectMap();

    expect(getAsJson).toHaveBeenCalledWith(
      '/minio/payredirect/payment_redirects.json?timestamp=1234567890'
    );
  });

  it('should return the payment redirect map when data is available', async () => {
    const mockResponse: PaymentRedirectMap = {
      1: { deposit: 2, withdraw: 3 },
      4: { deposit: 5 },
      6: { withdraw: 7 }
    };
    (getAsJson as jest.Mock).mockResolvedValue(mockResponse);

    const result = await getPaymentRedirectMap();

    expect(result).toEqual(mockResponse);
  });

  it('should return empty object when data is null', async () => {
    (getAsJson as jest.Mock).mockResolvedValue(null);

    const result = await getPaymentRedirectMap();

    expect(result).toEqual({});
  });

  it('should return empty object when data is undefined', async () => {
    (getAsJson as jest.Mock).mockResolvedValue(undefined);

    const result = await getPaymentRedirectMap();

    expect(result).toEqual({});
  });

  it('should return empty object when getAsJson throws an error', async () => {
    const error = new Error('Network error');
    (getAsJson as jest.Mock).mockRejectedValue(error);

    const result = await getPaymentRedirectMap();

    expect(result).toEqual({});
  });

  it('should return empty object when getAsJson rejects with non-Error', async () => {
    (getAsJson as jest.Mock).mockRejectedValue('String error');

    const result = await getPaymentRedirectMap();

    expect(result).toEqual({});
  });

  it('should handle empty payment redirect map', async () => {
    const mockResponse: PaymentRedirectMap = {};
    (getAsJson as jest.Mock).mockResolvedValue(mockResponse);

    const result = await getPaymentRedirectMap();

    expect(result).toEqual({});
  });

  it('should use current timestamp in URL', async () => {
    const timestamp = 1000000000;

    jest.spyOn(Date, 'now').mockReturnValue(timestamp);
    (getAsJson as jest.Mock).mockResolvedValue({});

    await getPaymentRedirectMap();

    expect(getAsJson).toHaveBeenCalledWith(
      `/minio/payredirect/payment_redirects.json?timestamp=${timestamp}`
    );
  });
});
