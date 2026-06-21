import { render } from '@testing-library/react';
import { CashDesk } from './index';

jest.mock('../CashDeskField', () => ({
  CashDeskField: (props: unknown) =>
    global.mockComponent('CashDeskField')(props)
}));

jest.mock('@namespace/forms', () => ({
  getFormError: jest.fn()
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn().mockReturnValue({
    watch: jest.fn(),
    formState: {
      errors: {}
    }
  })
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica/CashDesk', () => {
  it('should render CashDesk', () => {
    const { container } = render(
      <CashDesk
        name=""
        rules=""
        label=""
        walletHash=""
        amount=""
        placeholder=""
        isLoading={false}
        maxCashDesk={100}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
