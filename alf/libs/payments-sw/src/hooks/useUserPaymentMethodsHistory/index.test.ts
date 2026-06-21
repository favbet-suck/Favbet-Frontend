import { renderHook } from '@testing-library/react';
import { MOBILE_MONEY_KYIVSTAR_SERVICE_ID } from '../../constants';
import { PaymentType } from '../../types/common';
import { PaymentService } from '../../types/paymentService';
import { useGetUsedSIDList } from '../useGetUsedSIDList';
import { usePSDescriptions } from '../usePSDescriptions';
import { useUserPaymentMethodsHistory } from './index';

jest.mock('../useGetUsedSIDList');
jest.mock('../usePSDescriptions');

describe('useUserPaymentMethodsHistory', () => {
  it('should filter out MOBILE_MONEY_KYIVSTAR_SERVICE_ID and maps serviceIds to descriptions', () => {
    const usedSIDList = [1, 2, MOBILE_MONEY_KYIVSTAR_SERVICE_ID];
    const psDescriptions = {
      1: { name: 'Service 1' },
      2: { name: 'Service 2' }
    };
    const expected = [
      { value: '1', label: 'Service 1' },
      { value: '2', label: 'Service 2' }
    ];

    (useGetUsedSIDList as jest.Mock).mockReturnValue(usedSIDList);
    (usePSDescriptions as jest.Mock).mockReturnValue(psDescriptions);

    const { result } = renderHook(() => useUserPaymentMethodsHistory());

    expect(result.current).toEqual(expected);
  });

  it('should return an empty array when no used SID list is provided', () => {
    const expected: Record<number, PaymentService<PaymentType>> = [];

    (useGetUsedSIDList as jest.Mock).mockReturnValue([]);
    (usePSDescriptions as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useUserPaymentMethodsHistory());

    expect(result.current).toEqual(expected);
  });

  it('should return a mapped list when there are no descriptions for some serviceIds', () => {
    const usedSIDList = [1, 2];
    const psDescriptions = {
      1: { name: 'Service 1' }
    };
    const expected = [
      { value: '1', label: 'Service 1' },
      { value: '2', label: '' }
    ];

    (useGetUsedSIDList as jest.Mock).mockReturnValue(usedSIDList);
    (usePSDescriptions as jest.Mock).mockReturnValue(psDescriptions);

    const { result } = renderHook(() => useUserPaymentMethodsHistory());

    expect(result.current).toEqual(expected);
  });

  it('should return a mapped list with stringified service IDs', () => {
    const usedSIDList = [3];
    const psDescriptions = {
      3: { name: 'Service 3' }
    };
    const expected = [{ value: '3', label: 'Service 3' }];

    (useGetUsedSIDList as jest.Mock).mockReturnValue(usedSIDList);
    (usePSDescriptions as jest.Mock).mockReturnValue(psDescriptions);

    const { result } = renderHook(() => useUserPaymentMethodsHistory());

    expect(result.current).toEqual(expected);
  });
});
