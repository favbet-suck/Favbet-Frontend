import { render } from '@testing-library/react';
import UnverifiedUserToast from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: React.ReactNode }) => (
    <span>{children}</span>
  ),
  Button: () => null,
  Notification: () => <div data-testid="notification" />,
  Box: () => null
}));

jest.mock('@namespace/common', () => ({
  useUserSettings: jest.fn(() => ({})),
  useIsComponentOnPage: jest.fn(() => ({})),
  lazyComponent: () => {},
  useIsNavMenuVisible: jest.fn().mockReturnValue(true)
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useGeneralRoutes: () => ({}),
  useMobileNavMenuSettings: jest.fn().mockReturnValue({}),
  COMPONENTS_TYPES: {},
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'SiteSettingsContext':
        return [];
      default:
        return undefined;
    }
  })
}));

describe('libs/notifications/UnverifiedUserToast', () => {
  it('should render component content for regular pages', () => {
    const onClose = jest.fn();
    const { getByTestId } = render(<UnverifiedUserToast onClose={onClose} />);
    const result = getByTestId('notification');

    expect(result).toBeInTheDocument();
  });
});
