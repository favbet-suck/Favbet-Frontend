import { render } from '@testing-library/react';
import { CityField } from './index';

jest.mock('../../../api/getCities', () => ({
  getCities: jest.fn().mockImplementation(() => Promise.resolve([]))
}));

jest.mock('@namespace/forms', () => ({
  SelectField: (props: unknown) => global.mockComponent('SelectField')(props)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica/CityField', () => {
  const setValueMock = jest.fn();

  it('should render CityField', () => {
    const { container } = render(
      <CityField
        name=""
        walletHash=""
        cashdesk={101}
        language=""
        setValue={setValueMock}
      />
    );

    expect(container).toMatchSnapshot();
  });
});
