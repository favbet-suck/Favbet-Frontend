import { render } from '@testing-library/react';
import { PaymentIconProps } from '../../../../../../common/PaymentIcon';
import CurrencyName from './index';

jest.mock('../../../../../../common/PaymentIcon', () => ({
  PaymentIcon: (props: PaymentIconProps) => (
    <div {...props}>Mocked payment icon</div>
  )
}));

describe('CurrencyName', () => {
  it('should render correct layout', () => {
    const { container } = render(
      <CurrencyName symbol="BTC" className="test-class-name" />
    );

    expect(container).toMatchSnapshot();
  });
});
