import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { PaymentIcon } from './index';

jest.mock('@namespace/icons2', () => ({
  Image: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="image" {...props}>
      {children}
    </div>
  )
}));

describe('PaymentIcon', () => {
  it('if icon id is not valid, should not render Image component', () => {
    const { queryByTestId } = render(<PaymentIcon id="invalid-id" />);

    const image = queryByTestId('image');

    expect(image).not.toBeInTheDocument();
  });

  it('if icon id is valid, should render Image component with correct props ', () => {
    const id = 'BTC'; // Bitcoin icon

    const { container } = render(
      <PaymentIcon id={id} className="test-className" alt="icon description" />
    );

    expect(container).toMatchSnapshot();
  });
});
