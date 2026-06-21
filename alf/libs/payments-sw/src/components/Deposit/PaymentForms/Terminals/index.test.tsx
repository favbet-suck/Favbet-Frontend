import { render } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { MockedComponentProps } from '../../../../types/mockedComponentProps';
import { TerminalsForm } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: MockedComponentProps) => (
    <div {...props}>{children}</div>
  ),
  AText: (props: MockedComponentProps) => global.mockComponent('AText')(props)
}));

jest.mock('../../../../common/PaymentFormWrapper', () => ({
  PaymentFormWrapper: ({ children, ...props }: MockedComponentProps) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('./UnverifiedUserScreen', () => ({
  UnverifiedUserScreen: () => <div />
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div />,
  Image: () => <div />
}));

jest.mock('../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Terminals', () => {
  it('TerminalsForm renders', () => {
    useUserStore.setState({ id: 100 });

    const { container } = render(
      <TerminalsForm
        isCreatingTransaction={false}
        shouldShowAmountCurrency={false}
        onDeposit={jest.fn()}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
