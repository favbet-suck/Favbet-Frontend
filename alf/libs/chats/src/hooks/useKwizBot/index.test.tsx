import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { kwizBot } from '../../utils/kwizBot';
import { kwizInjector } from './utils/script-injector';
import { useKwizBot } from './index';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { SUPPORT: 'SUPPORT' },
  logAction: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

const mockOpenChat = jest.fn();

jest.mock('../../utils/kwizBot', () => ({
  __esModule: true,
  kwizBot: jest.fn(() => ({
    openChat: mockOpenChat
  }))
}));

jest.mock('./utils/script-injector', () => ({
  __esModule: true,
  kwizInjector: jest.fn()
}));

const useOtherSettingsMock = useOtherSettings as jest.Mock;
const useI18nMock = useI18n as jest.Mock;
const kwizInjectorMock = kwizInjector as jest.Mock;
const kwizBotMock = kwizBot as jest.Mock;

describe('useKwizBot', () => {
  beforeEach(() => {
    mockOpenChat.mockClear();
    useI18nMock.mockReturnValue({
      language: 'en',
      t: (key: string) => key
    });
    useUserStore.setState({
      id: 1,
      firstName: 'Test',
      lastName: 'Test',
      email: 'test@bet.test',
      phoneNumber: '123',
      isVipUser: true,
      vipStatus: ['VIP'],
      accountStatuses: {}
    });
    useOtherSettingsMock.mockReturnValue({
      supportParams: {
        script: 'script',
        botId: 'bot',
        v2Value: true,
        colors: { primary: '#fff' },
        alwaysLTR: true,
        isRoundedTitleImage: false,
        titleImageUrl: 'title',
        botAvatarImageUrl: 'avatar',
        recognizeUserMeta: true,
        chatLanguage: 'en',
        allowedVipClientGroups: ['VIP'],
        showSubtitle: true,
        hidePoweredBy: true
      }
    });
  });

  it('initializes and opens chat once', async () => {
    const { result } = renderHook(() => useKwizBot());

    await act(async () => {
      await result.current.handleOpenChat(true);
      await result.current.handleOpenChat(true);
    });

    expect(kwizInjectorMock).toHaveBeenCalledTimes(1);
    expect(kwizBotMock).toHaveBeenCalledTimes(2);
    expect(mockOpenChat).toHaveBeenCalledTimes(2);
    expect(logAction).toHaveBeenCalledWith(LOG_ACTIONS.SUPPORT);
  });

  it('uses ShowSupport to open chat', async () => {
    renderHook(() => useKwizBot());

    await act(async () => {
      await window.ShowSupport?.();
    });

    expect(kwizBotMock).toHaveBeenCalledTimes(1);
    expect(mockOpenChat).toHaveBeenCalledTimes(1);
  });
});
