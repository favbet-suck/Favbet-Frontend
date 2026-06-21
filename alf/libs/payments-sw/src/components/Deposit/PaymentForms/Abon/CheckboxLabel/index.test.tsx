import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useGetPaymentService } from '../../../../../store';
import { CheckboxLabel } from './index';

jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    options: {
      accept_info: 'accept_info',
      affLinkList: []
    }
  })
}));

const useGetPaymentServiceMock = jest.mocked(useGetPaymentService);

describe('@payments-sw/src/components/CheckboxLabel', () => {
  it('should renders CheckboxLabel', () => {
    const expectedText = 'balance.deposit.form.abon.terms';
    const { container, getByText } = render(<CheckboxLabel />);
    const link = container.querySelector('a');
    const textNode = getByText(expectedText);
    expect(link?.href).toMatch(/accept_info/i);
    expect(textNode).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('should render correct layout when withoutToken is true', () => {
    useGetPaymentServiceMock.mockReturnValue({
      withoutToken: true,
      options: {
        accept_info: 'accept_info',
        affLinkList: []
      }
    } as unknown as ReturnType<typeof useGetPaymentService>);
    const { container } = render(<CheckboxLabel />);

    expect(container).toMatchSnapshot();
  });
});
