import { PropsWithChildren } from 'react';
import { render, screen } from '@testing-library/react';
import { CookieManagementType } from '../../types';
import { CookieManagementModal } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  ),
  Overlay: ({ children, ...props }: PropsWithChildren) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/common', () => ({
  useFixScroll: jest.fn(),
  useScrollWithShadow: () => ({
    shadowBottom: false,
    onScrollHandler: jest.fn(),
    clickOnList: jest.fn()
  })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIE_MANAGEMENT_TYPES: {
    NECESSARY: 'necessary',
    FUNCTIONAL: 'functional',
    ANALYTICAL: 'analytical'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18nStore: () => 'en'
}));

jest.mock('../../store', () => ({
  cookieManagementActions: {
    SET_COOKIE_MANAGEMENT_TYPE: jest.fn()
  }
}));

jest.mock('../CookieManagementButtons', () => ({
  CookieManagementButtons: ({ ...props }: PropsWithChildren) => (
    <div data-testid="cookie-management-buttons" {...props} />
  )
}));

jest.mock('../Header', () => ({
  Header: () => <div data-testid="modal-header" />
}));

jest.mock('../ScrollContent', () => ({
  ScrollContent: ({
    cookieTypes,
    selectionCookies
  }: {
    cookieTypes: Record<string, unknown>;
    selectionCookies: string[];
  }) => (
    <div data-testid="scroll-content">
      <span data-testid="cookie-types-count">
        {Object.keys(cookieTypes).length}
      </span>
      <span data-testid="selection-cookies-count">
        {selectionCookies.length}
      </span>
    </div>
  )
}));

describe('cookie-management/common/CookieManagementModal', () => {
  const defaultProps = {
    cookieTypes: {
      necessary: {
        type: 'necessary' as CookieManagementType,
        title: 'Necessary',
        description: 'Necessary cookies',
        cookies: []
      },
      functional: {
        type: 'functional' as CookieManagementType,
        title: 'Functional',
        description: 'Functional cookies',
        cookies: []
      }
    },
    isStrictMode: false,
    customizeCookie: false,
    selectionCookies: [] as string[],
    setSelectionCookies: jest.fn(),
    onCustomizeCookieClick: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render modal with all components', () => {
    render(<CookieManagementModal {...defaultProps} />);

    expect(screen.getByTestId('cookie-management-modal')).toBeInTheDocument();
    expect(screen.getByTestId('modal-container')).toBeInTheDocument();
    expect(screen.getByTestId('modal-popup')).toBeInTheDocument();
    expect(screen.getByTestId('modal-header')).toBeInTheDocument();
    expect(screen.getByTestId('scroll-content')).toBeInTheDocument();
    expect(screen.getByTestId('cookie-management-buttons')).toBeInTheDocument();
  });

  it('should display correct cookie types count', () => {
    const cookieTypes = {
      necessary: {
        type: 'necessary' as CookieManagementType,
        title: 'Necessary',
        description: '',
        cookies: []
      },
      functional: {
        type: 'functional' as CookieManagementType,
        title: 'Functional',
        description: '',
        cookies: []
      },
      analytical: {
        type: 'analytical' as CookieManagementType,
        title: 'Analytical',
        description: '',
        cookies: []
      }
    };

    render(
      <CookieManagementModal {...defaultProps} cookieTypes={cookieTypes} />
    );

    expect(screen.getByTestId('cookie-types-count')).toHaveTextContent('3');
  });

  it('should display correct selection cookies count', () => {
    const selectionCookies = ['necessary', 'functional'];

    render(
      <CookieManagementModal
        {...defaultProps}
        selectionCookies={selectionCookies}
      />
    );

    expect(screen.getByTestId('selection-cookies-count')).toHaveTextContent(
      '2'
    );
  });
});
