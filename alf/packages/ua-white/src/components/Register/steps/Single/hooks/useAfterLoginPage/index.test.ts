import { useLoginSuccessRedirectLink } from '@namespace/user';
import { useRegisterSuccessRedirectLink } from '../useRegisterSuccessRedirectLink';
import { useAfterLoginPage } from '.';

jest.mock('@namespace/user', () => ({
  useLoginSuccessRedirectLink: jest.fn()
}));

jest.mock('../useRegisterSuccessRedirectLink', () => ({
  useRegisterSuccessRedirectLink: jest.fn()
}));

describe('useAfterLoginPage', () => {
  beforeEach(() => {
    (useLoginSuccessRedirectLink as jest.Mock).mockReturnValue('/dashboard');
    (useRegisterSuccessRedirectLink as jest.Mock).mockReturnValue('/welcome');
  });

  it('returns login redirect link when isRegistration is false', () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useAfterLoginPage()
    });
    const result = hookResult.current.get({ isRegistration: false });
    const expected = '/dashboard';

    expect(result).toBe(expected);
  });

  it('returns register redirect link when isRegistration is true', () => {
    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useAfterLoginPage()
    });

    const result = hookResult.current.get({ isRegistration: true });
    const expected = '/welcome';

    expect(result).toBe(expected);
  });
});
