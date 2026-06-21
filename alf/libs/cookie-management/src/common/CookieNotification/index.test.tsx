import { PropsWithChildren } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { CookieNotification } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: PropsWithChildren) => (
    <span {...props}>{children}</span>
  ),
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  ),
  Button: ({ children, ...props }: PropsWithChildren) => (
    <button {...props}>{children}</button>
  )
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    cookieDeclaration: '/cookie-declaration'
  })
}));

jest.mock('@namespace/common', () => ({
  BOTTOM_NAV_MENU_HEIGHT: 60,
  useIsNavMenuVisible: () => false
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({
    push: jest.fn()
  })
}));

jest.mock('../../store', () => ({
  cookieManagementActions: {
    SET_SHOW_DECLARATION: jest.fn()
  }
}));

describe('cookie-management/common/CookieNotification', () => {
  const mockOnAllowAllClick = jest.fn();
  const mockOnCustomizeCookieClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the cookie notification with all elements', () => {
    render(
      <CookieNotification
        onAllowAllClick={mockOnAllowAllClick}
        onCustomizeCookieClick={mockOnCustomizeCookieClick}
      />
    );

    expect(screen.getByTestId('cookie-notification')).toBeInTheDocument();
    expect(screen.getByTestId('notification-title')).toBeInTheDocument();
    expect(
      screen.getByTestId('notification-description-text')
    ).toBeInTheDocument();
    expect(screen.getByTestId('customize-cookie-button')).toBeInTheDocument();
    expect(screen.getByTestId('allow-all-button')).toBeInTheDocument();
  });

  it('calls onAllowAllClick when allow all button is clicked', () => {
    render(
      <CookieNotification
        onAllowAllClick={mockOnAllowAllClick}
        onCustomizeCookieClick={mockOnCustomizeCookieClick}
      />
    );

    fireEvent.click(screen.getByTestId('allow-all-button'));
    expect(mockOnAllowAllClick).toHaveBeenCalledTimes(1);
  });

  it('calls onCustomizeCookieClick when customize cookie button is clicked', () => {
    render(
      <CookieNotification
        onAllowAllClick={mockOnAllowAllClick}
        onCustomizeCookieClick={mockOnCustomizeCookieClick}
      />
    );

    fireEvent.click(screen.getByTestId('customize-cookie-button'));
    expect(mockOnCustomizeCookieClick).toHaveBeenCalledTimes(1);
  });
});
