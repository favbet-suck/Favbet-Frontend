import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useRegisterSuccessRedirectLink } from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useGeneralRoutes: jest.fn()
}));

describe('useRegisterSuccessRedirectLink', () => {
  const mockRoutes = {
    profilePage: '/profile',
    deposit: '/deposit'
  };

  beforeEach(() => {
    (useGeneralRoutes as jest.Mock).mockReturnValue(mockRoutes);
  });

  it('returns deposit route when navigateBalanceOnCompletion is true', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: true
      }
    });

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useRegisterSuccessRedirectLink()
    });
    const result = hookResult.current;
    const expected = mockRoutes.deposit;

    expect(result).toEqual(expected);
  });

  it('returns profilePage when navigateBalanceOnCompletion is false', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: false
      }
    });

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useRegisterSuccessRedirectLink()
    });
    const result = hookResult.current;
    const expected = mockRoutes.profilePage;

    expect(result).toEqual(expected);
  });

  it('returns profilePage when registration is undefined', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({});

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useRegisterSuccessRedirectLink()
    });
    const result = hookResult.current;
    const expected = mockRoutes.profilePage;

    expect(result).toEqual(expected);
  });

  it('returns profilePage when navigateBalanceOnCompletion is undefined', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      registration: {}
    });

    const { result: hookResult } = global.renderHookWithProps({
      providers: [],
      getHook: () => useRegisterSuccessRedirectLink()
    });
    const result = hookResult.current;
    const expected = mockRoutes.profilePage;

    expect(result).toEqual(expected);
  });
});
