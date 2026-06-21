import { renderHook, waitFor } from '@testing-library/react';
import { getIbanCards } from '@namespace/user';
import { PAYMENT_SERVICE_IDS } from '../../constants';
import { useIbanCards } from './index';

const ibanList = ['iban1', 'iban2'];

jest.mock('@namespace/user', () => ({
  getIbanCards: jest.fn().mockResolvedValue(ibanList)
}));

describe('useIbanCards', () => {
  it('fetches and sets ibanList correctly', async () => {
    const currency = 'USD';
    const { result } = renderHook(() => useIbanCards({ currency }));

    expect(result.current).toEqual([]);

    await waitFor(() => {
      expect(result.current).toEqual(ibanList);
      expect(getIbanCards).toHaveBeenCalledWith({
        payment_instrument_id: PAYMENT_SERVICE_IDS.CASHDESK[0],
        currency
      });
    });
  });
});
