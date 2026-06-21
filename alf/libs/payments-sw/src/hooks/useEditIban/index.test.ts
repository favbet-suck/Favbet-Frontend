import { act, renderHook } from '@testing-library/react';
import { editIban } from '../../api/editIban';
import { useEditIban } from './index';

const mockErrorNotification = jest.fn();
const mockSuccessNotification = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: () => ({
    errorNotification: mockErrorNotification,
    successNotification: mockSuccessNotification
  })
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, params) => {
    try {
      const result = await fn(params);
      return [null, result];
    } catch (error) {
      return [error, null];
    }
  })
}));

jest.mock('../../api/editIban', () => ({
  editIban: jest.fn()
}));

describe('useEditIban', () => {
  const mockParams = {
    old: 'DE8937040044053201300',
    new: 'DE8937040044053201301',
    service_id: 1
  };

  it('should show error notification when IBAN length is invalid', async () => {
    const { result } = renderHook(() => useEditIban());
    const invalidParams = {
      ...mockParams,
      new: 'DE893704004405320130'
    };

    await act(async () => {
      await result.current.updateIban(invalidParams);
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'web.personaloffice.withdrawal.iban.failure.message'
    );
  });

  it('should show success notification when IBAN is updated successfully', async () => {
    const mockResponse = { success: true };
    (editIban as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useEditIban());

    await act(async () => {
      await result.current.updateIban(mockParams);
    });

    expect(mockSuccessNotification).toHaveBeenCalledWith(
      'web.personaloffice.withdrawal.iban.success.message'
    );
  });

  it('should show error notification when IBAN is blocked by risk', async () => {
    const mockError = {
      errorCode: 'ext_pay_sys_err_9'
    };
    (editIban as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditIban());

    await act(async () => {
      await result.current.updateIban(mockParams);
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'web.personaloffice.withdrawal.iban.blocked.message'
    );
  });

  it('should show error notification when IBAN is already in use', async () => {
    const mockError = {
      errorCode: 'ext_pay_sys_err_13'
    };
    (editIban as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditIban());

    await act(async () => {
      await result.current.updateIban(mockParams);
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'web.personaloffice.withdrawal.iban.already.in.use.message'
    );
  });

  it('should show error notification when user has pending operations', async () => {
    const mockError = {
      errorCode: 'ext_pay_sys_err_14'
    };
    (editIban as jest.Mock).mockRejectedValue(mockError);

    const { result } = renderHook(() => useEditIban());

    await act(async () => {
      await result.current.updateIban(mockParams);
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'web.personaloffice.withdrawal.iban.pending.operations.message'
    );
  });
});
