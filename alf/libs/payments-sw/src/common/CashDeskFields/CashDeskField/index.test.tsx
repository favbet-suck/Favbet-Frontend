import { render } from '@testing-library/react';
import { CashDeskField } from './index';

jest.mock('../../../api/getCashdesks', () => ({
  getCashdesks: jest.fn().mockImplementation(() => Promise.resolve([]))
}));

jest.mock('@namespace/forms', () => ({
  SelectField: (props: unknown) => global.mockComponent('SelectField')(props)
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: (props: unknown) => global.mockComponent('CommonLoader')(props)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica/CashDeskField', () => {
  it('should render CashDeskField', () => {
    const CashDeskFieldProps = {
      walletHash: 'walletHash',
      amount: '100',
      language: 'ua',
      cityId: '101',
      isLoading: false,
      placeholder: 'placeholder',
      maxCashDesk: 10
    };
    const { container } = render(<CashDeskField {...CashDeskFieldProps} />);

    expect(container).toMatchSnapshot();
  });
});
