import { renderHook } from '@testing-library/react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useGetGameLaunchError } from '.';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

describe('useGetGameLaunchError', () => {
  const mockWallets = '/wallets';
  const mockResponsibleLinks = {
    ihub_1101: '/limits/bet',
    ihub_1102: '/limits/loss',
    ihub_1104: '/limits/setup'
  };

  beforeEach(() => {
    (useGeneralRoutes as jest.Mock).mockReturnValue({ wallets: mockWallets });
    (useOtherSettings as jest.Mock).mockReturnValue({
      responsibleGamblingErrorCodeLinkToMap: mockResponsibleLinks
    });
  });

  it('should return correct object for ihub_1001', () => {
    const { result } = renderHook(() => useGetGameLaunchError('ihub_1001'));
    expect(result.current).toEqual({
      errorTextTranslationKey: 'web.game.error.ihub_1001'
    });
  });

  it('should return correct object for ihub_1003 with wallet link', () => {
    const { result } = renderHook(() => useGetGameLaunchError('ihub_1003'));
    expect(result.current).toEqual({
      errorTextTranslationKey: 'casino.gameContainer.error.noActiveWallet',
      linkTo: mockWallets,
      linkTextTranslationKey: 'header.wallets'
    });
  });

  it('should return correct object for ihub_1101 with responsible gambling link', () => {
    const { result } = renderHook(() => useGetGameLaunchError('ihub_1101'));
    expect(result.current).toEqual({
      errorTextTranslationKey: 'web.responsible.gambling.limits.bet.reached',
      linkTo: mockResponsibleLinks.ihub_1101,
      linkTextTranslationKey: 'web.responsible.gambling.limits.bet.change'
    });
  });

  it('should return fallback object for unknown error code', () => {
    const { result } = renderHook(() => useGetGameLaunchError('some_unknown'));
    expect(result.current).toEqual({
      errorTextTranslationKey: 'casino.gameContainer.error.noErrorCode'
    });
  });

  it('should return correct object for IHUB_NOTIFICATION_TYPES.blocked_by_max_loss_limit', () => {
    const { result } = renderHook(() =>
      useGetGameLaunchError('blocked_by_max_loss_limit')
    );
    expect(result.current).toEqual({
      errorTextTranslationKey: 'web.responsible.gambling.limits.loss.reached',
      linkTo: mockResponsibleLinks.ihub_1102,
      linkTextTranslationKey: 'web.responsible.gambling.limits.loss.change'
    });
  });

  it('should return correct object for IHUB_NOTIFICATION_TYPES.blocked_by_missing_required_limits', () => {
    const { result } = renderHook(() =>
      useGetGameLaunchError('blocked_by_missing_required_limits')
    );
    expect(result.current).toEqual({
      errorTextTranslationKey:
        'web.casino.unavailablegame.nonsetlimits.message',
      linkTo: mockResponsibleLinks.ihub_1104,
      linkTextTranslationKey: 'web.casino.unavailablegame.nonsetlimits.button'
    });
  });
});
