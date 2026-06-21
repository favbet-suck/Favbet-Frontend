import { render } from '@testing-library/react';
import { CarouselPaymentMethodsIcon } from './index';

jest.mock('../../../utils/getKeyByServiceId', () => ({
  getKeyByServiceId: jest.fn().mockReturnValue('EPAY')
}));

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

describe('payments-sw/src/common/PaymentCarousel/CarouselPaymentMethodsIcon', () => {
  it('should render without props', () => {
    const { container } = render(<CarouselPaymentMethodsIcon id={1} />);
    expect(container).toMatchSnapshot();
  });

  it('should render img', () => {
    const { container } = render(
      <CarouselPaymentMethodsIcon id={1} icon="icon" />
    );
    const imgNode = container.querySelector('img');
    expect(imgNode).not.toBeNull();
    expect(container).toMatchSnapshot();
  });
});
