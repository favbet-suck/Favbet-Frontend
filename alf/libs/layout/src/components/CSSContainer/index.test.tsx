import React from 'react';
import { render, screen } from '@testing-library/react';
import CSSContainer from './index';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { THEME_COLOR: 'THEME_COLOR' },
  logAction: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    themes: { availableThemes: [{ name: 'favbet' }] },
    isCSSColorSchemeHidden: false
  }))
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({ pageType: 'mobile', isPWA: true }))
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COLOR_SCHEME_AUTO: 'auto',
  COLOR_SCHEME_DARK: 'dark',
  COLOR_SCHEME_LIGHT: 'light',
  COOKIES_KEYS: {
    COLOR_SCHEME: 'COLOR_SCHEME',
    SELECTED_COLOR_MODE: 'SELECTED_COLOR_MODE'
  },
  LOCAL_STORAGE_KEYS: { CSS_THEME: 'CSS_THEME' },
  getCookie: jest.fn(() => 'light'),
  setCookie: jest.fn(),
  setRootStyle: jest.fn(),
  getLocalStorageValue: jest.fn(() => 'light'),
  useSetBodyClass: jest.fn(() => ({
    setBodyClass: jest.fn(),
    removeBodyClass: jest.fn(),
    isClassExist: jest.fn(() => false)
  }))
}));

jest.mock('@namespace/themes', () => ({
  useThemesStore: jest.fn(() => ({
    colorScheme: {
      selectedColorMode: 'light',
      activeColorScheme: 'light',
      activeTheme: ''
    }
  })),
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  }
}));

jest.mock('../../hooks', () => ({
  useSetThemeClassToBody: jest.fn()
}));

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: { container: 'container' }
}));

describe('CSSContainer', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders with default props and matches snapshot', () => {
    const { container } = render(
      <CSSContainer CSS_THEME="favbet">
        <div data-testid="child">Child</div>
      </CSSContainer>
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders with custom className', () => {
    const { container } = render(
      <CSSContainer CSS_THEME="favbet" className="common">
        <div>Test</div>
      </CSSContainer>
    );

    expect(container).toMatchSnapshot();
  });

  it('falls back to DEFAULT_COLOR_SCHEME if cookie value not allowed', () => {
    const { getCookie } = jest.requireMock('@namespace/helpers');
    getCookie.mockImplementation(() => 'invalid');

    const { container } = render(
      <CSSContainer CSS_THEME="favbet" DEFAULT_COLOR_SCHEME="light">
        <div>Test</div>
      </CSSContainer>
    );

    expect(container).toMatchSnapshot();
  });
});
