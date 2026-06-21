import { ReactNode } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { DigitalMethodsForm } from './index';

type MockComponentProps = {
  children?: ReactNode;
  onSubmit?: () => void;
};

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({ replace: jest.fn() })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn()
  }),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: MockComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/forms', () => ({
  FormBuilder: ({ onSubmit, ...props }: MockComponentProps) => (
    <button data-testId="button" onClick={onSubmit} {...props} />
  ),
  FORM_COMPONENTS_TYPES: {},
  FORM_VALIDATION_TYPES: {}
}));

jest.mock('../../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('10119'),
  STORE_PROPS: {},
  paymentsActions: {
    DEPOSIT: jest.fn()
  },
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest
    .fn()
    .mockReturnValue(jest.fn(() => Promise.resolve({}))),
  LOG_ACTIONS: {}
}));

jest.mock('../../../../hooks', () => ({
  useUkrainePaymentRedirect: jest.fn().mockReturnValue(null),
  useIsCurrencyUahAndNotVipUser: jest.fn().mockReturnValue(false),
  useLastDepositAmount: jest.fn().mockReturnValue(100)
}));

jest.mock('@namespace/ab-test', () => ({
  useFETest: jest.fn().mockReturnValue('variant-b'),
  FE_TESTS_VARIANTS: {}
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

describe('payments-sw/src/components/Deposit', () => {
  const defaultProps = {
    isCreatingTransaction: false,
    shouldShowAmountCurrency: true,
    onDeposit: jest.fn()
  };

  it('should renders without props', () => {
    const { container } = render(<DigitalMethodsForm {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it('should call onDeposit callback', async () => {
    jest.useFakeTimers();
    const onDeposit = jest.fn();
    const { getByTestId } = render(
      <DigitalMethodsForm {...defaultProps} onDeposit={onDeposit} />
    );
    const targetNode = getByTestId('button');
    fireEvent.click(targetNode);
    jest.runAllTimers();

    await Promise.resolve();
    expect(onDeposit).toHaveBeenCalledTimes(1);
  });
});
