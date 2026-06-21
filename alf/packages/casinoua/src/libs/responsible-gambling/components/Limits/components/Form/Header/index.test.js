import { render, screen } from '@testing-library/react';
import Header from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: (props) => global.mockComponent('Icon')(props),
  Flag: (props) => global.mockComponent('Flag')(props)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  AText: ({ children }) => <div>{children}</div>,
  ToggleCheckbox: () => <div data-testid="toggle-checkbox" />
}));

describe('libs/responsible-gambling/Limits/Form/Header', () => {
  it('should render "ToggleCheckbox" when "onToggle" passed', () => {
    render(<Header onToggle={() => {}} />);

    const result = screen.queryByTestId('toggle-checkbox');

    expect(result).toBeInTheDocument();
  });

  it('should not render "ToggleCheckbox" when "onToggle" not passed', () => {
    render(<Header />);

    const result = screen.queryByTestId('toggle-checkbox');

    expect(result).not.toBeInTheDocument();
  });
});
