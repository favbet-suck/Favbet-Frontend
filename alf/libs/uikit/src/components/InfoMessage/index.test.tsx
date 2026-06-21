import { render } from '@testing-library/react';
import { InfoMessage } from './index';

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
  useCallback: jest.fn((val: unknown) => val)
}));

describe('@alf-uikit/src/components/InfoMessage', () => {
  it('should render InfoMessage with default params', () => {
    const { container } = render(<InfoMessage />);
    expect(container).toMatchSnapshot();
  });

  it('should render InfoMessage with additional params', () => {
    const { container } = render(<InfoMessage icon="test">Test</InfoMessage>);
    expect(container).toMatchSnapshot();
  });

  it('should render InfoMessage with info icon', () => {
    const { container } = render(<InfoMessage icon="info">Info</InfoMessage>);
    expect(container).toMatchSnapshot();
  });
});
