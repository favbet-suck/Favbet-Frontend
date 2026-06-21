import { render, screen } from '@testing-library/react';
import { IconWrapperSuccess } from '.';

jest.mock('@alf/uikit', () => ({
  Box: jest.fn(({ children, ...props }) => (
    <div data-testid="box" {...props}>
      {children}
    </div>
  ))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: (props: { ['data-role']: string }) => (
    <div data-testid="icon" {...props} />
  )
}));

describe('IconWrapperSuccess', () => {
  it('Box should render with data-role "reg-rules-icon-1" when index is 1', () => {
    render(<IconWrapperSuccess index={1} />);

    const box = screen.getByTestId('box');
    expect(box).toHaveAttribute('data-role', 'reg-rules-icon-1');
  });

  it('Icon should render with data-role "rules-list-valid"', () => {
    render(<IconWrapperSuccess index={1} />);

    const icon = screen.getByTestId('icon');
    expect(icon).toHaveAttribute('data-role', 'rules-list-valid');
  });
});
