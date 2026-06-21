import { fireEvent, render, screen } from '@testing-library/react';
import { getCookie, setCookie } from '@namespace/helpers';
import NotificationBanner from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIES_KEYS: {
    IS_BANNER_VIEWED: 'IS_BANNER_VIEWED'
  },
  getCookie: jest.fn(),
  setCookie: jest.fn()
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: ({ snippetId }: { snippetId: string }) => (
    <div>Snippet content: {snippetId}</div>
  )
}));

jest.mock('@alf/uikit', () => ({
  Notification: ({
    onClose,
    message
  }: {
    onClose: () => void;
    message: React.ReactNode;
  }) => (
    <div>
      <div>{message}</div>
      <button onClick={onClose}>close</button>
    </div>
  )
}));

describe('NotificationBanner', () => {
  const snippetId = 'banner-snippet-id';
  const expires = 100;
  const mockedGetCookie = getCookie as jest.Mock;
  const mockedSetCookie = setCookie as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders banner if not viewed', () => {
    mockedGetCookie.mockReturnValue(false);

    render(<NotificationBanner snippetId={snippetId} expires={expires} />);

    expect(
      screen.getByText(`Snippet content: ${snippetId}`)
    ).toBeInTheDocument();
  });

  it('does not render banner if already viewed', () => {
    mockedGetCookie.mockReturnValue(true);

    const { container } = render(
      <NotificationBanner snippetId={snippetId} expires={expires} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('calls setCookie and hides banner on close', () => {
    mockedGetCookie.mockReturnValue(false);

    render(<NotificationBanner snippetId={snippetId} expires={expires} />);

    fireEvent.click(screen.getByText('close'));

    expect(mockedSetCookie).toHaveBeenCalledWith(
      `IS_BANNER_VIEWED-${snippetId}`,
      'true',
      { expires }
    );
    expect(
      screen.queryByText(`Snippet content: ${snippetId}`)
    ).not.toBeInTheDocument();
  });

  it('renders nothing if snippetId is missing', () => {
    const { container } = render(<NotificationBanner snippetId="" />);
    expect(container.firstChild).toBeNull();
  });
});
