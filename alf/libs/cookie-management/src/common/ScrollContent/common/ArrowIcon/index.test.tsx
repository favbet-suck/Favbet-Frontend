import { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { ArrowIcon } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ name, ...props }: PropsWithChildren & { name: string }) => (
    <span data-testid="arrow-icon-svg" data-name={name} {...props} />
  )
}));

describe('cookie-management/common/ScrollContent/common/ArrowIcon', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows down arrow when not open', () => {
    render(<ArrowIcon actualIsOpen={false} onClick={mockOnClick} />);

    const icon = screen.getByTestId('arrow-icon-svg');
    expect(icon).toHaveAttribute('data-name', 'icons/general/nav/arrow-down');
  });

  it('shows up arrow when open', () => {
    render(<ArrowIcon actualIsOpen={true} onClick={mockOnClick} />);

    const icon = screen.getByTestId('arrow-icon-svg');
    expect(icon).toHaveAttribute('data-name', 'icons/general/nav/arrow-up');
  });

  it('calls onClick when clicked', () => {
    render(<ArrowIcon actualIsOpen={false} onClick={mockOnClick} />);

    fireEvent.click(screen.getByTestId('arrow-icon'));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
});
