import { render, screen } from '@testing-library/react';
import Button from './index';

jest.mock('@alf/uikit', () => ({
  Box: (props) => <div data-testid="box" {...props} />
}));

describe('Button', () => {
  it('should render with data-role if dataRole provided', () => {
    render(<Button data-role="tab-A" />);
    const result = screen.getByTestId('box');

    expect(result).toHaveAttribute('data-role', 'tab-A');
  });

  it('does not set data-role when dataRole is missing', () => {
    render(<Button />);
    const result = screen.getByTestId('box');

    expect(result).not.toHaveAttribute('data-role');
  });
});
