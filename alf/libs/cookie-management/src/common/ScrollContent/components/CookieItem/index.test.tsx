import { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { CookieItem } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: PropsWithChildren) => (
    <span {...props}>{children}</span>
  ),
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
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

describe('cookie-management/common/ScrollContent/components/CookieItem', () => {
  const mockClickOnList = jest.fn();

  const defaultProps = {
    name: 'test.cookie.name',
    title: 'test.cookie.title',
    description: 'test.cookie.description',
    clickOnList: mockClickOnList
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the cookie item', () => {
    render(<CookieItem {...defaultProps} />);

    expect(screen.getByTestId('cookie-item')).toBeInTheDocument();
  });

  it('does not show description initially', () => {
    render(<CookieItem {...defaultProps} />);

    expect(
      screen.queryByTestId('cookie-item-description')
    ).not.toBeInTheDocument();
  });

  it('shows description when arrow is clicked', () => {
    render(<CookieItem {...defaultProps} />);

    fireEvent.click(screen.getByTestId('arrow-icon'));

    expect(screen.getByTestId('cookie-item-description')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-item-name')).toHaveTextContent(
      'test.cookie.name'
    );
    expect(
      screen.getByTestId('cookie-item-description-text')
    ).toHaveTextContent('test.cookie.description');
  });

  it('hides description when arrow is clicked again', () => {
    render(<CookieItem {...defaultProps} />);

    fireEvent.click(screen.getByTestId('arrow-icon'));
    expect(screen.getByTestId('cookie-item-description')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('arrow-icon'));
    expect(
      screen.queryByTestId('cookie-item-description')
    ).not.toBeInTheDocument();
  });
});
