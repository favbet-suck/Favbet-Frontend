import { PropsWithChildren } from 'react';
import { render, screen } from '@testing-library/react';
import { CookieBotData } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: PropsWithChildren) => (
    <span {...props}>{children}</span>
  ),
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
}));

const mockUseOtherSettings = jest.fn();

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => mockUseOtherSettings()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

const mockCookiebot: Record<string, unknown> = {
  consentUTC: null,
  consentID: null
};

Object.defineProperty(window, 'Cookiebot', {
  value: mockCookiebot,
  writable: true
});

describe('cookie-management/components/CookieBotData', () => {
  const originalAddEventListener = window.addEventListener;
  const originalRemoveEventListener = window.removeEventListener;
  const mockAddEventListener = jest.fn();
  const mockRemoveEventListener = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.addEventListener = mockAddEventListener;
    window.removeEventListener = mockRemoveEventListener;

    mockCookiebot.consentUTC = null;
    mockCookiebot.consentID = null;

    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: false
      }
    });
  });

  afterEach(() => {
    window.addEventListener = originalAddEventListener;
    window.removeEventListener = originalRemoveEventListener;
  });

  it('renders when CookieBot is enabled', () => {
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true
      }
    });

    render(<CookieBotData />);

    expect(screen.getByTestId('cookie-bot-data')).toBeInTheDocument();
  });

  it('does not render when CookieBot is not enabled', () => {
    render(<CookieBotData />);

    expect(screen.queryByTestId('cookie-bot-data')).not.toBeInTheDocument();
  });

  it('shows date section when consentUTC is available', () => {
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true
      }
    });

    mockCookiebot.consentUTC = '2023-12-01T10:00:00Z';

    render(<CookieBotData />);

    expect(screen.getByTestId('cookie-bot-date-section')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-bot-date-title')).toHaveTextContent(
      'web.cookieBot.data'
    );
    expect(screen.getByTestId('cookie-bot-date')).toHaveTextContent(
      '2023-12-01T10:00:00Z'
    );
  });

  it('shows ID section when consentID is active', () => {
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true
      }
    });

    mockCookiebot.consentID = '12345';

    render(<CookieBotData />);

    expect(screen.getByTestId('cookie-bot-id-section')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-bot-id-title')).toHaveTextContent(
      'web.cookieBot.id'
    );
    expect(screen.getByTestId('cookie-bot-id')).toHaveTextContent('12345');
  });

  it('adds event listener when CookieBot is enabled', () => {
    mockUseOtherSettings.mockReturnValue({
      cookieManagement: {
        isCookieBotEnabled: true
      }
    });

    render(<CookieBotData />);

    expect(mockAddEventListener).toHaveBeenCalledWith(
      'CookiebotOnLoad',
      expect.any(Function)
    );
  });
});
