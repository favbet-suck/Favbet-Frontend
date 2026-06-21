import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { PaymentMethodSlide } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="targetBox" {...props}>
      {children}
    </div>
  ),
  AText: (props: unknown) => global.mockComponent('AText')(props)
}));

jest.mock('../CarouselPaymentMethodsIcon', () => ({
  CarouselPaymentMethodsIcon: (props: unknown) =>
    global.mockComponent('CarouselPaymentMethodsIcon')(props)
}));

describe('payments-sw/src/common/PaymentCarousel/PaymentMethodSlide', () => {
  it('should have specific class', () => {
    const { getByTestId } = render(
      <PaymentMethodSlide
        name="Epay"
        isSelected={true}
        serviceId="101"
        icon=""
      />
    );
    expect(getByTestId('targetBox')).toHaveClass('methodSlideSelected');
  });

  it('should render text passed with props', () => {
    const { container, getByText } = render(
      <PaymentMethodSlide
        isSelected={false}
        name="Epay"
        serviceId="101"
        icon=""
      />
    );
    expect(getByText(/epay/i)).toBeTruthy();
    expect(container).toMatchSnapshot();
  });
});
