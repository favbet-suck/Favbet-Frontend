import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { getSessionStorageValue } from '@namespace/helpers';
import { PaymentSystemResultForm } from './index';

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div data-testid="common-loader" />
}));

jest.mock('@alf/uikit', () => ({
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Input: (props: { [key: string]: unknown }) => <input {...props} />
}));

const mockPrevPathname = '/previous-page';
const mockPrevPathnameQwerty = '?param=value';

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'PREV_PATHNAME',
    PREV_PAGE_BEFORE_DEPOSIT_QUERY: 'PREV_PAGE_BEFORE_DEPOSIT_QUERY'
  }
}));

describe('PaymentSystemResultForm', () => {
  const defaultProps = {
    formData: { name: 'John', lastName: `O'Brien` },
    action: '/test-action',
    method: 'POST',
    target: ''
  };

  beforeEach(() => {
    (getSessionStorageValue as jest.Mock)
      .mockReturnValueOnce(mockPrevPathname)
      .mockReturnValueOnce(mockPrevPathnameQwerty);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the form with hidden inputs', () => {
    const { container } = render(<PaymentSystemResultForm {...defaultProps} />);

    expect(container).toMatchSnapshot();
  });

  it('replaces history state on mount', () => {
    const originalReplaceState = window.history.replaceState;
    const mockReplaceState = jest.fn();
    window.history.replaceState = mockReplaceState;

    render(<PaymentSystemResultForm {...defaultProps} />);

    expect(mockReplaceState).toHaveBeenCalledWith(
      null,
      '',
      mockPrevPathname + mockPrevPathnameQwerty
    );

    window.history.replaceState = originalReplaceState;
  });

  it('replaces history state on mount when qwerty is empty', () => {
    const emptyQwerty = '';
    (getSessionStorageValue as jest.Mock).mockReset();
    (getSessionStorageValue as jest.Mock)
      .mockReturnValueOnce(mockPrevPathname)
      .mockReturnValueOnce(emptyQwerty);

    const mockReplaceState = jest.fn();
    const originalReplaceState = window.history.replaceState;
    window.history.replaceState = mockReplaceState;

    render(<PaymentSystemResultForm {...defaultProps} />);

    expect(mockReplaceState).toHaveBeenCalledWith(
      null,
      '',
      mockPrevPathname + emptyQwerty
    );

    window.history.replaceState = originalReplaceState;
  });
});
