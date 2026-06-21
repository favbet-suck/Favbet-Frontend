import { render } from '@testing-library/react';
import { AlertNotification } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeIcons: jest.fn(),
  useGetThemeConfig: jest.fn(() => ({})),
  COLOR_SCHEME: 'primary',
  ELEMENT_NAMES: {
    BUTTON: 'Button',
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPartnerComponent: jest.fn((Component, _componentName) => Component)
}));

describe('@alf-uikit/src/components/AlertNotification', () => {
  it('should render AlertNotification with default params', () => {
    const { container } = render(
      <AlertNotification onClose={() => alert('close')} />
    );
    expect(container).toMatchSnapshot();
  });

  it('should render AlertNotification with onMouseEnter and onMouseLeave', () => {
    const { container } = render(
      <AlertNotification
        message="Alert message"
        onClose={() => alert('close')}
        onMouseEnter={() => {}}
        onMouseLeave={() => {}}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
