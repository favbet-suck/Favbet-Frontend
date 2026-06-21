import { ReactElement } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { LOG_ACTIONS } from '@namespace/analytics';
import { GenericLink } from './index';

const mockLogAction = jest.fn();
const mockLogAmplitude = jest.fn();
const mockOpenChat = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  }),
  LocalizedLink: ({ children }: { children: ReactElement }) => (
    <div>{children}</div>
  )
}));

jest.mock('@namespace/analytics', () => ({
  logAction: (...args: never[]) => mockLogAction(...args),
  useLogAmplitude: () => mockLogAmplitude,
  LOG_ACTIONS: {
    MENU_CLICK: 'MENU_CLICK',
    SECTION_OPEN: 'SECTION_OPEN'
  }
}));

jest.mock('@namespace/chats', () => ({
  useOpenChat: () => ({
    openChat: mockOpenChat
  })
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    promotions: '/promo'
  })
}));

describe('GenericLink', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders external link with target="_blank"', () => {
    render(
      <GenericLink
        itemTitle="external"
        link="https://casino.ua"
        isTargetBlank={true}
      />
    );
    const anchor = screen.getByText('external') as HTMLAnchorElement;
    expect(anchor.tagName).toBe('A');
    expect(anchor).toHaveAttribute('target', '_blank');
    expect(anchor).toHaveAttribute('href', 'https://casino.ua');

    fireEvent.click(anchor);
    expect(mockLogAction).toHaveBeenCalledWith('MENU_CLICK', {
      label: 'external',
      location: '',
      link: 'https://casino.ua'
    });
  });

  it('renders internal link using LocalizedLink', () => {
    render(<GenericLink itemTitle="internal" link="/about" />);

    fireEvent.click(screen.getByText('internal'));
    expect(mockLogAction).toHaveBeenCalled();
  });

  it('calls openChat when link is "openChat"', () => {
    render(<GenericLink itemTitle="chat" link="openChat" />);

    fireEvent.click(screen.getByText('chat'));

    expect(mockOpenChat).toHaveBeenCalled();
  });

  it('logs amplitude if analyticAction is provided', () => {
    render(
      <GenericLink
        itemTitle="promo"
        link="/promo"
        entryPoint="footer"
        analyticAction={LOG_ACTIONS.SECTION_OPEN}
      />
    );

    fireEvent.click(screen.getByText('promo'));

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: 'SECTION_OPEN',
      attributes: { entry_point: 'footer', section_open: '/promo' },
      isMatchPath: false,
      isMatchSection: true,
      additionalRoutes: { promotions: '/promo' }
    });
  });
});
