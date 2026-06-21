import type { HTMLAttributes, ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import useDetectKeyboardOpen from '../../utils/useDetectKeyboardOpen';
import BottomNavigationMenu from './index';

jest.mock('../../utils/useDetectKeyboardOpen');

jest.mock('@alf/uikit', () => {
  type BoxProps = HTMLAttributes<HTMLDivElement> & {
    children?: ReactNode;
    'data-role'?: string;
  };
  type ATextProps = HTMLAttributes<HTMLDivElement> & {
    children?: ReactNode;
  };
  return {
    Box: ({ children, 'data-role': dataRole, ...rest }: BoxProps) => (
      <div data-testid={dataRole || 'box'} data-role={dataRole} {...rest}>
        {children}
      </div>
    ),
    AText: ({ children, ...rest }: ATextProps) => (
      <div data-testid="text" {...rest}>
        {children}
      </div>
    )
  };
});

jest.mock('@namespace/ab-test', () => ({
  useABTestStore: jest.fn(() => ({ abSegments: [], isSegmentsLoaded: true }))
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { LOGIN_OPEN: 'LOGIN_OPEN', SECTION_OPEN: 'SECTION_OPEN' },
  useLogAmplitude: jest.fn(() => jest.fn())
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    home: '/home',
    settings: '/settings',
    promotions: '/promotions'
  })),
  useMobileNavMenuSettings: jest.fn(() => ({
    navMenu: [
      {
        image: '/img/home.svg',
        imageActive: '/img/home_active.svg',
        title: 'menu.home',
        action: '/home/',
        highlightOnPages: ['/home']
      },
      {
        image: '/img/sports.svg',
        imageActive: '/img/sports_active.svg',
        title: 'menu.sports',
        action: '/sports/',
        highlightOnPages: ['/sports']
      }
    ],
    menuItemImage: '/img/menu.svg',
    menuItemImageOpen: '/img/menu_open.svg',
    menuItemImageActive: '/img/menu_active.svg',
    menuItemTitle: 'menu.title',
    highlightOnPages: ['/settings']
  })),
  useOtherSettings: jest.fn(() => ({ animationByActionNavMenuList: [] }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ t: (k: string) => k }),
  useLocation: jest.fn(() => ({ pathname: '/casino' }))
}));

jest.mock('@namespace/router', () => ({
  useAddSearchParams: jest.fn(() => mockAddSearchParams),
  useHistory: jest.fn(() => ({ push: mockPush })),
  useSearchParams: jest.fn(() => ({}))
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  formatAsUriParameters: jest.fn(() => '')
}));

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual<typeof import('@namespace/user/src/store')>(
    '@namespace/user/src/store'
  );
  return {
    ...actual,
    useIsLoggedIn: jest.fn()
  };
});

const mockPush = jest.fn();
const mockAddSearchParams = jest.fn();
const mockedUseDetectKeyboardOpen = useDetectKeyboardOpen as jest.Mock;

describe('BottomNavigationMenu', () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockAddSearchParams.mockReset();
    mockedUseDetectKeyboardOpen.mockReturnValue(false);
  });

  it('returns null when keyboard is open', () => {
    mockedUseDetectKeyboardOpen.mockReturnValue(true);

    const { container } = render(
      <BottomNavigationMenu
        classNames={{}}
        activeTextColor="header_accent_color_1"
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders items and set active item based on pathname', () => {
    render(
      <BottomNavigationMenu
        classNames={{ menuItem: 'menuCls', activeMenuItem: 'active' }}
        activeTextColor="header_accent_color_1"
      />
    );
    const items = screen.getAllByTestId('bottom-navigation-menu-item');
    expect(items).toHaveLength(2);

    const homeItem = items.find(
      (n) => n.getAttribute('data-action') === '/home/'
    )!;
    const sportsItem = items.find(
      (n) => n.getAttribute('data-action') === '/sports/'
    )!;

    expect(homeItem.className).not.toContain('active');
    expect(sportsItem.className).not.toContain('active');
    expect(screen.getAllByTestId('text').map((n) => n.textContent)).toEqual(
      expect.arrayContaining(['menu.home', 'menu.sports'])
    );
  });

  it('clicking a route item pushes route', () => {
    render(
      <BottomNavigationMenu
        classNames={{}}
        activeTextColor="header_accent_color_1"
      />
    );

    const sportsItem = screen
      .getAllByTestId('bottom-navigation-menu-item')
      .find((n) => n.getAttribute('data-action') === '/sports/')!;
    fireEvent.click(sportsItem);

    expect(mockPush).toHaveBeenCalledWith('/sports/');
  });

  it('clicking profile menu adds search params for guest', () => {
    render(
      <BottomNavigationMenu
        classNames={{}}
        activeTextColor="header_accent_color_1"
      />
    );
    const profileBtn = screen.getByTestId('bottom-navigation-menu-item-menu');
    fireEvent.click(profileBtn);

    expect(mockAddSearchParams).toHaveBeenCalledWith(
      { popup: 'profile-menu', from: 'nav-menu' },
      null,
      true
    );
  });
});
