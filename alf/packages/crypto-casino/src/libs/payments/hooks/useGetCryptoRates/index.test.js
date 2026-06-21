import { act } from '@testing-library/react';
import { asyncAttempt } from '@namespace/helpers';
import { useGetCryptoRates } from '.';

jest.mock('@namespace/helpers');
jest.mock('../../api', () => ({
  getCurrencyQuote: jest.fn()
}));

describe('useGetCryptoRates', () => {
  let renderData;

  beforeEach(() => {
    renderData = {
      getHook: () => useGetCryptoRates()
    };
  });

  it('should initialize with quotesInfo as null and isLoading as false', async () => {
    const { result } = global.renderHookWithProps(renderData);

    await act(async () => {});

    expect(result.current.quotesInfo).toBe(null);
    expect(result.current.isLoading).toBe(false);
    expect(typeof result.current.getQuotes).toBe('function');
  });

  it('should set isLoading to true while fetching data', async () => {
    asyncAttempt.mockReturnValue(new Promise(() => {}));
    const { result } = global.renderHookWithProps(renderData);

    act(() => {
      result.current.getQuotes({ currency: 'USD' });
    });

    await act(async () => {});

    expect(result.current.isLoading).toBe(true);
  });

  it('should update quotesInfo on successful API response', async () => {
    const mockResponse = { BTC: 50000, ETH: 4000 };
    asyncAttempt.mockResolvedValue([null, { response: mockResponse }]);
    const { result } = global.renderHookWithProps(renderData);

    await act(async () => {
      await result.current.getQuotes({ currency: 'USD' });
    });

    expect(result.current.quotesInfo).toEqual({ response: mockResponse });
    expect(result.current.isLoading).toBe(false);
  });

  it('should handle API error by setting quotesInfo to null', async () => {
    const mockError = new Error('API error');
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    asyncAttempt.mockResolvedValue([mockError, null]);
    const { result } = global.renderHookWithProps(renderData);

    await act(async () => {
      await result.current.getQuotes({ currency: 'USD' });
    });

    expect(result.current.quotesInfo).toBe(null);
    expect(result.current.isLoading).toBe(false);
    expect(consoleSpy).toHaveBeenCalledWith(
      'Error loading crypto rate:',
      mockError
    );
    consoleSpy.mockRestore();
  });

  it('should not fetch if already loading', async () => {
    asyncAttempt.mockReturnValue(new Promise(() => {}));
    const { result } = global.renderHookWithProps(renderData);

    act(() => {
      result.current.getQuotes({ currency: 'USD' });
    });

    await act(async () => {});
    expect(result.current.isLoading).toBe(true);

    const callCount = asyncAttempt.mock.calls.length;

    act(() => {
      result.current.getQuotes({ currency: 'EUR' });
    });

    await act(async () => {});

    expect(asyncAttempt.mock.calls.length).toBe(callCount);
  });
});
