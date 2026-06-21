import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import * as Router from '@namespace/router';
import FullScreenPopup from './index';

jest.mock('./index.module.css', () => ({
  __esModule: true,
  default: {
    fullScreenPopup: 'fullScreenPopup',
    withMenu: 'withMenu',
    navMenu: 'navMenu'
  }
}));

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    className
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="box" className={className}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  POPUP_TYPES: {
    PROFILE_MENU: 'profile-menu',
    SPORT_SETTINGS: 'sport-settings',
    NAV_MENU: 'nav-menu'
  },
  SESSION_STORAGE_KEYS: { TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW' },
  POPUP_TYPES_WITHOUT_MENU: ['sport-settings'],
  getSessionStorageValue: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: () => ({ ProfileMenu: undefined })
}));

jest.mock('../ProfileMenu', () => ({
  __esModule: true,
  default: () => <div data-testid="profile-menu">ProfileMenu</div>
}));

const useSearchParamsMock = Router.useSearchParams as jest.Mock;
const renderWithPopup = (popup: string | undefined) => {
  useSearchParamsMock.mockReturnValue({ popup });
  return render(<FullScreenPopup />);
};

describe('FullScreenPopup', () => {
  beforeEach(() => {
    jest.spyOn(React, 'useContext').mockReturnValue({
      'nav-menu': ({ isMobileMenu }: { isMobileMenu: boolean }) => (
        <div data-testid="nav-menu">NavMenu:{String(isMobileMenu)}</div>
      )
    });
  });

  afterEach(() => {
    cleanup();
    jest.clearAllMocks();
    document.body.style.overflow = '';
  });

  it('renders null when popup is not set', () => {
    const { container } = renderWithPopup(undefined);

    expect(container.firstChild).toBeNull();
    expect(container).toMatchSnapshot();
  });

  it('renders ProfileMenu when popup=profile-menu', () => {
    const { container, unmount } = renderWithPopup('profile-menu');

    expect(screen.getByTestId('profile-menu')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('renders NavMenu when popup=nav-menu and applies navMenu class', () => {
    const { container } = renderWithPopup('nav-menu');

    expect(screen.getByTestId('nav-menu')).toHaveTextContent('NavMenu:true');
    expect(container).toMatchSnapshot();
  });

  it('returns null for a popup in POPUP_TYPES_WITHOUT_MENU', () => {
    const { container } = renderWithPopup('sport-settings');

    expect(container.firstChild).toBeNull();
    expect(container).toMatchSnapshot();
  });
});
