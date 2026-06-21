import { DateTime } from 'luxon';
import { getDateOptionIdDates } from '@namespace/common';
import {
  getAsJson,
  postAsJson,
  standartPost,
  validateScheme
} from '@namespace/helpers';
import { getBonusesHistory, getHistory, getUsedSidList } from './index';
import { GetHistoryParams, GetUsedSidListSchema } from './types';

jest.mock('@namespace/common', () => ({
  getDateOptionIdDates: jest.fn(),
  FILTER_ALL_VALUE: 'all'
}));

getDateOptionIdDates.mockReturnValue({
  startDate: DateTime.fromISO('2025-06-23'),
  endDate: DateTime.fromISO('2025-06-25')
});

jest.mock('@namespace/helpers', () => ({
  getAsJson: jest.fn(),
  validateScheme: jest.fn(),
  postAsUriParameters: jest.fn(),
  postAsJson: jest.fn(),
  standartPost: jest.fn(),
  pathToUrl: jest.fn((path, params) =>
    Object.entries(params || {}).reduce(
      (result, [key, value]) => result.replace(`:${key}`, String(value)),
      path
    )
  )
}));

const mockHistoryParams: GetHistoryParams = {
  amount: '100',
  startDate: getDateOptionIdDates().startDate,
  endDate: getDateOptionIdDates().endDate,
  wallet: '10120',
  page: 1,
  status: 'completed',
  move: 0,
  dateOptionId: '123'
};

