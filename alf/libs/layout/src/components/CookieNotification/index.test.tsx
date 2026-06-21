import React, { useContext } from 'react';
import { render, screen } from '@testing-library/react';
import CookieNotification from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('../../common/NotificationBanner', () => ({
  __esModule: true,
  default: ({
    snippetId,
    expires
  }: {
    snippetId?: string;
    expires?: number;
  }) => (
    <div
      data-testid="notification-banner"
      data-snippetid={snippetId ?? ''}
      data-expires={expires ?? ''}
    />
  )
}));

describe('CookieNotification', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders NotificationBanner when both snippetId and expires are provided', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        cookieNotification: {
          snippetId: 'cookie-snippet-123',
          expires: 3600
        }
      }
    ]);

    render(<CookieNotification />);

    const banner = screen.getByTestId('notification-banner');
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveAttribute('data-snippetid', 'cookie-snippet-123');
    expect(banner).toHaveAttribute('data-expires', '3600');
  });

  it('renders nothing when snippetId is missing', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        cookieNotification: {
          expires: 3600
        }
      }
    ]);

    const { container } = render(<CookieNotification />);
    expect(screen.queryByTestId('notification-banner')).toBeNull();
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when expires is missing', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        cookieNotification: {
          snippetId: 'cookie-snippet-123'
        }
      }
    ]);

    const { container } = render(<CookieNotification />);
    expect(screen.queryByTestId('notification-banner')).toBeNull();
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when cookieNotification is undefined', () => {
    (useContext as jest.Mock).mockReturnValue([{}]);

    const { container } = render(<CookieNotification />);
    expect(screen.queryByTestId('notification-banner')).toBeNull();
    expect(container.firstChild).toBeNull();
  });
});
