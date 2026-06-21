import { PropsWithChildren } from 'react';
import { render, screen } from '@testing-library/react';
import { CookieManagementButtons } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  ),
  Button: ({ children, ...props }: PropsWithChildren) => (
    <button {...props}>{children}</button>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: jest.fn() })
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: () => ({ isDarkModeEnabled: false })
}));

describe('cookie-management/common/CookieManagementButtons', () => {
  const defaultProps = {
    customizeCookie: false,
    onAllowAllClick: jest.fn(),
    onAllowSelectionClick: jest.fn(),
    onUseOnlyNecessaryClick: jest.fn(),
    onCustomizeCookieClick: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render all buttons when customizeCookie is false', () => {
    render(<CookieManagementButtons {...defaultProps} />);

    expect(screen.getByTestId('cookie-management-buttons')).toBeInTheDocument();
    expect(screen.getByTestId('secondary-buttons-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('use-only-necessary-button')).toBeInTheDocument();
    expect(screen.getByTestId('customize-cookie-button')).toBeInTheDocument();
    expect(screen.getByTestId('allow-all-button')).toBeInTheDocument();
    expect(
      screen.queryByTestId('allow-selection-button')
    ).not.toBeInTheDocument();
  });

  it('should render allow selection button when customizeCookie is true', () => {
    render(
      <CookieManagementButtons {...defaultProps} customizeCookie={true} />
    );

    expect(screen.getByTestId('allow-selection-button')).toBeInTheDocument();
    expect(
      screen.queryByTestId('customize-cookie-button')
    ).not.toBeInTheDocument();
  });

  it('should display allow selection text when customizeCookie is true', () => {
    render(
      <CookieManagementButtons {...defaultProps} customizeCookie={true} />
    );

    expect(screen.getByTestId('allow-selection-button')).toBeInTheDocument();
  });

  it('should apply shadow class when shadowBottom is true and not in dark mode', () => {
    render(<CookieManagementButtons {...defaultProps} shadowBottom={true} />);

    const buttonsWrapper = screen.getByTestId('cookie-management-buttons');
    expect(buttonsWrapper).toHaveClass('shadow');
  });

  it('should not apply shadow class when shadowBottom is false', () => {
    render(<CookieManagementButtons {...defaultProps} shadowBottom={false} />);

    const buttonsWrapper = screen.getByTestId('cookie-management-buttons');
    expect(buttonsWrapper).not.toHaveClass('shadow');
  });
});
