import { render } from '@testing-library/react';
import { MockedComponentProps } from '../../../../types/mockedComponentProps';
import { PoslovnicaDepositForm } from './index';

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: (props: MockedComponentProps) =>
    global.mockComponent('PaymentFormWrapper')(props)
}));

jest.mock('./InfoMsg', () => ({
  InfoMsg: (props: MockedComponentProps) =>
    global.mockComponent('InfoMsg')(props)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica', () => {
  it('should renders', () => {
    const { container } = render(<PoslovnicaDepositForm />);

    expect(container).toMatchSnapshot();
  });
});
