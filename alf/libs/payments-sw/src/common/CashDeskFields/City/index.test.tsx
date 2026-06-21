import { render } from '@testing-library/react';
import { City } from './index';

jest.mock('../CityField', () => ({
  CityField: (props: unknown) => global.mockComponent('CityField')(props)
}));

jest.mock('@namespace/forms', () => ({
  getFormError: jest.fn()
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn().mockReturnValue({
    setValue: jest.fn(),
    formState: {
      errors: {}
    }
  })
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica/City', () => {
  it('should render City', () => {
    const { container } = render(<City name="" walletHash="" cashdesk={1} />);

    expect(container).toMatchSnapshot();
  });
});
