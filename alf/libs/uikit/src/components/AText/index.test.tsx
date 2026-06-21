import { render, screen } from '@testing-library/react';
import { AText } from '.';

describe('AText', () => {
  it('should render data-role attribute when provided', () => {
    render(<AText data-role="my-role">Test text</AText>);

    const element = screen.getByText('Test text');
    expect(element).toHaveAttribute('data-role', 'my-role');
  });
});
