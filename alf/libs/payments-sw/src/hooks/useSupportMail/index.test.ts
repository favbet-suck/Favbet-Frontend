import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { useSupportMail } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useSupportMail', () => {
  const mockUserId = 12345;
  const mockSupportEmail = 'support@example.com';
  const mockSupportSubject = 'Підтвердження платіжного засобу (Акаунт №';

  beforeEach(() => {
    useUserStore.setState({ id: mockUserId });

    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        supportServiceEmail: mockSupportEmail,
        supportServiceEmailSubject: mockSupportSubject
      }
    });
  });

  it('should return support mail with subject containing user id', () => {
    const { result } = renderHook(() => useSupportMail());
    const expected = `${mockSupportEmail}?subject=${mockSupportSubject}${mockUserId})`;

    expect(result.current).toBe(expected);
  });

  it('should use default support email when not provided in settings', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        supportServiceEmailSubject: mockSupportSubject
      }
    });

    const { result } = renderHook(() => useSupportMail());
    const expected = `?subject=${mockSupportSubject}${mockUserId})`;

    expect(result.current).toBe(expected);
  });
});
