import { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { CookieTypeItem } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: PropsWithChildren) => (
    <span {...props}>{children}</span>
  ),
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  ),
  ToggleCheckbox: (props: PropsWithChildren) => (
    <input type="checkbox" {...props} />
  )
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIE_MANAGEMENT_TYPES: {
    NECESSARY: 'necessary'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('../../common/ArrowIcon', () => ({
  ArrowIcon: (props: PropsWithChildren) => (
    <button data-testid="arrow-icon" {...props}>
      Arrow
    </button>
  )
}));

jest.mock('../CookieItem', () => ({
  CookieItem: () => <div data-testid="cookie-item">Cookie Item</div>
}));

describe('cookie-management/common/ScrollContent/components/CookieTypeItem', () => {
  const mockClickOnList = jest.fn();
  const mockSetSelectionCookies = jest.fn();

  const defaultProps = {
    type: 'analytics',
    title: 'test.cookie.type.title',
    cookies: [
      { name: 'cookie1', title: 'Cookie 1', description: 'Description 1' },
      { name: 'cookie2', title: 'Cookie 2', description: 'Description 2' }
    ],
    description: 'test.cookie.type.description',
    selectionCookies: [],
    clickOnList: mockClickOnList,
    setSelectionCookies: mockSetSelectionCookies
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the cookie type item', () => {
    render(<CookieTypeItem {...defaultProps} />);

    expect(screen.getByTestId('cookie-type-item')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-type-title')).toHaveTextContent(
      'test.cookie.type.title'
    );
  });

  it('shows toggle checkbox for non-necessary types', () => {
    render(<CookieTypeItem {...defaultProps} />);

    expect(screen.getByTestId('cookie-type-toggle')).toBeInTheDocument();
  });

  it('hides toggle checkbox for necessary type', () => {
    render(<CookieTypeItem {...defaultProps} type="necessary" />);

    expect(screen.queryByTestId('cookie-type-toggle')).not.toBeInTheDocument();
  });

  it('shows cookie count when cookies exist', () => {
    render(<CookieTypeItem {...defaultProps} />);

    expect(screen.getByTestId('cookie-type-count')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-type-count')).toHaveTextContent('2');
  });

  it('shows description when provided', () => {
    render(<CookieTypeItem {...defaultProps} />);

    expect(screen.getByTestId('cookie-type-description')).toHaveTextContent(
      'test.cookie.type.description'
    );
  });

  it('does not show cookies list initially', () => {
    render(<CookieTypeItem {...defaultProps} />);

    expect(screen.queryByTestId('cookie-type-list')).not.toBeInTheDocument();
  });

  it('shows cookies list when arrow is clicked', () => {
    render(<CookieTypeItem {...defaultProps} />);

    fireEvent.click(screen.getByTestId('arrow-icon'));

    expect(screen.getByTestId('cookie-type-list')).toBeInTheDocument();
    expect(screen.getAllByTestId('cookie-item')).toHaveLength(2);
  });
});
