import { render } from '@testing-library/react';
import { GridItem } from './index';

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

describe('@alf-uikit/src/components/GridItem', () => {
  it('should render GridItem with default params', () => {
    const { container } = render(<GridItem />);
    expect(container).toMatchSnapshot();
  });

  it('should render GridItem with additional params', () => {
    const { container } = render(
      <GridItem count={1} isPinned={true} text="test" iconName="test" />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render GridItem with isActive', () => {
    const { container } = render(
      <GridItem count={1} isActive={true} to="test" />
    );
    expect(container).toMatchSnapshot();
  });
});