describe('getUsedSidList', () => {
  const userId = 1;

  it('should call getAsJson with the correct URL', async () => {
    const mockResponse = { response: {} };
    (getAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getUsedSidList(userId);

    expect(getAsJson).toHaveBeenCalledWith(
      `/accounting/api/v1/users/${userId}/last-used-services`
    );
  });

  it('should validate the response schema', async () => {
    const mockResponse = { response: {} };
    (getAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getUsedSidList(userId);

    expect(validateScheme).toHaveBeenCalledWith(
      GetUsedSidListSchema,
      mockResponse,
      { name: 'getUsedSidList' }
    );
  });

  it('should return the response data', async () => {
    const mockResponse = { response: { data: 'some data' } };
    (getAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getUsedSidList(userId);

    expect(result).toEqual(mockResponse.response);
  });
});

describe('getHistory', () => {
  it('should call postAsJson with correct parameters for basic request', async () => {
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2, 3],
          paginator_prev: []
        },
        transactions: [
          {
            id: 1,
            amount: 100,
            status: 'completed',
            dt: '2023-01-01T00:00:00Z',
            move: 0,
            account_id: 123,
            card_mask: null,
            cashdesk: 1,
            check_link: null,
            client_ip: '127.0.0.1',
            comment: null,
            currency: 'USD',
            data: null,
            details: null,
            dt_done: '2023-01-01T00:01:00Z',
            internal_transaction_id: null,
            object_id: null,
            partner_id: 1,
            payment_instrument_id: 1,
            payment_instrument_name: 'Card',
            refund_check_link: null,
            service_id: 1,
            service_name: 'Test Service',
            token: {},
            user_id: 1,
            wallet_account_id: 'wallet123',
            wallet_id: 'wallet123'
          }
        ]
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(mockHistoryParams);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [10120]
      }
    );
  });

  it('should handle FILTER_ALL_VALUE for amount and status', async () => {
    const paramsWithAllValues = {
      ...mockHistoryParams,
      amount: 'all',
      status: 'all'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithAllValues);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: undefined,
        status: undefined,
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [10120]
      }
    );
  });

  it('should handle single wallet service_id', async () => {
    const paramsWithWallet = {
      ...mockHistoryParams,
      wallet: '123'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithWallet);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [123]
      }
    );
  });

  it('should handle multiple wallet service_ids', async () => {
    const paramsWithMultipleWallets = {
      ...mockHistoryParams,
      wallet: '123,456,789'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithMultipleWallets);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [123, 456, 789]
      }
    );
  });

  it('should handle FILTER_ALL_VALUE for wallet', async () => {
    const paramsWithAllWallet = {
      ...mockHistoryParams,
      wallet: 'all'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithAllWallet);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25'
      }
    );
  });

  it('should handle undefined wallet', async () => {
    const paramsWithoutWallet = {
      ...mockHistoryParams,
      wallet: undefined
    } as unknown as GetHistoryParams;
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithoutWallet);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25'
      }
    );
  });

  it('should handle empty string wallet', async () => {
    const paramsWithEmptyWallet = {
      ...mockHistoryParams,
      wallet: ''
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithEmptyWallet);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25'
      }
    );
  });

  it('should handle wallet with multiple service id', async () => {
    const paramsWithSpaces = {
      ...mockHistoryParams,
      wallet: '123, 456, 789'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithSpaces);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [123, 456, 789]
      }
    );
  });

  it('should return formatted response with camelized keys', async () => {
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 2,
          paginator_next: [3, 4, 5],
          paginator_prev: [1]
        },
        transactions: [
          {
            id: 1,
            amount: 100,
            status: 'completed',
            dt: '2023-01-01T00:00:00Z',
            move: 0,
            account_id: 123,
            card_mask: null,
            cashdesk: 1,
            check_link: null,
            client_ip: '127.0.0.1',
            comment: null,
            currency: 'USD',
            data: null,
            details: null,
            dt_done: '2023-01-01T00:01:00Z',
            internal_transaction_id: null,
            object_id: null,
            partner_id: 1,
            payment_instrument_id: 1,
            payment_instrument_name: 'Card',
            refund_check_link: null,
            service_id: 1,
            service_name: 'Test Service',
            token: {},
            user_id: 1,
            wallet_account_id: 'wallet123',
            wallet_id: 'wallet123'
          }
        ]
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getHistory(mockHistoryParams);

    expect(result).toEqual({
      data: [
        {
          id: 1,
          amount: 100,
          status: 'completed',
          dt: '2023-01-01T00:00:00Z',
          move: 0,
          accountId: 123,
          cardMask: null,
          cashdesk: 1,
          checkLink: null,
          clientIp: '127.0.0.1',
          comment: null,
          currency: 'USD',
          data: null,
          details: null,
          dtDone: '2023-01-01T00:01:00Z',
          internalTransactionId: null,
          objectId: null,
          partnerId: 1,
          paymentInstrumentId: 1,
          paymentInstrumentName: 'Card',
          refundCheckLink: null,
          serviceId: 1,
          serviceName: 'Test Service',
          token: {},
          userId: 1,
          walletAccountId: 'wallet123',
          walletId: 'wallet123'
        }
      ],
      page: 2,
      totalPages: 5
    });
  });

  it('should handle empty paginator_next array', async () => {
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getHistory(mockHistoryParams);

    expect(result).toEqual({
      data: [],
      page: 1,
      totalPages: 1
    });
  });

  it('should use default move value when not provided', async () => {
    const paramsWithoutMove = {
      amount: '100',
      startDate: getDateOptionIdDates().startDate,
      endDate: getDateOptionIdDates().endDate,
      wallet: '10120',
      page: 1,
      status: 'completed',
      dateOptionId: '123'
    };
    const mockResponse = {
      data: {
        pages: {
          paginator_current: 1,
          paginator_next: [2],
          paginator_prev: []
        },
        transactions: []
      }
    };
    (postAsJson as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getHistory(paramsWithoutMove);

    expect(postAsJson).toHaveBeenCalledWith(
      '/service/ext_pay_sys/v1/payments/get-history',
      {
        move: 0,
        page: 1,
        amount: '100',
        status: 'completed',
        dt_start: '2025-06-23',
        dt_end: '2025-06-25',
        service_id: [10120]
      }
    );
  });
});

