import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { InfoMsg } from './index';

jest.mock('../../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    options: {
      cashdesk_overview_url: 'cashdesk_overview_url'
    }
  })
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('@payments-sw/src/components/InfoMsg', () => {
  beforeEach(() => {
    useUserStore.setState({ login: 'test@test.com' });
  });

  it('should renders', () => {
    const { getByText, container } = render(<InfoMsg />);
    const firstMessageNode = getByText(
      'personalOffice.balance.sw.deposit.poslovnica.forms.infoMessage1'
    );

    expect(firstMessageNode).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
