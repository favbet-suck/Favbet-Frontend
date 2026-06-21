import { parsedWallets2, rawWallets } from '../../store/mocks';
import { configureWallets } from './index';

describe('user/src/utils/configureWallers', () => {
  it('configureWallets should filter user wallets by available payment systems', () => {
    const { wallets } = configureWallets(rawWallets);

    expect(wallets.length).toEqual(2);
  });

  it('configureWallets should work', () => {
    const { wallets } = configureWallets(rawWallets);

    expect(wallets).toEqual(parsedWallets2);
  });
});
