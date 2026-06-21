import { render } from '@testing-library/react';
import { Support } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn((context) => {
    if (context === 'ChatsContext') {
      return [
        {},
        {
          SHOW_CHAT: jest.fn(),
          HIDE_CHAT: jest.fn()
        }
      ];
    }

    return [{ siteConfig: { supportChatName: '' } }];
  }),
  useMemo: jest.fn((val) => val)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: '',
  useGeneralRoutes: jest.fn(() => ({ helpCenter: '' })),
  useOtherSettings: jest.fn(() => ({ isHideNeedHelpLabel: false }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: jest.node
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ children, ...props }) => (
    <div data-testid="icon-test" {...props}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/chats', () => ({
  SENDER_CHAT: '',
  ChatsContext: 'ChatsContext',
  useOpenChat: jest.fn().mockReturnValue({
    openChat: jest.fn()
  }),
  useSupport: jest.fn(() => ({}))
}));

describe('auth/src/common/Support', () => {
  it('with "hideNeedHelpLabel" equals true', () => {
    const { container } = render(<Support hideNeedHelpLabel={true} />);
    expect(container).toMatchSnapshot();
  });

  it('with "hideNeedHelpLabel" equals false', () => {
    const { container } = render(<Support hideNeedHelpLabel={false} />);
    expect(container).toMatchSnapshot();
  });
});
