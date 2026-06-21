import { ReactElement, useContext } from 'react';
import { render } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useGetPaymentService, usePaymentsStore } from '../../store';
import { PaymentsView } from './index';

jest.mock('../../constants', () => ({
  PAYMENT_TYPES: {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw'
  },
  CRYPTO_SIDS: []
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: () => {},
  CommonLoader: (props: unknown) => global.mockComponent('CommonLoader')(props)
}));

jest.mock('../../utils/isPaymentSystemInBalancer', () => ({
  isPaymentSystemInBalancer: jest.fn().mockReturnValue(true)
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({
    children,
    ...props
  }: {
    children: ReactElement;
  }) => <div {...props}>{children}</div>,
  useStatuses: jest.fn(() => ({ documentStatusFormatStatus: {} })),
  DOCUMENT_STATUSES: {
    VERIFIED: 'VERIFIED',
    REPEATED_VERIFICATION_REQUIRED: 'REPEATED_VERIFICATION_REQUIRED'
  }
}));

jest.mock('@alf/uikit', () => ({
  InfoMessage: ({ children, ...props }: { children: ReactElement }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children: ReactElement }) => (
    <div {...props}>{children}</div>
  ),
  Overlay: (props: Record<string, unknown>) => (
    <div {...props}>
      <div data-testId="loader" />
    </div>
  )
}));

jest.mock('../../hooks/useIsRedirectedAfterMicrotransaction', () => ({
  useIsRedirectedAfterMicrotransaction: jest.fn().mockReturnValue({
    isRedirectedAfterMicrotransaction: false
  })
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext',
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/themes', () => ({
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  getThemesComponent: jest.fn()
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('../PaymentCarousel', () => ({
  PaymentCarousel: ({ children, ...props }: { children: ReactElement }) => (
    <div {...props} data-testid="carousel">
      {children}
    </div>
  )
}));

jest.mock('../PaymentSimpleCarousel', () => ({
  PaymentSimpleCarousel: ({ children }: { children: ReactElement }) => (
    <div data-testid="PaymentSimpleCarousel">{children}</div>
  )
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    isPaymentServicesLoaded: true,
    activePaymentType: 'deposit'
  }),
  STORE_PROPS: {},
  paymentsActions: {
    SET_ACTIVE_SERVICE: jest.fn(),
    GET_IS_FIRST_DEPOSIT_DONE: jest.fn()
  },
  useGetPaymentSystemsByType: jest.fn().mockReturnValue([{ serviceId: 10124 }]),
  useGetPaymentService: jest.fn().mockReturnValue({ limits: {} })
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn((value) => {
    if (value === 'PageContext') {
      return {};
    }

    return [];
  })
}));

jest.mock('./OUGTaxInfo', () => () => <div data-testid="oug-tax-info" />);
jest.mock('./common/VerificationInfoBlock', () => ({
  VerificationInfoBlock: () => <div data-testid="verificationInfoBlock" />
}));

let mockUseGetPaymentsConfigSW: jest.Mock;
jest.mock('../../hooks', () => {
  mockUseGetPaymentsConfigSW = jest.fn();
  return {
    useGetPaymentsConfigSW: mockUseGetPaymentsConfigSW
  };
});

let mockSuccessNotification: jest.Mock;

jest.mock('@namespace/notifications', () => {
  mockSuccessNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      successNotification: mockSuccessNotification
    }))
  };
});

jest.mock('./common/MandatoryLimitsInfoMessage', () => () => (
  <div data-testid="MandatoryLimitsInfoMessage" />
));

describe('payments-sw/src/common/PaymentsView', () => {
  const children = <div>children</div>;

  it('should render without props', () => {
    const { container } = render(<PaymentsView>{children}</PaymentsView>);
    expect(container).toMatchSnapshot();
  });

  it('should render OUGTaxInfo component when "showOUGTaxInfo" true', () => {
    (useContext as jest.Mock).mockImplementationOnce((context) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              showOUGTaxInfo: true
            }
          }
        };
      }

      return [
        {
          isPaymentServicesLoaded: true,
          isServiceLimitsLoaded: true
        },
        { SET_ACTIVE_SERVICE: jest.fn(), GET_IS_FIRST_DEPOSIT_DONE: jest.fn() }
      ];
    });

    const { getByTestId } = render(<PaymentsView>{children}</PaymentsView>);
    const result = getByTestId('oug-tax-info');

    expect(result).toBeInTheDocument();
  });

  it('should not render OUGTaxInfo component when "showOUGTaxInfo" false', () => {
    (useContext as jest.Mock).mockImplementationOnce((context: string) => {
      if (context === 'PageContext') {
        return {
          page: {
            pageConfig: {
              showOUGTaxInfo: false
            }
          }
        };
      }

      return [];
    });

    const { queryByTestId } = render(<PaymentsView>{children}</PaymentsView>);
    const result = queryByTestId('oug-tax-info');

    expect(result).not.toBeInTheDocument();
  });

  it('should render MandatoryLimitsInfoMessage when RG limits enabled, maxDeposit is 0 and activePaymentType is deposit', () => {
    (useStatuses as jest.Mock).mockReturnValueOnce({
      documentStatusFormatStatus: {},
      isNeedSetupLimits: true
    });
    (useGetPaymentService as jest.Mock).mockReturnValueOnce({
      limits: { max: 0 }
    });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      isPaymentServicesLoaded: true,
      activePaymentType: 'deposit'
    });

    const { getByTestId } = render(<PaymentsView>{children}</PaymentsView>);
    const mandatoryLimitsInfoMessage = getByTestId(
      'MandatoryLimitsInfoMessage'
    );

    expect(mandatoryLimitsInfoMessage).toBeInTheDocument();
  });

  it('should not render MandatoryLimitsInfoMessage when RG limits enabled and maxDeposit is 0 and activePaymentType is not deposit', () => {
    (useStatuses as jest.Mock).mockReturnValue({
      documentStatusFormatStatus: {},
      isNeedSetupLimits: true
    });
    (useGetPaymentService as jest.Mock).mockReturnValue({ limits: { max: 0 } });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue({
      isPaymentServicesLoaded: true,
      activePaymentType: 'depositFiat'
    });

    const { queryByTestId } = render(<PaymentsView>{children}</PaymentsView>);
    const mandatoryLimitsInfoMessage = queryByTestId(
      'MandatoryLimitsInfoMessage'
    );

    expect(mandatoryLimitsInfoMessage).not.toBeInTheDocument();
  });
});
