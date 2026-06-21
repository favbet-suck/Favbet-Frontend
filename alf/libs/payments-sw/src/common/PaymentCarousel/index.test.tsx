import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useApplePay, usePaymentOptionsCarousel } from '../../hooks';
import { PaymentCarousel } from './index';

jest.mock('react-router', () => ({
  useSearchParams: jest.fn(() => [new URLSearchParams(), jest.fn()])
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  }),
  useThemeComponents: jest.fn().mockReturnValue({}),
  useGetThemeConfig: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  SwiperCarousel: ({ ...props }) => <div {...props} />,
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./PaymentMethodSlide', () => ({
  PaymentMethodSlide: ({
    serviceId,
    ...props
  }: {
    serviceId: string | number;
  }) => <div data-testid={serviceId} {...props} />
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  usePaymentsStore: jest.fn((prop) => {
    if (prop === 'applePayScriptInjectionStatus') {
      return 'idle';
    }
    return undefined;
  }),
  STORE_PROPS: {
    APPLE_PAY_SCRIPT_INJECTION_STATUS: 'applePayScriptInjectionStatus'
  }
}));

jest.mock('../../hooks', () => ({
  usePaymentOptionsCarousel: jest.fn().mockReturnValue({
    onSelect: jest.fn(),
    paymentOptions: [
      {
        name: 'Epay',
        icon: '',
        iconDark: '',
        id: 10119,
        carousel: undefined
      },
      {
        name: 'Google Pay',
        icon: '',
        iconDark: '',
        id: 10122,
        carousel: undefined
      }
    ],
    selectedPaymentOptionId: 10119
  }),
  usePaymentMode: jest.fn().mockReturnValue({
    isPaymentMethodMode: false
  }),
  useApplePay: jest.fn().mockReturnValue({
    isApplePayAvailableViaExternalScript: false,
    isApplePayAvailableViaNativeAPI: false,
    isApplePayScriptInjectionRequired: false
  })
}));

describe('payments-sw/src/common/PaymentCarousel', () => {
  it('should render without props', () => {
    const { container } = render(<PaymentCarousel />);
    expect(container).toMatchSnapshot();
  });

  it('should render slide', () => {
    const onSelectMock = jest.fn();
    jest.mocked(usePaymentOptionsCarousel).mockReturnValue({
      onSelect: onSelectMock,
      paymentOptions: [
        {
          name: 'Epay',
          icon: '',
          iconDark: '',
          id: 10119,
          carousel: undefined
        },
        {
          name: 'Google Pay',
          icon: '',
          iconDark: '',
          id: 10122,
          carousel: undefined
        }
      ],
      selectedPaymentOptionId: 10119
    });

    const { container, getByTestId } = render(<PaymentCarousel />);
    const targetNode = getByTestId('10119');
    fireEvent.click(targetNode);

    expect(onSelectMock).toHaveBeenCalledWith(10119);
    expect(container).toMatchSnapshot();
  });

  it('should render Google Pay', () => {
    const { getByTestId } = render(<PaymentCarousel />);
    const targetNode = getByTestId('10122');
    expect(targetNode).toBeInTheDocument();
  });

  it('should not render Google Pay', () => {
    jest.mocked(useApplePay).mockReturnValue({
      isApplePayAvailableViaExternalScript: false,
      isApplePayAvailableViaNativeAPI: true,
      isApplePayScriptInjectionRequired: false
    });
    const { queryByTestId } = render(<PaymentCarousel />);
    const targetNode = queryByTestId('10122');
    expect(targetNode).not.toBeInTheDocument();
  });
});
