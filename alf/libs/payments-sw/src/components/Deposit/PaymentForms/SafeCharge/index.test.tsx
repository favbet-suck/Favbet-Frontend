import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { PAYMENT_SERVICE_IDS } from '../../../../constants';
import { useTokens } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { SafeChargeDepositForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  components?: Array<{ type?: string }>;
};

type FormBuilderMockProps = MockComponentProps & {
  onSubmit?: (data: Record<string, unknown>) => void;
};

jest.mock('@namespace/forms', () => ({
  ...jest.requireActual('@namespace/forms'),
  FormBuilder: (props: Record<string, unknown>) =>
    global.mockComponent('FormBuilder')(props)
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'USD'
    })
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/forms', () => ({
  setFormErrors: jest.fn(),
  FORM_COMPONENTS_TYPES: {
    INPUT_FIELD: 'INPUT_FIELD',
    SELECT: 'SELECT'
  },
  FORM_VALIDATION_TYPES: {},
  FormBuilder: jest
    .fn()
    .mockImplementation(
      ({
        children,
        components = [],
        onSubmit,
        ...props
      }: FormBuilderMockProps) => {
        const [firstControl] = components;
        const mockSubmitData = {
          selectedToken: 'test-token',
          amount: 10
        };
        if (firstControl) {
          return (
            <>
              <div data-testid={firstControl.type} {...props}>
                {children}
              </div>
              <button
                data-testid="submit-button"
                onClick={() => onSubmit?.(mockSubmitData)}
              >
                Submit
              </button>
            </>
          );
        }
        return <div {...props}>{children}</div>;
      }
    )
}));

jest.mock('@namespace/user', () => ({
  cryptoRateActions: {
    LOAD_CRYPTO_RATE: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

let mockOnAddToken: jest.Mock;
jest.mock('../../../../hooks', () => {
  mockOnAddToken = jest.fn().mockReturnValue({
    paymentToken: 'test-token'
  });

  return {
    useTokens: jest.fn().mockReturnValue({
      onAddToken: mockOnAddToken,
      isFetchingCards: false
    }),
    useInitialDepositAmount: jest.fn().mockReturnValue(100),
    useCreateMicrotransaction: jest.fn(),
    useBCManagement: jest.fn()
  };
});

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('../../../../common/PaymentFormTypeRadio', () => ({
  PaymentFormTypeRadio: ({ children, ...props }: MockComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../common/Tax', () => ({
  Tax: (props: Record<string, unknown>) => global.mockComponent('Tax')(props)
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue({
    activePaymentType: 'deposit',
    userTokens: [
      {
        name: '123456****1234',
        paymentToken: 'test-token',
        paymentTokenObject: {
          fingerprint: 'test-fingerprint',
          id: 'test-id',
          name: '123456****1234',
          srcId: 'src_testid'
        }
      }
    ],
    activeServiceId: 10120
  }),
  STORE_PROPS: {
    ACTIVE_PAYMENT_TYPE: 'ACTIVE_PAYMENT_TYPE',
    USER_TOKENS: 'USER_TOKENS',
    ACTIVE_SERVICE_ID: 'ACTIVE_SERVICE_ID'
  },
  paymentsActions: {
    SET_DEPOSIT_RESULT: jest.fn()
  },
  useGetPaymentService: jest.fn().mockReturnValue({
    preset: [10, 50, 100, 500],
    tax: {
      amount: '0%',
      type: 'Instant'
    },
    serviceId: 9014,
    limits: {
      max: 100000,
      min: 10
    },
    token: {
      required: true,
      canCreateNew: true,
      type: 'id'
    },
    hasBonus: true,
    lastDepositAmount: 30,
    currency: 'EUR'
  })
}));

jest.mock('@namespace/pankeeper');

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

const useGetPaymentServiceMock = jest.mocked(useGetPaymentService);
const useTokensMock = jest.mocked(useTokens);

describe('SafeChargeDepositForm', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };
  const onDeposit = jest.fn();

  it('should call onDeposit after click on submit button', () => {
    const { getByTestId } = render(
      <SafeChargeDepositForm {...defaultProps} onDeposit={onDeposit} />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(onDeposit).toHaveBeenCalledTimes(1);
  });

  it('should not call onAddToken if isListView is true, selectedToken is defined, and isCheckout is false', () => {
    const { getByTestId } = render(
      <SafeChargeDepositForm {...defaultProps} onDeposit={onDeposit} />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(mockOnAddToken).not.toHaveBeenCalled();
  });

  it('should not call onAddToken if isCheckout is true', () => {
    useGetPaymentServiceMock.mockReturnValueOnce({
      preset: [10, 50, 100, 500],
      tax: {
        amount: '0%',
        type: 'Instant'
      },
      serviceId: PAYMENT_SERVICE_IDS.CHECKOUT[0],
      limits: {
        max: 100000,
        min: 10
      },
      token: {
        required: true,
        canCreateNew: true,
        type: 'id'
      },
      hasBonus: true,
      lastDepositAmount: '30',
      currency: 'EUR'
    } as unknown as ReturnType<typeof useGetPaymentService>);

    const { getByTestId } = render(
      <SafeChargeDepositForm {...defaultProps} onDeposit={onDeposit} />
    );

    const submitButton = getByTestId('submit-button');
    fireEvent.click(submitButton);

    expect(mockOnAddToken).not.toHaveBeenCalled();
  });

  it('should call useTokens hook only one time', () => {
    render(<SafeChargeDepositForm {...defaultProps} onDeposit={onDeposit} />);

    expect(useTokensMock).toHaveBeenCalledTimes(1);
  });
});
