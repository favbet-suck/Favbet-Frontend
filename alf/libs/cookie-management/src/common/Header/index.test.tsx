import { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Header } from './index';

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

jest.mock('@namespace/icons2', () => ({
  Icon: (props: PropsWithChildren) => <button {...props}>Close</button>
}));

describe('cookie-management/common/Header', () => {
  const mockOnCloseModal = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the header with title', () => {
    render(<Header isStrictMode={false} onCloseModal={mockOnCloseModal} />);

    expect(screen.getByTestId('cookie-header')).toBeInTheDocument();
    expect(screen.getByTestId('header-title')).toBeInTheDocument();
    expect(screen.getByTestId('header-title')).toHaveTextContent(
      'cookieManagement.header.title'
    );
  });

  it('shows close button when not in strict mode', () => {
    render(<Header isStrictMode={false} onCloseModal={mockOnCloseModal} />);

    expect(screen.getByTestId('close-button')).toBeInTheDocument();
  });

  it('hides close button when in strict mode', () => {
    render(<Header isStrictMode={true} onCloseModal={mockOnCloseModal} />);

    expect(screen.queryByTestId('close-button')).not.toBeInTheDocument();
  });

  it('calls onCloseModal when close button is clicked', () => {
    render(<Header isStrictMode={false} onCloseModal={mockOnCloseModal} />);

    fireEvent.click(screen.getByTestId('close-button'));
    expect(mockOnCloseModal).toHaveBeenCalledTimes(1);
  });
});
