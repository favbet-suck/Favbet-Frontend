import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { InfoMsg } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  InfoMessage: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    options: {
      deposit_info: 'deposit_info'
    }
  })
}));

describe('@payments-sw/src/components/InfoMsg', () => {
  it('should renders InfoMsg', () => {
    const { container } = render(<InfoMsg />);
    expect(container).toMatchSnapshot();
  });
});
