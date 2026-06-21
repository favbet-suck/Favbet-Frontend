import { render } from '@testing-library/react';
import { usePSDescriptions } from '../../../hooks/usePSDescriptions';
import { WalletColumn } from './index';

jest.mock('../../../hooks/usePSDescriptions', () => ({
  usePSDescriptions: jest.fn()
}));

describe('WalletColumn', () => {
  it('renders service name when valid serviceId is passed', () => {
    (usePSDescriptions as jest.Mock).mockReturnValue({
      '12345': { name: 'Test Service' }
    });

    const { getByText } = render(<WalletColumn serviceId="12345" />);

    expect(getByText('Test Service')).toBeInTheDocument();
  });

  it('renders not render service name when serviceId does not match any description', () => {
    (usePSDescriptions as jest.Mock).mockReturnValue({});

    const { container } = render(<WalletColumn serviceId="unknown-service" />);

    expect(container).toMatchSnapshot();
  });
});
