import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { PaymentFormModal } from './index';

jest.mock('@alf/uikit', () => ({
  AText: (props: unknown) => global.mockComponent('AText')(props),
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Overlay: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="closeIcon" />
}));

describe('payments-sw/src/common/PaymentFormModal', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render without props', () => {
    const { container } = render(<PaymentFormModal>children</PaymentFormModal>);
    expect(container).toMatchSnapshot();
  });

  it('should render component with "close" icon', () => {
    const { getByTestId } = render(
      <PaymentFormModal title="title">children</PaymentFormModal>
    );
    const result = getByTestId('closeIcon');
    expect(result).toBeInTheDocument();
  });
});
