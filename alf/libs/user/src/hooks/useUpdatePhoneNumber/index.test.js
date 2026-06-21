import { renderHook } from '@testing-library/react';
import { updatePhone } from '../../api';
import { useUserStore } from '../../store';
import { useUpdatePhoneNumber } from './index';

jest.mock('../../api');

describe('useUpdatePhoneNumber', () => {
  const mockPhoneNumber = '+380991713217';

  beforeEach(() => {
    useUserStore.setState({ id: 107230 });
  });

  it('should update phone number', async () => {
    updatePhone.mockResolvedValueOnce(true);

    const { result } = renderHook(() => useUpdatePhoneNumber());

    const updatePhoneNumber = result.current;
    const updatedPhoneNumberPromise = updatePhoneNumber(mockPhoneNumber);
    const updatedPhoneNumber = await updatedPhoneNumberPromise;

    expect(updatedPhoneNumber).toBe(mockPhoneNumber);
    expect(updatePhone).toHaveBeenCalledWith(mockPhoneNumber, 107230);
  });

  it('should return error', async () => {
    updatePhone.mockResolvedValueOnce(false);

    const { result } = renderHook(() => useUpdatePhoneNumber());

    const updatePhoneNumber = result.current;

    await expect(updatePhoneNumber(mockPhoneNumber)).rejects.toThrow(
      'accounting_error_134'
    );
    expect(updatePhone).toHaveBeenCalledWith(mockPhoneNumber, 107230);
  });
});
