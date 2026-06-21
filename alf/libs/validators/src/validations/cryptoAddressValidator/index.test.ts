import { cryptoAddressAsyncValidator } from './asyncValidator';
import { currenciesByNetworkMap } from './constants';
import { cryptoAddressValidator } from './index';

jest.mock('./asyncValidator', () => ({
  cryptoAddressAsyncValidator: jest.fn()
}));

jest.mock('multicoin-address-validator', () => ({
  __esModule: true,
  default: {
    validate: jest.fn()
  }
}));

jest.mock('tonweb', () => ({
  __esModule: true,
  default: {
    utils: {
      Address: {
        isValid: jest.fn()
      }
    }
  }
}));

type TestCase = {
  network: keyof typeof currenciesByNetworkMap;
  currency: string;
  validAddress: string;
  invalidAddress: string;
  message: string;
};

describe('validators/cryptoAddressValidator', () => {
  let mockCryptoAddressAsyncValidator: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    mockCryptoAddressAsyncValidator = cryptoAddressAsyncValidator as jest.Mock;
  });

  it('should return an object with validate method', () => {
    const validator = cryptoAddressValidator(
      'BTC',
      'BITCOIN',
      'Invalid address'
    );
    expect(validator).toHaveProperty('validate');
    expect(typeof validator.validate).toBe('function');
  });

  it('should call cryptoAddressAsyncValidator with correct parameters', async () => {
    const currency = 'BTC';
    const network: keyof typeof currenciesByNetworkMap = 'BITCOIN';
    const message = 'Invalid Bitcoin address';
    const address = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';
    mockCryptoAddressAsyncValidator.mockResolvedValue(true);
    const validator = cryptoAddressValidator(currency, network, message);
    const result = await validator.validate(address);
    expect(mockCryptoAddressAsyncValidator).toHaveBeenCalledWith({
      address,
      currency,
      network,
      message
    });
    expect(result).toBe(true);
  });

  it('should handle empty address parameter', async () => {
    const currency = 'ETH';
    const network: keyof typeof currenciesByNetworkMap = 'ERC20';
    const message = 'Invalid Ethereum address';
    mockCryptoAddressAsyncValidator.mockResolvedValue(message);
    const validator = cryptoAddressValidator(currency, network, message);
    const result = await validator.validate();
    expect(mockCryptoAddressAsyncValidator).toHaveBeenCalledWith({
      address: '',
      currency,
      network,
      message
    });
    expect(result).toBe(message);
  });

  it('should handle empty string message', async () => {
    const validator = cryptoAddressValidator('BTC', 'BITCOIN', '');
    mockCryptoAddressAsyncValidator.mockResolvedValue('');
    const result = await validator.validate('test-address');
    expect(result).toBe('');
  });

  it('should create validator for each supported network', () => {
    const supportedNetworks = Object.keys(currenciesByNetworkMap) as Array<
      keyof typeof currenciesByNetworkMap
    >;
    supportedNetworks.forEach((network) => {
      const currency = currenciesByNetworkMap[network];
      const validator = cryptoAddressValidator(
        currency,
        network,
        'Invalid address'
      );
      expect(validator).toHaveProperty('validate');
      expect(typeof validator.validate).toBe('function');
    });
  });

  describe('validators/cryptoAddressValidator/currency-specific validation tests', () => {
    const testCases: TestCase[] = [
      {
        network: 'BITCOIN',
        currency: 'BTC',
        validAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        invalidAddress: 'invalid-bitcoin-address',
        message: 'Invalid Bitcoin address'
      },
      {
        network: 'ERC20',
        currency: 'ETH',
        validAddress: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
        invalidAddress: 'invalid-ethereum-address',
        message: 'Invalid Ethereum address'
      },
      {
        network: 'BEP20',
        currency: 'ETH',
        validAddress: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
        invalidAddress: 'invalid-bsc-address',
        message: 'Invalid BSC address'
      },
      {
        network: 'TRC20',
        currency: 'TRON',
        validAddress: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
        invalidAddress: 'invalid-tron-address',
        message: 'Invalid TRON address'
      },
      {
        network: 'SOLANA',
        currency: 'SOL',
        validAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
        invalidAddress: 'invalid-solana-address',
        message: 'Invalid Solana address'
      },
      {
        network: 'XRP',
        currency: 'XRP',
        validAddress: 'rHb9CJAWyB4rj91VRWn96DkukG4bwdtyTh',
        invalidAddress: 'invalid-xrp-address',
        message: 'Invalid XRP address'
      },
      {
        network: 'LITECOIN',
        currency: 'LTC',
        validAddress: 'LQnYVES5yRtBRzwd6U7uypY2Sg97c2mqrV',
        invalidAddress: 'invalid-litecoin-address',
        message: 'Invalid Litecoin address'
      },
      {
        network: 'DOGECOIN',
        currency: 'DOGE',
        validAddress: 'D8j6KExniQfzXDT3E6eyzqR1zrVq9bRq5k',
        invalidAddress: 'invalid-dogecoin-address',
        message: 'Invalid Dogecoin address'
      },
      {
        network: 'BITCOINCASH',
        currency: 'BCH',
        validAddress: 'qpm2qsznhks23z7629mms6s4cwef74vcwvy22gdx6a',
        invalidAddress: 'invalid-bitcoincash-address',
        message: 'Invalid Bitcoin Cash address'
      },
      {
        network: 'CARDANO',
        currency: 'ADA',
        validAddress:
          'addr1qxck9x9yfz6qq6k5v0j53cy5h3my4v3t3r610gnh5u9cw7z39g3gzjxngq527ekx25f4js9ycnvsq2qun4cd34m9r54s9sqyqmwm',
        invalidAddress: 'invalid-cardano-address',
        message: 'Invalid Cardano address'
      },
      {
        network: 'TON',
        currency: 'TON',
        validAddress: 'EQD4FPq-PRDieyQKkizFTRtSDyucUIqrj0v_zXJmqaDp6_0t',
        invalidAddress: 'invalid-ton-address',
        message: 'Invalid TON address'
      }
    ];

    testCases.forEach(
      ({ network, currency, validAddress, invalidAddress, message }) => {
        describe(`validators/cryptoAddressValidator/${network} (${currency})`, () => {
          it(`should validate correct ${currency} address`, async () => {
            mockCryptoAddressAsyncValidator.mockResolvedValue(true);
            const validator = cryptoAddressValidator(
              currency,
              network,
              message
            );
            const result = await validator.validate(validAddress);

            expect(mockCryptoAddressAsyncValidator).toHaveBeenCalledWith({
              address: validAddress,
              currency,
              network,
              message
            });
            expect(result).toBe(true);
          });

          it(`should reject invalid ${currency} address`, async () => {
            mockCryptoAddressAsyncValidator.mockResolvedValue(message);
            const validator = cryptoAddressValidator(
              currency,
              network,
              message
            );
            const result = await validator.validate(invalidAddress);

            expect(mockCryptoAddressAsyncValidator).toHaveBeenCalledWith({
              address: invalidAddress,
              currency,
              network,
              message
            });
            expect(result).toBe(message);
          });

          it(`should handle empty ${currency} address`, async () => {
            mockCryptoAddressAsyncValidator.mockResolvedValue(message);
            const validator = cryptoAddressValidator(
              currency,
              network,
              message
            );
            const result = await validator.validate('');

            expect(mockCryptoAddressAsyncValidator).toHaveBeenCalledWith({
              address: '',
              currency,
              network,
              message
            });
            expect(result).toBe(message);
          });
        });
      }
    );
  });
});
