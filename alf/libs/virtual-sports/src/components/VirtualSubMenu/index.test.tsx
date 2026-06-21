import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useVirtualSportsStore } from '../../store';
import VirtualSubMenu from './index';

const mockFilterSegments = jest.fn();

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  SubMenu: (props: Record<string, unknown>) =>
    global.mockComponent('SubMenu')(props),
  UserSettings: (props: Record<string, unknown>) =>
    global.mockComponent('UserSettings')(props),
  useUserSettings: jest.fn().mockReturnValue({
    showTimeZoneSelector: true,
    isShowLanguageUserSettings: true,
    showSettings: true
  })
}));

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  LOG_ACTIONS: {
    VSPORT_TOP_CATEGORY_CLICK: 'VSPORT_TOP_CATEGORY_CLICK'
  }
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    virtualSportsFrame: '/virtual-sports'
  }),
  useConfig: jest.fn()
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  getRootPath: jest.fn((value) => value)
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  useLocation: jest.fn().mockReturnValue({ pathname: '/virtual-sports' })
}));

jest.mock('../../store', () => ({
  useVirtualSportsStore: jest.fn()
}));

jest.mock('../../utils/getVSPath', () => ({
  __esModule: true,
  default: jest.fn((value) => value)
}));

const mockFeed = {
  providers: {
    ids: ['betradar'],
    data: {
      betradar: {
        providerId: 'betradar',
        providerName: 'Betradar',
        categoryId: 'betradar',
        categoryName: 'betradar',
        games: ['dogs', 'horses']
      }
    },
    isLoaded: true
  },
  games: {
    ids: ['dogs', 'horses'],
    data: {
      dogs: {
        gameCode: 'dogs',
        gameId: 'dogs',
        provider: 'betradar'
      },
      horses: {
        gameCode: 'horses',
        gameId: 'horses',
        provider: 'betradar'
      }
    },
    isLoaded: true
  }
};

describe('VirtualSubMenu', () => {
  const mockUseDeviceStore = useDeviceStore as unknown as jest.Mock;
  const mockUseConfig = useConfig as unknown as jest.Mock;
  const mockUseVirtualSportsStore =
    useVirtualSportsStore as unknown as jest.Mock;
  const mockUseUserSegmentsIncludes =
    useUserSegmentsIncludes as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseVirtualSportsStore.mockReturnValue({ feed: mockFeed });
    mockUseConfig.mockReturnValue({ config: { mainMenu: [], secondMenu: [] } });
    mockFilterSegments.mockReturnValue(true);
    mockUseUserSegmentsIncludes.mockReturnValue(mockFilterSegments);
  });

  it('should render SubMenu with correct props on desktop', () => {
    mockUseDeviceStore.mockReturnValue({ isDesktop: true });

    const { container } = render(<VirtualSubMenu id="virtual-submenu" />);

    expect(container).toMatchSnapshot();
  });

  it('should render SubMenu without UserSettings on mobile', () => {
    mockUseDeviceStore.mockReturnValue({ isDesktop: false });

    const { container } = render(<VirtualSubMenu id="virtual-submenu" />);

    expect(container).toMatchSnapshot();
  });

  it('should filter menu items by user segments', () => {
    mockUseDeviceStore.mockReturnValue({ isDesktop: true });
    mockFilterSegments.mockImplementation((segments) =>
      segments?.includes('vip')
    );

    mockUseConfig.mockReturnValue({
      config: {
        mainMenu: [
          {
            id: 'item1',
            title: 'Item 1',
            link: '/item1',
            userSegments: ['vip']
          },
          {
            id: 'item2',
            title: 'Item 2',
            link: '/item2',
            userSegments: ['guest']
          }
        ],
        secondMenu: []
      }
    });

    const { container } = render(<VirtualSubMenu id="virtual-submenu" />);

    expect(container).toMatchSnapshot();
  });

  it('should render menu items from feed providers', () => {
    mockUseDeviceStore.mockReturnValue({ isDesktop: true });

    const { container } = render(<VirtualSubMenu id="virtual-submenu" />);

    expect(mockFilterSegments).toHaveBeenCalled();
    expect(container).toMatchSnapshot();
  });
});
