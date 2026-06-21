import { fireEvent, render, screen } from '@testing-library/react';
import { setCookie } from '@namespace/helpers';
import NotificationBanner from './index';
import { useBannerView } from './useBannerView';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIES_KEYS: {
    IS_BANNER_VIEWED: 'IS_BANNER_VIEWED'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  getSessionStorageValue: jest.fn(),
  getCookie: jest.fn(),
  setCookie: jest.fn()
}));

jest.mock('@namespace/snippets', () => ({
  HTMLSnippet: ({ snippetId }: { snippetId: string }) => (
    <div>Snippet: {snippetId}</div>
  )
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: () => ({ isDesktop: true })
}));

jest.mock('@namespace/native-app', () => ({
  useNativeAppStore: () => ({
    isNativeApp: false,
    nativeAppConfig: { popupVisibility: true }
  })
}));

jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  useIsComponentOnPage: () => true,
  useIsNavMenuVisible: () => false
}));

jest.mock('./useBannerView', () => ({
  useBannerView: jest.fn()
}));

type UseBannerViewResult = {
  isShowBanner: boolean;
  setViewed: () => void;
};

const useBannerViewMocked = useBannerView as jest.Mock<
  UseBannerViewResult,
  [string, number]
>;

describe('NotificationBanner', () => {
  const snippetId = 'test-banner';
  const expires = 7;

  beforeEach(() => {
    jest.clearAllMocks();

    useBannerViewMocked.mockReturnValue({
      isShowBanner: true,
      setViewed: jest.fn()
    });
  });

  it('renders banner with HTMLSnippet', () => {
    render(<NotificationBanner snippetId={snippetId} expires={expires} />);

    expect(screen.getByText(`Snippet: ${snippetId}`)).toBeInTheDocument();
  });

  it('does not render if snippet already viewed', () => {
    useBannerViewMocked.mockReturnValue({
      isShowBanner: false,
      setViewed: jest.fn()
    });

    const { container } = render(
      <NotificationBanner snippetId={snippetId} expires={expires} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('calls setViewed on close click (and setCookie inside hook)', () => {
    const setViewed = jest.fn(() => {
      (setCookie as jest.Mock).mockReturnValue(undefined);
      (setCookie as unknown as jest.Mock)(
        `IS_BANNER_VIEWED-${snippetId}`,
        'true',
        { expires }
      );
    });

    useBannerViewMocked.mockReturnValue({
      isShowBanner: true,
      setViewed
    });

    render(<NotificationBanner snippetId={snippetId} expires={expires} />);

    fireEvent.click(screen.getByTestId('close-button'));

    expect(setViewed).toHaveBeenCalled();

    expect(setCookie).toHaveBeenCalledWith(
      `IS_BANNER_VIEWED-${snippetId}`,
      'true',
      { expires }
    );
  });

  it('calls onClose if provided (does not call setViewed)', () => {
    const onClose = jest.fn();
    const setViewed = jest.fn();

    useBannerViewMocked.mockReturnValue({
      isShowBanner: true,
      setViewed
    });

    render(
      <NotificationBanner
        snippetId={snippetId}
        expires={expires}
        onClose={onClose}
      />
    );

    fireEvent.click(screen.getByTestId('close-button'));

    expect(onClose).toHaveBeenCalled();
    expect(setViewed).not.toHaveBeenCalled();
    expect(setCookie).not.toHaveBeenCalled();
  });
});
