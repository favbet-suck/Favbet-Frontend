import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useOpenTelegramChatBot } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

const useOtherSettingsMock = useOtherSettings as jest.Mock;

describe('useOpenTelegramChatBot', () => {
  it('opens telegram chat bot link', () => {
    useOtherSettingsMock.mockReturnValue({
      telegramChatBotLink: 'https://t.me/test'
    });

    const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
    const { result } = renderHook(() => useOpenTelegramChatBot());

    result.current.openTelegramChatBot();

    expect(openSpy).toHaveBeenCalledWith('https://t.me/test', '_blank');
    openSpy.mockRestore();
  });
});
