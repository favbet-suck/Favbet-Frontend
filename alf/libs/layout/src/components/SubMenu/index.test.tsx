import { render } from '@testing-library/react';
import { useConfig } from '@namespace/cms';
import SubMenu from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{ mainTags: [] }])
}));
jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useConfig: jest.fn(),
  useSiteSettings: jest.fn().mockReturnValue({
    otherSettings: {}
  })
}));
jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn().mockReturnValue(() => {})
}));
jest.mock('@namespace/common', () => ({
  ...jest.requireActual('@namespace/common'),
  UserSettings: () => <div />,
  useUserSettings: jest.fn().mockReturnValue({
    showTimeZoneSelector: true,
    showLineSettings: true,
    isShowLanguageUserSettings: true,
    showCoefSwitcher: true,
    showSettings: true
  })
}));
jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useLocation: jest.fn().mockReturnValue({ pathname: '/test' })
}));

describe('libs/layout/SubMenu', () => {
  it('it should render "prematch-header-container"', () => {
    useConfig.mockReturnValue({
      config: {
        containerDataRole: 'prematch-header-container',
        mainMenu: [{ id: 'in-play', title: 'in-play', link: '/live/all' }]
      }
    });

    const { container } = render(<SubMenu id="submenu-prematch-id" />);

    const result = container.querySelector(
      '[data-role="prematch-header-container"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('it should render "live-header-container"', () => {
    useConfig.mockReturnValue({
      config: {
        containerDataRole: 'live-header-container',
        mainMenu: [{ id: 'in-play', title: 'in-play', link: '/live/all' }]
      }
    });

    const { container } = render(<SubMenu id="submenu-live-id" />);

    const result = container.querySelector(
      '[data-role="live-header-container"]'
    );

    expect(result).toBeInTheDocument();
  });

  it('it should render "cybersport-header-container"', () => {
    useConfig.mockReturnValue({
      config: {
        containerDataRole: 'cybersport-header-container',
        mainMenu: [{ id: 'in-play', title: 'in-play', link: '/live/all' }]
      }
    });

    const { container } = render(<SubMenu id="submenu-cybersport-id" />);

    const result = container.querySelector(
      '[data-role="cybersport-header-container"]'
    );

    expect(result).toBeInTheDocument();
  });
});
