import { ReactNode } from 'react';
import { render, waitFor } from '@testing-library/react';
import { SingleTokenForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: (data: Record<string, unknown>, options?: unknown) => void;
};

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {}
  })
}));

jest.mock('../../constants', () => ({
  PAYMENT_SYSTEMS_COMPONENTS_MAP: {},
  paymentSystemsComponentsMap: {}
}));

jest.mock('../../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/common', () => ({
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'HRK'
    })
  })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(({ onSubmit }: MockComponentProps) => {
      const mockSubmitData = {
        token: 'firstIban',
        amount: '100',
        password: 'test-password'
      };
      return (
        <button
          data-testid="btn"
          onClick={() => onSubmit?.(mockSubmitData, { methods: {} })}
        >
          Submit
        </button>
      );
    }),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

const mockOnAddToken = jest.fn().mockReturnValue({});
const mockUseTokens = jest.fn().mockReturnValue({
  onAddToken: mockOnAddToken,
  isFetchingCards: false,
  getTokens: jest.fn()
});

jest.mock('../../../../../hooks', () => ({
  useTokens: (...args: unknown[]) => mockUseTokens(...args),
  useEditIban: jest.fn().mockReturnValue({
    updateIban: jest.fn().mockResolvedValue(undefined),
    isFetching: false
  }),
  usePaymentFormModal: jest.fn().mockReturnValue({
    showModal: jest.fn(),
    hideModal: jest.fn(),
    isOpenModal: false
  })
}));

const mockUseGetPaymentService = jest.fn().mockReturnValue({});

jest.mock('../../../../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue([{ name: 'firstIban', paymentToken: 'token' }]),
  STORE_PROPS: {},
  useGetPaymentService: (...args: unknown[]) =>
    mockUseGetPaymentService(...args)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/CorvusPay', () => {
  it('should render form', () => {
    const { container } = render(
      <SingleTokenForm
        onWithdraw={jest.fn()}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        resultData={null}
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('should call onWithdraw with version "v2" when isNodePayments is true', async () => {
    const mockOnWithdraw = jest.fn();
    mockUseGetPaymentService.mockReturnValue({
      default: '100',
      currency: 'HRK',
      token: { type: 'IBAN' },
      limits: { min: 10, max: 1000 },
      serviceId: 'test-service',
      isNodePayments: true
    });

    const { getByTestId } = render(
      <SingleTokenForm
        onWithdraw={mockOnWithdraw}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
        resultData={null}
      />
    );

    const submitButton = getByTestId('btn');
    submitButton.click();

    await waitFor(() => {
      expect(mockOnWithdraw).toHaveBeenCalledWith(
        expect.objectContaining({
          paymentToken: 'token',
          isNodePayments: true,
          version: 'v2'
        }),
        expect.any(Object)
      );
    });
  });

  it('should call onWithdraw with version undefined when isNodePayments is false', async () => {
    const mockOnWithdraw = jest.fn();
    mockUseGetPaymentService.mockReturnValue({
      default: '100',
      currency: 'HRK',
      token: { type: 'IBAN' },
      limits: { min: 10, max: 1000 },
      serviceId: 'test-service',
      isNodePayments: false
    });

    const { getByTestId } = render(
      <SingleTokenForm
        onWithdraw={mockOnWithdraw}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
        resultData={null}
      />
    );

    const submitButton = getByTestId('btn');
    submitButton.click();

    await waitFor(() => {
      expect(mockOnWithdraw).toHaveBeenCalledWith(
        expect.objectContaining({
          paymentToken: 'token',
          isNodePayments: false,
          version: undefined
        }),
        expect.any(Object)
      );
    });
  });

  it('should call onWithdraw with version undefined when isNodePayments is not defined', async () => {
    const mockOnWithdraw = jest.fn();
    mockUseGetPaymentService.mockReturnValue({
      default: '100',
      currency: 'HRK',
      token: { type: 'IBAN' },
      limits: { min: 10, max: 1000 },
      serviceId: 'test-service',
      isNodePayments: undefined
    });

    const { getByTestId } = render(
      <SingleTokenForm
        onWithdraw={mockOnWithdraw}
        isCreatingTransaction={false}
        shouldShowAmountCurrency={true}
        resultData={null}
      />
    );

    const submitButton = getByTestId('btn');
    submitButton.click();

    await waitFor(() => {
      expect(mockOnWithdraw).toHaveBeenCalledWith(
        expect.objectContaining({
          paymentToken: 'token',
          isNodePayments: undefined,
          version: undefined
        }),
        expect.any(Object)
      );
    });
  });
});
