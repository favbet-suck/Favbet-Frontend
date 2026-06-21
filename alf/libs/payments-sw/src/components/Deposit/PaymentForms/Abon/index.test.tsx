import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { AbonDepositForm } from './index';

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: jest.fn(({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

jest.mock('../../../../constants/formComponents', () => ({
  PAYMENT_SYSTEMS_COMPONENTS_MAP: {},
  PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES: {}
}));

jest.mock('../../../../hooks/useGetTaxesByCode', () => ({
  useGetTaxesByCode: jest
    .fn()
    .mockReturnValue({ isError: false, loadTaxes: jest.fn() })
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: jest
    .fn()
    .mockImplementation(
      ({
        children,
        components = [],
        onSubmit,
        ...props
      }: {
        children?: ReactNode;
        components?: Array<{ type?: string }>;
        onSubmit?: (data: { couponCode: string }) => void;
      }) => {
        const [firstControl] = components;
        const mockSubmitData = {
          couponCode: '1234789065783456'
        };
        if (firstControl) {
          return (
            <>
              <div data-testid={firstControl.type} {...props}>
                {children}
              </div>
              <button
                data-testid="btn"
                onClick={() => onSubmit?.(mockSubmitData)}
              >
                Submit
              </button>
            </>
          );
        }
        return <div {...props}>{children}</div>;
      }
    ),
  FORM_VALIDATION_TYPES: {},
  FORM_COMPONENTS_TYPES: {},
  useFormMethods: jest.fn(() => ({
    watch: jest.fn()
  }))
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    currency: 'HRK'
  })
}));

jest.mock('@namespace/common', () => ({
  Amount: ({ amount, ...props }: { amount: string }) => (
    <span {...props}>{amount}</span>
  ),
  lazyComponent: jest.fn(),
  useCurrencyConvertation: jest.fn().mockReturnValue({
    convertationEnabled: true,
    getConvertedAmount: jest.fn().mockReturnValue({
      amounts: '10',
      currency: 'HRK'
    })
  })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Abon', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('AbonForm renders', () => {
    const { container } = render(<AbonDepositForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should call onDeposit callback', () => {
    const onDepositMock = jest.fn();
    const { getByTestId } = render(
      <AbonDepositForm {...defaultProps} onDeposit={onDepositMock} />
    );
    const targetBtnNode = getByTestId('btn');
    fireEvent.click(targetBtnNode);

    expect(onDepositMock).toHaveBeenCalled();
  });
});
