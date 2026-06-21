import { act, renderHook } from '@testing-library/react';
import { getTaxes } from '../../api/taxes';
import { usePaymentsStore } from '../../store';
import { formatErrorMessage } from '../../utils';
import { useTaxApi } from './index';

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({}),
  STORE_PROPS: {},
  useGetPaymentService: jest.fn().mockReturnValue({ currency: 'RON' })
}));

let mockT: jest.Mock;

jest.mock('@namespace/i18n', () => {
  mockT = jest.fn();
  return {
    useI18n: jest.fn().mockReturnValue({
      t: mockT
    })
  };
});

let mockErrorNotification: jest.Mock;

jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      errorNotification: mockErrorNotification
    }))
  };
});

jest.mock('../../utils', () => ({
  formatErrorMessage: jest.fn((value) => value)
}));

jest.mock('../../api/taxes', () => ({
  getTaxes: jest.fn()
}));

const activeServiceId = 0;
const activePaymentType = 'deposit';

describe('useTaxApi', () => {
  it('loadTaxes callback should call getTaxes and pass proper parameters', async () => {
    const mockLoadTaxes = getTaxes;
    (usePaymentsStore as unknown as jest.Mock).mockImplementation(() => ({
      activeServiceId,
      activePaymentType
    }));
    const { result } = renderHook(() => useTaxApi());

    const { loadTaxes, isFetching } = result.current;
    const amount = 10;
    const paymentType = 'deposit';
    const currency = 'RON';

    await loadTaxes(amount);

    expect(mockLoadTaxes).toHaveBeenCalledTimes(1);
    expect(mockLoadTaxes).toHaveBeenCalledWith({
      amount,
      currency,
      serviceId: activeServiceId,
      paymentType
    });
    expect(isFetching).toBeFalsy();

    await act(() => Promise.resolve());
  });

  it('loadTaxes callback should show error msg in case of error', async () => {
    const mockLoadTaxes = (getTaxes as jest.Mock).mockImplementationOnce(() => {
      // eslint-disable-next-line no-throw-literal
      throw { errorCode: 1 };
    });
    (usePaymentsStore as unknown as jest.Mock).mockImplementation(() => ({
      activeServiceId
    }));
    const { result } = renderHook(() => useTaxApi());

    const { loadTaxes, isFetching } = result.current;
    const amount = 10;

    await loadTaxes(amount);

    expect(mockLoadTaxes).toHaveBeenCalledTimes(1);
    expect(mockErrorNotification).toHaveBeenCalledTimes(1);
    expect(mockT).toHaveBeenCalledTimes(1);
    expect(formatErrorMessage).toHaveBeenCalledTimes(1);
    expect(isFetching).toBeFalsy();

    await act(() => Promise.resolve());
  });
});
