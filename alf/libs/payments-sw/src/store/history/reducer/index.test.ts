import {
  ADD_HISTORY,
  DATA_FETCHING,
  RESET_HISTORY,
  SET_DATA_TYPE,
  SET_FETCHING_ERROR,
  UPDATE_HISTORY
} from '../constants';
import { Action, HistoryDataPayload } from '../types';
import { historyReducer, initialHistoryData } from './index';

describe('historyReducer', () => {
  it('should return the initial state when action type is not recognized', () => {
    const action = { type: 'UNKNOWN_ACTION', payload: {} };

    // @ts-expect-error testing invalid action type
    expect(historyReducer(initialHistoryData, action)).toEqual(
      initialHistoryData
    );
  });

  it('should handle DATA_FETCHING action', () => {
    const action: Action = {
      type: DATA_FETCHING,
      payload: { isFetching: true }
    };

    const result = historyReducer(initialHistoryData, action);

    expect(result.isFetching).toEqual(true);
  });

  it('should handle SET_FETCHING_ERROR action', () => {
    const action: Action = {
      type: SET_FETCHING_ERROR,
      payload: { isFetchingError: true }
    };

    const result = historyReducer(initialHistoryData, action);

    expect(result.isFetchingError).toEqual(true);
  });

  it('should handle SET_DATA_TYPE action', () => {
    const action: Action = {
      type: SET_DATA_TYPE,
      payload: {
        dataType: null
      }
    };
    const result = historyReducer(initialHistoryData, action);
    expect(result.dataType).toEqual(null);
  });

  it('should handle ADD_HISTORY action', () => {
    const payload: HistoryDataPayload = {
      data: [
        {
          id: 1,
          paymentInstrumentId: 123,
          paymentInstrumentName: 'PaytechJS H2H',
          amount: '101',
          userId: 12345,
          walletId: 'Bank Card',
          walletAccountId: '12345',
          dt: '2025-02-05 14:28:55',
          move: 0,
          dtDone: '2025-02-05 14:32:18',
          cashdesk: -177,
          comment: '',
          status: 'completed',
          objectId: 688344868,
          serviceId: 10122,
          seviceName: 'Paytech_NodeJS_GooglePay_UAH',
          currency: 'UAH',
          data: 'null',
          partnerId: 69,
          clientIp: '"',
          cardMask: 'Bank Card',
          reason: '',
          isSplittedChild: null,
          details: '-',
          cancelReason: null,
          refundCheckLink: null,
          checkLink: 'https://test.com'
        }
      ],
      page: 1,
      totalPages: 3,
      isFetching: false
    };

    const action: Action<HistoryDataPayload> = { type: ADD_HISTORY, payload };
    const result = historyReducer(initialHistoryData, action);

    expect(result).toEqual({ ...initialHistoryData, ...payload });
  });

  it('should handle RESET_HISTORY action', () => {
    const modifiedState = { ...initialHistoryData, data: [{ id: 2 }], page: 3 };
    const action: Action = { type: RESET_HISTORY, payload: {} };
    const result = historyReducer(modifiedState, action);

    expect(result).toEqual(initialHistoryData);
  });

  it('should handle UPDATE_HISTORY action by appending new data', () => {
    const currentState = { ...initialHistoryData, data: [{ id: 1 }] };
    const newPayload = { data: [{ id: 2 }] };
    const action: Action = { type: UPDATE_HISTORY, payload: newPayload };

    const result = historyReducer(currentState, action);

    expect(result.data).toEqual([{ id: 1 }, { id: 2 }]);
  });
});
