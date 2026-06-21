import React from 'react';
import { render, screen } from '@testing-library/react';
import { PageComponentsContext, SiteSettingsContext } from '@namespace/cms';
import Footer from './index';

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: {
    container: 'container',
    customFooter: 'customFooter',
    components: 'components',
    row: 'row'
  }
}));

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    className,
    'data-role': dataRole,
    justify,
    direction,
    align,
    flexShrink,
    onClick
  }: {
    children: React.ReactNode;
    className?: string;
    'data-role'?: string;
    justify?: string;
    direction?: string;
    align?: string;
    flexShrink?: number;
    onClick?: () => void;
  }) => (
    <div
      data-testid={dataRole || 'box'}
      data-role={dataRole}
      data-justify={justify}
      data-direction={direction}
      data-align={align}
      data-flexshrink={flexShrink}
      className={className}
      onClick={onClick}
    >
      {children}
    </div>
  ),
  Select: ({
    options,
    value,
    onChange,
    size,
    style
  }: {
    options: { value: string | number; title: string }[];
    value?: string | number;
    onChange: (args: { value: string | number }) => void;
    size?: string;
    style?: React.CSSProperties;
  }) => (
    <select
      data-testid="theme-select"
      data-size={size}
      style={style}
      value={value ?? ''}
      onChange={(e) => onChange({ value: e.target.value })}
    >
      <option value="" disabled={true}>
        Choose Theme
      </option>
      {options.map((o) => (
        <option key={String(o.value)} value={o.value}>
          {o.title}
        </option>
      ))}
    </select>
  )
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely'),
  COOKIES_KEYS: {
    COLOR_THEME: 'COLOR_THEME'
  },
  LOCAL_STORAGE_KEYS: {
    TESTER: 'TESTER'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  getCookie: jest.fn((fallback?: string) => fallback ?? ''),
  setCookie: jest.fn(),
  getLocalStorageValue: jest.fn(),
  getSessionStorageValue: jest.fn(),
  COLOR_SCHEME_DARK: 'dark'
}));

const getCookieMock = jest.fn();
const getLocalStorageValueMock = jest.fn();
const DefaultComponent: React.FC = (props) => (
  <div data-testid="default-component" data-props={JSON.stringify(props)} />
);
const renderWithProviders = (
  ui: React.ReactElement,
  {
    componentsMap = { logo: DefaultComponent, snippet: DefaultComponent },
    siteSettings = {}
  } = {}
) => {
  return render(
    <PageComponentsContext.Provider value={componentsMap}>
      <SiteSettingsContext.Provider value={[siteSettings]}>
        {ui}
      </SiteSettingsContext.Provider>
    </PageComponentsContext.Provider>
  );
};

describe('Footer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    getCookieMock.mockImplementation(
      (_k: string, fallback?: string) => fallback ?? ''
    );
    getLocalStorageValueMock.mockReturnValue(false);
    Object.defineProperty(window, 'location', {
      value: { reload: jest.fn() },
      writable: true
    });
  });

  it('renders null when there are no footer rows', () => {
    const siteSettings = {
      components: {},
      componentsMobile: {},
      footer: { components: [] },
      footerMobile: { components: [] }
    };
    const { container } = renderWithProviders(<Footer />, { siteSettings });
    expect(container.firstChild).toBeNull();
  });

  it('renders in custom footer mode and uses mobile components', () => {
    const siteSettings = {
      componentsMobile: {
        'mc-1': { type: 'snippet', config: { id: 'FOOTER_RIGHT_NAV' } }
      },
      footerMobile: {
        components: [['mc-1']]
      },
      components: {},
      footer: { components: [] }
    };
    const { container } = renderWithProviders(
      <Footer
        isCustomFooter={true}
        classNames={{ components: 'cmp', row: 'rowCls' }}
      />,
      { siteSettings }
    );
    expect(screen.getAllByTestId('footer-row')).toHaveLength(1);
    expect(container).toMatchSnapshot();
  });

  it('omits Select when not tester', () => {
    getLocalStorageValueMock.mockReturnValue(false);
    const siteSettings = {
      components: {
        'comp-a': { type: 'logo', config: {} }
      },
      footer: {
        components: [['comp-a']]
      }
    };
    const { container } = renderWithProviders(<Footer />, { siteSettings });
    expect(screen.queryByTestId('theme-select')).toBeNull();
    expect(container).toMatchSnapshot();
  });
});
