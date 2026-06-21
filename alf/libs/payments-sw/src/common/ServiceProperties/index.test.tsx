import { render } from '@testing-library/react';
import { useGetServiceProperties } from '../../hooks';
import { ServiceProperties } from './index';

jest.mock('@alf/uikit', () => ({
  AText: (props: unknown) => global.mockComponent('AText')(props),
  Box: (props: unknown) => global.mockComponent('Box')(props)
}));

jest.mock('../../hooks', () => ({
  useGetServiceProperties: jest
    .fn()
    .mockReturnValue({ amount: 10, type: 'instant', limits: {} })
}));

describe('payments-sw/src/common/ServiceProperties', () => {
  it('should render without props', () => {
    const { container } = render(<ServiceProperties />);

    expect(container).toMatchSnapshot();
  });

  it('should not render any layout if all ServiceProperties do not exis', () => {
    (useGetServiceProperties as jest.Mock).mockReturnValue({
      amount: null,
      type: null,
      limits: {}
    });

    const { container } = render(<ServiceProperties />);

    expect(container).toMatchSnapshot();
  });

  it('should render correct depositSpeedLabel if isCrypto === fasle', () => {
    (useGetServiceProperties as jest.Mock).mockReturnValue({
      amount: 10,
      type: 'test-type',
      limits: {}
    });

    const { getByText } = render(<ServiceProperties isCrypto={false} />);

    const nonCryptoDepositSpeedLabel = getByText(
      'personalOffice.balance.sw.forms.makeDeposit.instant'
    );

    expect(nonCryptoDepositSpeedLabel).toBeInTheDocument();
  });

  it('should render correct depositSpeedLabel if isCrypto === TRUE', () => {
    (useGetServiceProperties as jest.Mock).mockReturnValue({
      amount: 10,
      type: 'test-type',
      limits: {}
    });

    const { getByText } = render(<ServiceProperties isCrypto={true} />);

    const cryptoDepositSpeedLabel = getByText(
      'web.balance.deposit.makedeposit.blockchain'
    );

    expect(cryptoDepositSpeedLabel).toBeInTheDocument();
  });
});
