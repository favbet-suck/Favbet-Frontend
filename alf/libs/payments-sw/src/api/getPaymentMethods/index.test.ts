import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson, validateScheme } from '@namespace/helpers';
import { getPaymentMethods } from './index';
import { getPaymentMethodsSchema } from './schemas';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  postAsJson: jest.fn(),
  validateScheme: jest.fn()
}));

jest.mock('humps', () => ({
  camelizeKeys: jest.fn()
}));

describe('payments-sw/api/getPaymentMethods', () => {
  it('should call postAsJson with correct URL', async () => {
    const mockResponse = {
      data: {
        deposit: [],
        withdrawal: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue({
      deposit: [],
      withdrawal: []
    });

    await getPaymentMethods();

    expect(postAsJson).toHaveBeenCalledWith(
      ENDPOINTS.PAYMENTS.GET_PAYMENT_METHODS
    );
  });

  it('should validate the response schema', async () => {
    const mockResponse = {
      data: {
        deposit: [],
        withdrawal: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue({
      deposit: [],
      withdrawal: []
    });

    await getPaymentMethods();

    expect(validateScheme).toHaveBeenCalledWith(
      getPaymentMethodsSchema,
      mockResponse,
      { name: 'getPaymentMethods' }
    );
  });

  it('should call camelizeKeys with response data', async () => {
    const mockResponse = {
      data: {
        deposit: [
          {
            payment_method_id: 'deposit-visa-master',
            min: 10,
            max: 1000,
            has_bonus: true,
            last_deposit_amount: 100,
            token_service_id: 1
          }
        ],
        withdrawal: [
          {
            payment_method_id: 'withdrawal-visa-master',
            min: 20,
            max: 2000,
            has_bonus: false,
            last_deposit_amount: null,
            token_service_id: 2
          }
        ]
      }
    };
    const camelizedData = {
      deposit: [
        {
          paymentMethodId: 'deposit-visa-master',
          min: 10,
          max: 1000,
          hasBonus: true,
          lastDepositAmount: 100,
          tokenServiceId: 1
        }
      ],
      withdrawal: [
        {
          paymentMethodId: 'withdrawal-visa-master',
          min: 20,
          max: 2000,
          hasBonus: false,
          lastDepositAmount: null,
          tokenServiceId: 2
        }
      ]
    };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedData);

    await getPaymentMethods();

    expect(camelizeKeys).toHaveBeenCalledWith(mockResponse.data);
  });

  it('should return camelized response data', async () => {
    const mockResponse = {
      data: {
        deposit: [
          {
            payment_method_id: 'deposit-visa-master',
            min: 10,
            max: 1000,
            has_bonus: true,
            last_deposit_amount: 100,
            token_service_id: 1
          }
        ],
        withdrawal: [
          {
            payment_method_id: 'withdrawal-visa-master',
            min: 20,
            max: 2000,
            has_bonus: false,
            last_deposit_amount: null,
            token_service_id: 2
          }
        ]
      }
    };
    const camelizedData = {
      deposit: [
        {
          paymentMethodId: 'deposit-visa-master',
          min: 10,
          max: 1000,
          hasBonus: true,
          lastDepositAmount: 100,
          tokenServiceId: 1
        }
      ],
      withdrawal: [
        {
          paymentMethodId: 'withdrawal-visa-master',
          min: 20,
          max: 2000,
          hasBonus: false,
          lastDepositAmount: null,
          tokenServiceId: 2
        }
      ]
    };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedData);

    const result = await getPaymentMethods();

    expect(result).toEqual(camelizedData);
  });

  it('should handle response with crypto currencies', async () => {
    const mockResponse = {
      data: {
        deposit: [
          {
            payment_method_id: 'deposit-crypto',
            min: 5,
            max: 5000,
            has_bonus: false,
            last_deposit_amount: null,
            crypto_currencies: [
              {
                max: 1000,
                min: 10,
                minAmount: 10,
                name: 'BTC',
                tagRequired: false
              }
            ],
            token_service_id: 3
          }
        ],
        withdrawal: []
      }
    };
    const camelizedData = {
      deposit: [
        {
          paymentMethodId: 'deposit-crypto',
          min: 5,
          max: 5000,
          hasBonus: false,
          lastDepositAmount: null,
          cryptoCurrencies: [
            {
              max: 1000,
              min: 10,
              minAmount: 10,
              name: 'BTC',
              tagRequired: false
            }
          ],
          tokenServiceId: 3
        }
      ],
      withdrawal: []
    };
    (postAsJson as jest.Mock).mockResolvedValue(mockResponse);
    (camelizeKeys as jest.Mock).mockReturnValue(camelizedData);

    const result = await getPaymentMethods();

    expect(result).toEqual(camelizedData);
  });
});
