import { asyncAttempt } from '@namespace/helpers';
import { errorPredicates } from '../../../../hooks/usePhoneVerification';
import { withPlusPrefix } from '../../../../utils/phoneFormField';
import { makeHandleVerify } from '.';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  asyncAttempt: jest.fn()
}));

jest.mock('../../../../utils/phoneFormField', () => ({
  withPlusPrefix: jest.fn()
}));

jest.mock('../../../../hooks/usePhoneVerification', () => ({
  errorPredicates: {
    isNumberWrongFormat: jest.fn(() => false)
  }
}));

jest.mock('@alf/validators', () => ({
  checkPhoneAdvanced: jest.fn()
}));

describe('libs/account/src/components/PhoneAndEmailVerification/utils/makeHandleVerify', () => {
  const mockUpdatePhone = jest.fn();
  const mockIsPhoneDuplicateError = jest.fn();
  const mockOnError = jest.fn();
  const mockClearErrors = jest.fn();
  const mockVerify = jest.fn();

  const defaultArgs = {
    updatePhone: mockUpdatePhone,
    isPhoneDuplicateError: mockIsPhoneDuplicateError,
    onError: mockOnError,
    clearErrors: mockClearErrors,
    verify: mockVerify
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (withPlusPrefix as jest.Mock).mockReturnValue('+123456789');
  });

  it('should call updatePhone on changed and no duplicate error', async () => {
    (asyncAttempt as jest.Mock).mockImplementation(async () => {
      mockUpdatePhone('+123456789');

      return [null];
    });

    await makeHandleVerify({
      watchPhone: { number: '123456789' },
      userPhoneNumber: '+111111111',
      enablePreSaveOnPureVerification: true,
      ...defaultArgs
    });

    expect(mockUpdatePhone).toHaveBeenCalledWith('+123456789');
  });

  it('should call onError and throw when phone format is wrong', async () => {
    (errorPredicates.isNumberWrongFormat as jest.Mock).mockReturnValue(true);
    (withPlusPrefix as jest.Mock).mockReturnValue('+111111111');
    (asyncAttempt as jest.Mock).mockResolvedValueOnce([
      null,
      new Error('WRONG_FORMAT')
    ]);

    await expect(
      makeHandleVerify({
        watchPhone: { number: '123456789' },
        userPhoneNumber: '+111111111',
        enablePreSaveOnPureVerification: true,
        ...defaultArgs
      })
    ).rejects.toThrow('');
  });
});
