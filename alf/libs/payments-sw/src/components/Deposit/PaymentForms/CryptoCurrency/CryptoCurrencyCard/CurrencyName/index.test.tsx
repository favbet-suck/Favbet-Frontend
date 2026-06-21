import { render } from '@testing-library/react';
import { PaymentIcon } from '../../../../../../common/PaymentIcon';
import CurrencyName from './index';

jest.mock('../../../../../../common/PaymentIcon', () => ({
  PaymentIcon: jest.fn(() => <div>PaymentIcon</div>)
}));

describe('CurrencyName', () => {
  it('should render PaymentIcon and currency name correctly', () => {
    const { getByText } = render(<CurrencyName symbol="BTC" />);

    expect(PaymentIcon).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'BTC',
        alt: 'BTC'
      }),
      undefined
    );

    expect(getByText('balance.crypto.currency.name.BTC')).toBeInTheDocument();
  });

  it('should apply the custom className prop', () => {
    const { getByText } = render(
      <CurrencyName symbol="ETH" className="custom-class" />
    );

    const wrapper = getByText('balance.crypto.currency.name.ETH').parentElement;
    expect(wrapper).toHaveClass('custom-class');
  });
});
