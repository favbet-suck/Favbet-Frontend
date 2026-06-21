import { act, renderHook } from '@testing-library/react';
import { updateUser } from '../../api';
import { useUpdateUser } from './index';

jest.mock('../../api', () => ({
  updateUser: jest.fn()
}));

describe('useUpdateUser', () => {
  const updatedUserData = {
    firstName: 'Test',
    middleName: 'Test',
    lastName: 'Test',
    sex: 'Male',
    title: 'Male',
    countryId: '101',
    birthday: '1995-09-22',
    secretQuestion: 'Test'
  };

  it('should return user data', async () => {
    const mockResponse = { response: true };
    updateUser.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useUpdateUser());

    await act(async () => {
      const updateUserFn = result.current;

      const updatedUser = await updateUserFn(updatedUserData);

      expect(updatedUser).toEqual({
        firstName: 'Test',
        middleName: 'Test',
        lastName: 'Test',
        sex: 'Male',
        title: 'Male',
        countryId: '101',
        birthday: '1995-09-22',
        question: 'Test'
      });
    });
  });

  it('should return error', async () => {
    updateUser.mockRejectedValue({ errorCode: 'accounting_error_134' });

    const { result } = renderHook(() => useUpdateUser());

    await act(async () => {
      const updateUserFn = result.current;

      await expect(updateUserFn(updatedUserData)).rejects.toThrow(
        'accounting_error_134'
      );
    });
  });

  it('should return failed response', async () => {
    updateUser.mockResolvedValue({});

    const { result } = renderHook(() => useUpdateUser());

    await act(async () => {
      const updateUserFn = result.current;

      const updatedUser = await updateUserFn();

      expect(updatedUser).toEqual({});
    });
  });
});
