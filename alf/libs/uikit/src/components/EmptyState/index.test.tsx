import { render } from '@testing-library/react';
import { EmptyState } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  }),
  useGetThemeImages: jest.fn(),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => []),
  useState: jest.fn(() => [false, () => true]),
  useCallback: jest.fn((val) => val)
}));

describe('@alf-uikit/src/components/EmptyState', () => {
  it('should render EmptyState with default params', () => {
    const { container } = render(<EmptyState subText="test" text="" />);
    expect(container).toMatchSnapshot();
  });

  it('should render EmptyState with additional params', () => {
    const { container } = render(
      <EmptyState
        image="test"
        Link={({ children, to, className }) => (
          <a href={to} className={className}>
            {children}
          </a>
        )}
        linkPath="test"
        linkText="test"
        text="test"
      />
    );
    expect(container).toMatchSnapshot();
  });
});
