import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { Header } from './index';

jest.mock('@namespace/icons2', () => ({
  Icon: (props: Record<string, unknown>) => global.mockComponent('Icon')(props),
  Flag: (props: Record<string, unknown>) => global.mockComponent('Flag')(props)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  ToggleCheckbox: () => <div data-testid="toggle-checkbox" />
}));

describe('libs/responsible-gambling/Limits/Form/Header', () => {
  it('should render "ToggleCheckbox" when "onToggle" passed', () => {
    render(<Header text="Limits header" onToggle={() => {}} />);

    const result = screen.queryByTestId('toggle-checkbox');

    expect(result).toBeInTheDocument();
  });

  it('should not render "ToggleCheckbox" when "onToggle" not passed', () => {
    render(<Header text="Limits header" />);

    const result = screen.queryByTestId('toggle-checkbox');

    expect(result).not.toBeInTheDocument();
  });
});
