import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { NavigationDrawer } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) }),
  LocalizedLink: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/NavigationDrawer', () => {
  it('should render NavigationDrawer with default params', () => {
    const { container } = render(<NavigationDrawer onClose={() => {}} />);
    expect(container).toMatchSnapshot();
  });

  it('should render NavigationDrawer with additional params', () => {
    const { container } = render(
      <NavigationDrawer body="test" footer="test" onClose={() => {}} />
    );
    expect(container).toMatchSnapshot();
  });
});