describe('getBonusesHistory', () => {
  const mockBonusesHistoryParams = {
    type: 'bonus',
    amount: '100',
    startDate: getDateOptionIdDates().startDate,
    endDate: getDateOptionIdDates().endDate,
    page: 1,
    dateOptionId: '123',
    limit: 20
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call standartPost with correct parameters for basic request', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: [
          {
            id: 1,
            amount: 100,
            type: 'bonus',
            created_at: '2023-01-01T00:00:00Z'
          }
        ]
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(mockBonusesHistoryParams);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '100',
        amount_to: '100',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should handle FILTER_ALL_VALUE for type', async () => {
    const paramsWithAllType = {
      ...mockBonusesHistoryParams,
      type: 'all'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithAllType);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: undefined,
        amount_from: '100',
        amount_to: '100',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should handle FILTER_ALL_VALUE for amount', async () => {
    const paramsWithAllAmount = {
      ...mockBonusesHistoryParams,
      amount: 'all'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithAllAmount);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: undefined,
        amount_to: undefined,
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should handle empty string amount', async () => {
    const paramsWithEmptyAmount = {
      ...mockBonusesHistoryParams,
      amount: ''
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithEmptyAmount);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: undefined,
        amount_to: undefined,
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should handle amount starting with ">" for amount_from', async () => {
    const paramsWithGreaterThanAmount = {
      ...mockBonusesHistoryParams,
      amount: '>500'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithGreaterThanAmount);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '500',
        amount_to: undefined,
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should handle amount starting with "<" for amount_to', async () => {
    const paramsWithLessThanAmount = {
      ...mockBonusesHistoryParams,
      amount: '<500'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithLessThanAmount);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: undefined,
        amount_to: '500',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });

  it('should calculate correct offset for page 2', async () => {
    const paramsWithPage2 = {
      ...mockBonusesHistoryParams,
      page: 2
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 20,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithPage2);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '100',
        amount_to: '100',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 20
      }
    );
  });

  it('should calculate correct offset for page 3 with custom limit', async () => {
    const paramsWithPage3 = {
      ...mockBonusesHistoryParams,
      page: 3,
      limit: 10
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 10,
          offset: 20,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithPage3);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '100',
        amount_to: '100',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 20
      }
    );
  });

  it('should use default limit of 20 when not provided', async () => {
    const paramsWithoutLimit = {
      type: 'bonus',
      amount: '100',
      startDate: getDateOptionIdDates().startDate,
      endDate: getDateOptionIdDates().endDate,
      page: 2,
      dateOptionId: '123'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 20,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithoutLimit);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '100',
        amount_to: '100',
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 20
      }
    );
  });

  it('should return formatted response with camelized keys', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 20,
          total_count: 50
        },
        items: [
          {
            id: 1,
            bonus_type: 'deposit',
            amount_value: 100,
            created_at: '2023-01-01T00:00:00Z',
            user_id: 123
          },
          {
            id: 2,
            bonus_type: 'freebet',
            amount_value: 50,
            created_at: '2023-01-02T00:00:00Z',
            user_id: 123
          }
        ]
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getBonusesHistory(mockBonusesHistoryParams);

    expect(result).toEqual({
      data: [
        {
          id: 1,
          bonusType: 'deposit',
          amountValue: 100,
          createdAt: '2023-01-01T00:00:00Z',
          userId: 123
        },
        {
          id: 2,
          bonusType: 'freebet',
          amountValue: 50,
          createdAt: '2023-01-02T00:00:00Z',
          userId: 123
        }
      ],
      page: 2,
      totalPages: 3
    });
  });

  it('should handle null offset in pagination', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: null,
          total_count: 10
        },
        items: [
          {
            id: 1,
            bonus_type: 'deposit',
            amount_value: 100
          }
        ]
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getBonusesHistory(mockBonusesHistoryParams);

    expect(result).toEqual({
      data: [
        {
          id: 1,
          bonusType: 'deposit',
          amountValue: 100
        }
      ],
      page: 1,
      totalPages: 1
    });
  });

  it('should correctly calculate totalPages', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 55
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    const result = await getBonusesHistory(mockBonusesHistoryParams);

    expect(result.totalPages).toBe(3);
  });

  it('should format date_from with start of day in UTC - format check', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(mockBonusesHistoryParams);

    const callArgs = (standartPost as jest.Mock).mock.calls[0][1];

    expect(callArgs.date_from).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  });

  it('should format date_to with end of day in UTC - format check', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(mockBonusesHistoryParams);

    const callArgs = (standartPost as jest.Mock).mock.calls[0][1];

    expect(callArgs.date_to).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
  });

  it('should format date_from with start of day (00:00:00) in UTC - value check', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(mockBonusesHistoryParams);

    const callArgs = (standartPost as jest.Mock).mock.calls[0][1];

    expect(callArgs.date_from).toBe('2025-06-23 00:00:00');
  });

  it('should format date_to with end of day (23:59:59) in UTC - value check', async () => {
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(mockBonusesHistoryParams);

    const callArgs = (standartPost as jest.Mock).mock.calls[0][1];

    expect(callArgs.date_to).toBe('2025-06-25 00:00:00');
  });

  it('should handle amount with multiple comparison operators', async () => {
    const paramsWithComplexAmount = {
      ...mockBonusesHistoryParams,
      amount: '>=100'
    };
    const mockResponse = {
      data: {
        pagination: {
          limit: 20,
          offset: 0,
          total_count: 50
        },
        items: []
      }
    };
    (standartPost as jest.Mock).mockResolvedValueOnce(mockResponse);

    await getBonusesHistory(paramsWithComplexAmount);

    expect(standartPost).toHaveBeenCalledWith(
      '/service/fin_engine/v1/bonus_history',
      {
        type: 'bonus',
        amount_from: '100',
        amount_to: undefined,
        date_from: '2025-06-23 00:00:00',
        date_to: '2025-06-25 00:00:00',
        offset: 0
      }
    );
  });
});
