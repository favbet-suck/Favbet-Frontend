import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import Deposit from './Deposit';

jest.mock('../../common/PaymentsView', () => ({
  PaymentsView: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./PaymentForms/Epay', () => ({
  EpayDepositForm: ({
    children,
    onDeposit,
    ...props
  }: {
    children?: ReactNode;
    onDeposit?: () => void;
  }) => (
    <div data-testid="epay" {...props}>
      {children}
      <button data-testid="submit-button" onClick={onDeposit}>
        Submit
      </button>
    </div>
  )
}));

jest.mock('@alf/uikit', () => ({
  InputSelect: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  TextCopy: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/themes', () => ({
  useThemeComponents: jest.fn().mockReturnValue({}),
  getThemesComponent: jest.fn().mockReturnValue({}),
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  }
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedRedirect: jest.fn(),
  useI18n: jest.fn().mockReturnValue({ t: jest.fn((value) => value) })
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activePaymentType: 'deposit',
    activeServiceId: 6000,
    activePaymentMethodId: null
  }),
  STORE_PROPS: {
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID',
    ACTIVE_PAYMENT_TYPE: 'ACTIVE_PAYMENT_TYPE',
    ACTIVE_PAYMENT_METHOD_ID: 'ACTIVE_PAYMENT_METHOD_ID'
  },
  paymentsActions: {
    SET_ACTIVE_PAYMENT_TYPE: jest.fn(),
    SET_ACTIVE_SERVICE: jest.fn()
  }
}));

jest.mock('./utils/getFormByPaymentMethod', () => ({
  getFormByPaymentMethod: jest.fn()
}));

jest.mock('./utils/getFormByService', () => ({
  getFormByService: jest.fn()
}));

jest.mock('../../utils/getKeyByServiceId', () => ({
  getKeyByServiceId: jest.fn()
}));

jest.mock('./PaymentMethodForms/constants', () => ({
  DEPOSIT_PAYMENT_FORMS_MAP: {}
}));

jest.mock('./PaymentForms', () => ({
  servicesFormsMap: {}
}));

jest.mock('./utils/getDepositForm', () => ({
  getDepositForm: jest
    .fn()
    .mockReturnValue((props: { children?: ReactNode }) => (
      <div data-testid="epay" {...props} />
    ))
}));

jest.mock('../../hooks/usePaymentMode', () => ({
  usePaymentMode: jest.fn().mockReturnValue({ isPaymentMethodMode: false })
}));

let mockErrorNotification: jest.Mock;
jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      errorNotification: mockErrorNotification
    }))
  };
});

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({ payments: {} })
}));

jest.mock('../../hooks', () => ({
  useDeposit: jest.fn().mockReturnValue({
    onDeposit: jest.fn()
  }),
  useVerifyUrl: jest.fn().mockReturnValue(jest.fn(() => 'url')),
  useRecommendedDepositAmount: jest.fn().mockReturnValue(100),
  useSetActivePaymentType: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logPostConversionTracking: jest.fn()
}));

jest.mock('../../common/InfoScreen', () => ({
  InfoScreen: ({ title, ...props }: { title: string }) => (
    <div {...props}>{title}</div>
  )
}));

jest.mock('../../common/DevelopmentInfo', () => ({
  DevelopmentInfo: (props: Record<string, unknown>) =>
    global.mockComponent('DevelopmentInfo')(props)
}));

jest.mock('../../hooks/useInjectApplePayScript', () => ({
  useInjectApplePayScript: jest.fn()
}));

const useOtherSettingsMock = useOtherSettings as jest.Mock;

describe('payments-sw/src/components/Deposit', () => {
  it('should renders without props', () => {
    const { container } = render(<Deposit />);
    expect(container).toMatchSnapshot();
  });

  it('should renders info screen for addicted or suspended users', () => {
    const infoScreenTitle = 'personalOffice.balance.sw.deposit.userInfo';
    useUserStore.setState({
      accountStatuses: {
        isSuspendedUser: true,
        isAddictedUser: true
      }
    });

    const { getByText } = render(<Deposit />);

    expect(getByText(infoScreenTitle)).toBeInTheDocument();
  });

  it('should render Epay form', () => {
    const { getByTestId } = render(<Deposit />);

    expect(getByTestId('epay')).toBeInTheDocument();
  });

  xit('should show deposit limit error notification if isNeedSetupLimits and isNeedSetupDepositLimitCheck are both equal to true', () => {
    useOtherSettingsMock.mockReturnValueOnce({
      postConversionType: 'action',
      isNeedSetupDepositLimitCheck: true
    });

    useUserStore.setState({
      accountStatuses: {
        isNeedSetupLimits: true
      }
    });

    const { getByTestId } = render(<Deposit />);
    const submitButton = getByTestId('submit-button');

    fireEvent.click(submitButton);

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'balance.deposit.depositlimit.error'
    );
  });
});
