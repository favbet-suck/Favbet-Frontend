import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { usePaymentsStore } from '../../../store';
import { UnverifiedUserWithdrawScreen } from './index';

let mockPush: jest.Mock;
const mockRedirectUrl = 'personal-office/profile/data/';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value)
  })
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div />
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({ payments: {} })
}));

jest.mock('@namespace/router', () => {
  mockPush = jest.fn();

  return {
    useHistory: jest.fn().mockReturnValue({
      push: mockPush
    })
  };
});

jest.mock('../../../hooks', () => ({
  useVerifyUrl: jest.fn().mockReturnValue(() => mockRedirectUrl)
}));

jest.mock('../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    isPaymentServicesLoaded: true,
    isPaymentMethodsLoaded: true
  }),
  STORE_PROPS: {
    IS_PAYMENT_SERVICES_LOADED: 'isPaymentServicesLoaded',
    IS_PAYMENT_METHODS_LOADED: 'isPaymentMethodsLoaded'
  }
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children?: ReactNode }) => (
    <div>{children}</div>
  )
}));

jest.mock('../../../common/PaymentCarousel', () => ({
  PaymentCarousel: () => <div data-testid="payment-carousel" />
}));

jest.mock('../../../common/PaymentSimpleCarousel', () => ({
  PaymentSimpleCarousel: () => <div data-testid="payment-simple-carousel" />
}));

jest.mock('../UnverifiedUserServiceProperties', () => ({
  UnverifiedUserServiceProperties: () => (
    <div data-testid="unverified-user-service-properties" />
  )
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Button: ({ children, ...props }: { children?: ReactNode }) => (
    <button data-testid="verification-button" {...props}>
      {children}
    </button>
  ),
  Overlay: () => <div data-testid="loader" />
}));

const useOtherSettingsMock = jest.mocked(useOtherSettings);
const usePaymentsStoreMock = jest.mocked(usePaymentsStore);

describe('../../common/UnverifiedUserWithdrawScreen', () => {
  it('when both paymentServices and paymentMethods are not loaded, the loader should be rendered', () => {
    usePaymentsStoreMock.mockReturnValueOnce({
      isPaymentServicesLoaded: false,
      isPaymentMethodsLoaded: false
    });

    const { getByTestId } = render(<UnverifiedUserWithdrawScreen />);
    const loader = getByTestId('loader');

    expect(loader).toBeInTheDocument();
  });

  it('when paymentServices is loaded but paymentMethods are not, the content should be rendered', () => {
    usePaymentsStoreMock.mockReturnValueOnce({
      isPaymentServicesLoaded: true,
      isPaymentMethodsLoaded: false
    });

    const { container } = render(<UnverifiedUserWithdrawScreen />);

    expect(container).toMatchSnapshot();
  });

  it('when paymentMethods is loaded but paymentServices are not, the content should be rendered', () => {
    usePaymentsStoreMock.mockReturnValueOnce({
      isPaymentServicesLoaded: false,
      isPaymentMethodsLoaded: true
    });

    const { container } = render(<UnverifiedUserWithdrawScreen />);

    expect(container).toMatchSnapshot();
  });

  it('if both PaymentServices and PaymentMethods are loaded, correct layout should be rendered', () => {
    const { container } = render(<UnverifiedUserWithdrawScreen />);

    expect(container).toMatchSnapshot();
  });

  it('renders PaymentSimpleCarousel when balanceCarouselType is simple', () => {
    useOtherSettingsMock.mockReturnValueOnce({
      payments: { balanceCarouselType: 'simple' }
    });

    const { getByTestId } = render(<UnverifiedUserWithdrawScreen />);

    expect(getByTestId('payment-simple-carousel')).toBeInTheDocument();
  });

  it('renders PaymentCarousel when balanceCarouselType is not simple', () => {
    useOtherSettingsMock.mockReturnValueOnce({
      payments: { balanceCarouselType: '' }
    });

    const { getByTestId } = render(<UnverifiedUserWithdrawScreen />);

    expect(getByTestId('payment-carousel')).toBeInTheDocument();
  });

  it('after clicking the button, the redirect should be triggered', () => {
    const { getByTestId } = render(<UnverifiedUserWithdrawScreen />);
    const button = getByTestId('verification-button');

    fireEvent.click(button);

    expect(mockPush).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith(mockRedirectUrl);
  });
});
