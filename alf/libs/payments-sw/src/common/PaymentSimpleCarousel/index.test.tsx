import { render } from '@testing-library/react';
import { usePaymentSimpleCarousel } from './hooks/usePaymentSimpleCarousel';
import { PaymentSimpleCarousel } from './index';

jest.mock('./hooks/usePaymentSimpleCarousel');
jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  SwiperCarousel: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="swiper-carousel">{children}</div>
  ),
  AText: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="text">{children}</div>
  )
}));
jest.mock('./components/Slide', () => ({
  Slide: () => <div data-testid="slide" />
}));
jest.mock('./utils/calculateSlideWidth', () => ({
  calculateSlideWidth: jest.fn().mockReturnValue
}));

describe('PaymentSimpleCarousel', () => {
  beforeAll(() => {
    global.ResizeObserver = jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn()
    }));

    Object.defineProperty(HTMLElement.prototype, 'getBoundingClientRect', {
      configurable: true,
      value() {
        return {
          width: 320,
          height: 200,
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          x: 0,
          y: 0,
          toJSON: () => {}
        };
      }
    });
  });

  beforeEach(() => {
    (usePaymentSimpleCarousel as jest.Mock).mockReturnValue({
      selectedSlide: {
        serviceId: 1,
        name: 'Payment Method 1'
      },
      slidesData: [
        { serviceId: 1, name: 'Payment Method 1' },
        { serviceId: 2, name: 'Payment Method 2' }
      ],
      selectedPaymentMethodId: 1,
      getSlideIcon: jest.fn((serviceId) => `icon${serviceId}`),
      onSlideSelect: jest.fn()
    });
  });

  it('should not render carousel when selectedSlide is not defined', () => {
    (usePaymentSimpleCarousel as jest.Mock).mockReturnValue({
      selectedSlide: undefined,
      slidesData: [],
      selectedPaymentMethodId: null,
      getSlideIcon: jest.fn(),
      onSlideSelect: jest.fn()
    });

    const { queryByTestId } = render(
      <PaymentSimpleCarousel responsiveSlideWidth={false} />
    );
    const carousel = queryByTestId('swiper-carousel');

    expect(carousel).not.toBeInTheDocument();
  });

  it('should render the component correctly when selectedSlide is defined', () => {
    const { getByTestId } = render(
      <PaymentSimpleCarousel responsiveSlideWidth={false} />
    );
    const carousel = getByTestId('swiper-carousel');

    expect(carousel).toBeInTheDocument();
  });

  it('should render the payment system name when selectedSlide is defined', () => {
    const { getByText } = render(
      <PaymentSimpleCarousel responsiveSlideWidth={false} />
    );

    expect(getByText('Payment Method 1')).toBeInTheDocument();
  });

  it('should render the correct number of Slide components', () => {
    const { getAllByTestId } = render(
      <PaymentSimpleCarousel responsiveSlideWidth={false} />
    );

    const slides = getAllByTestId('slide');

    expect(slides.length).toBe(2);
  });

  it('should not render content when wrapper width is zero', () => {
    const original = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'getBoundingClientRect'
    );

    Object.defineProperty(HTMLElement.prototype, 'getBoundingClientRect', {
      configurable: true,
      value() {
        return {
          width: 0,
          height: 0,
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          x: 0,
          y: 0,
          toJSON: () => {}
        };
      }
    });

    const { queryByTestId } = render(
      <PaymentSimpleCarousel responsiveSlideWidth={true} />
    );

    expect(queryByTestId('swiper-carousel')).not.toBeInTheDocument();

    if (original) {
      Object.defineProperty(
        HTMLElement.prototype,
        'getBoundingClientRect',
        original
      );
    }
  });
});
