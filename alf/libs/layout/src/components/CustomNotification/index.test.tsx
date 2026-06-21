import React, { useContext } from 'react';
import { render, screen } from '@testing-library/react';
import CustomNotification from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('../../common/CustomNotificationBanner', () => ({
  __esModule: true,
  default: ({
    snippetId,
    expires
  }: {
    snippetId?: string;
    expires?: number;
  }) => (
    <div
      data-testid="custom-notification-banner"
      data-snippetid={snippetId ?? ''}
      data-expires={expires ?? ''}
    />
  )
}));

describe('CustomNotification', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders CustomNotificationBanner when snippetId and expires are provided', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        otherSettings: {
          customNotification: {
            snippetId: 'notify',
            expires: 3600
          }
        }
      }
    ]);

    render(<CustomNotification />);

    const banner = screen.getByTestId('custom-notification-banner');

    expect(banner).toBeInTheDocument();
    expect(banner).toHaveAttribute('data-snippetid', 'notify');
    expect(banner).toHaveAttribute('data-expires', '3600');
  });

  it('renders banner with empty snippetId when snippetId is missing', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        otherSettings: {
          customNotification: {
            expires: 3600
          }
        }
      }
    ]);

    const { container } = render(<CustomNotification />);
    const banner = screen.getByTestId('custom-notification-banner');

    expect(banner).toHaveAttribute('data-snippetid', '');
    expect(banner).toHaveAttribute('data-expires', '3600');
    expect(container).toMatchSnapshot();
  });

  it('renders banner with empty expires when expires is missing', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        otherSettings: {
          customNotification: {
            snippetId: 'notify'
          }
        }
      }
    ]);

    const { container } = render(<CustomNotification />);
    const banner = screen.getByTestId('custom-notification-banner');

    expect(banner).toHaveAttribute('data-snippetid', 'notify');
    expect(banner).toHaveAttribute('data-expires', '');
    expect(container).toMatchSnapshot();
  });

  it('renders empty banner when customNotification is undefined', () => {
    (useContext as jest.Mock).mockReturnValue([
      {
        otherSettings: {}
      }
    ]);

    const { container } = render(<CustomNotification />);
    const banner = screen.getByTestId('custom-notification-banner');

    expect(banner).toHaveAttribute('data-snippetid', '');
    expect(banner).toHaveAttribute('data-expires', '');
    expect(container).toMatchSnapshot();
  });
});
