import { renderHook } from '@testing-library/react';
import {
  useOtherSettings,
  useSiteSettings,
  useSupportParamsSettings
} from '@namespace/cms';
import useLimits from '@namespace/responsible-gambling/src/hooks/useLimits';
import { useUserStore } from '@namespace/user/src/store';
import { MENU_ITEM_BONUSES } from '../constants';
import { useGetMenuItems } from './useGetMenuItems';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key) => key),
    language: 'en'
  }))
}));

jest.mock('@namespace/chats', () => ({
  useOpenChat: jest.fn(() => ({ openChat: jest.fn() })),
  useSupport: jest.fn(() => ({ chatName: 'test-chat' }))
}));

jest.mock('@namespace/cms', () => ({
  useSiteSettings: jest.fn(() => ({ userMenu: [] })),
  useSupportParamsSettings: jest.fn(() => ({ supportMenu: [] })),
  useOtherSettings: jest.fn(() => ({ isShowSelfExcludedBlock: false }))
}));

jest.mock('@namespace/responsible-gambling/src/hooks/useLimits', () => ({
  __esModule: true,
  default: jest.fn(() => [{}])
}));

jest.mock('@namespace/telegram-app', () => ({
  IS_TELEGRAM: false
}));

describe('useGetMenuItems', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ counters: {} });
    (useSiteSettings as jest.Mock).mockReturnValue({ userMenu: [] });
    (useSupportParamsSettings as jest.Mock).mockReturnValue({
      supportMenu: []
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      isShowSelfExcludedBlock: false
    });
    (useLimits as jest.Mock).mockReturnValue([{}]);
  });

  it('should return empty array when no menu items', () => {
    const { result } = renderHook(() => useGetMenuItems(true));

    expect(result.current).toEqual([]);
  });

  it('should return menu items without icons when showIcons is false', () => {
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [{ title: 'profile', icon: 'profile-icon', link: '/profile' }]
    });

    const { result } = renderHook(() => useGetMenuItems(false));

    expect(result.current).toEqual([
      {
        iconName: undefined,
        title: 'header.userPopover.profile',
        titleOrigin: 'profile',
        count: undefined,
        link: '/profile',
        items: undefined
      }
    ]);
  });

  it('should return menu items with icons when showIcons is true', () => {
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [{ title: 'profile', icon: 'profile-icon', link: '/profile' }]
    });

    const { result } = renderHook(() => useGetMenuItems(true));

    expect(result.current).toEqual([
      {
        iconName: 'profile-icon',
        title: 'header.userPopover.profile',
        titleOrigin: 'profile',
        count: undefined,
        link: '/profile',
        items: undefined
      }
    ]);
  });

  it('should add counter when counterName is provided', () => {
    useUserStore.setState({ counters: { messagesCount: 5 } });
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [
        {
          title: 'messages',
          counterName: 'messagesCount',
          link: '/messages'
        }
      ]
    });

    const { result } = renderHook(() => useGetMenuItems(true));

    expect(result.current[0].count).toBe(5);
  });

  it('should hide bonus counter for self-excluded user', () => {
    useUserStore.setState({ counters: { bonusesCount: 3 } });
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [
        {
          title: MENU_ITEM_BONUSES,
          counterName: 'bonusesCount',
          link: '/bonuses'
        }
      ]
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      isShowSelfExcludedBlock: true
    });
    (useLimits as jest.Mock).mockReturnValue([{ limit: 'some-data' }]);

    const { result } = renderHook(() => useGetMenuItems(true));

    expect(result.current[0].count).toBe(false);
  });

  it('should add support menu when withSupportMenu is true', () => {
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [{ title: 'profile', link: '/profile' }]
    });
    (useSupportParamsSettings as jest.Mock).mockReturnValue({
      supportMenu: [{ title: 'chat', link: '/chat' }]
    });

    const { result } = renderHook(() => useGetMenuItems(true, true));

    expect(result.current).toHaveLength(2);
    expect(result.current[1].titleOrigin).toBe('support');
    expect(result.current[1].items).toHaveLength(1);
  });

  it('should not add support menu when withSupportMenu is false', () => {
    (useSiteSettings as jest.Mock).mockReturnValue({
      userMenu: [{ title: 'profile', link: '/profile' }]
    });
    (useSupportParamsSettings as jest.Mock).mockReturnValue({
      supportMenu: [{ title: 'chat', link: '/chat' }]
    });

    const { result } = renderHook(() => useGetMenuItems(true, false));

    expect(result.current).toHaveLength(1);
  });

  it('should use langLinks for support menu items', () => {
    (useSupportParamsSettings as jest.Mock).mockReturnValue({
      supportMenu: [
        {
          title: 'help',
          langLinks: { en: '/help-en', uk: '/help-uk' }
        }
      ]
    });

    const { result } = renderHook(() => useGetMenuItems(true, true));

    const supportItems = result.current.find(
      (item) => item.titleOrigin === 'support'
    )?.items;
    expect(supportItems?.[0].link).toBe('/help-en');
  });
});
