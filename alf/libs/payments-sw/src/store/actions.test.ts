import type { BaseStore } from '@namespace/helpers-store';
import { getTokens } from '../api/tokens';
import { actionsCreator } from './actions';
import { STORE_PROPS } from './constants';
import { PaymentsState } from './store';

jest.mock('../api/tokens', () => ({
  getTokens: jest.fn()
}));

describe('actionsCreator', () => {
  it('GET_USER_TOKENS fetches user tokens', async () => {
    const setState = jest.fn();
    const getState = jest.fn(
      () => ({ activePaymentType: 'deposit' }) as PaymentsState
    );

    (getTokens as jest.Mock).mockResolvedValue({
      data: [{ id: 1, statuses: { docRequested: false } }]
    });

    const { GET_USER_TOKENS } = actionsCreator({
      setState,
      getState
    } as unknown as BaseStore<PaymentsState>);

    await GET_USER_TOKENS(1, 'deposit');

    expect(setState).toHaveBeenCalledWith({
      [STORE_PROPS.USER_TOKENS]: [{ hasNtf: false, id: 1 }]
    });
  });

  it('GET_USER_TOKENS does not update state if payment type has changed', async () => {
    const setState = jest.fn();
    const getState = jest.fn(
      () => ({ activePaymentType: 'deposit' }) as PaymentsState
    );

    const { GET_USER_TOKENS } = actionsCreator({
      setState,
      getState
    } as unknown as BaseStore<PaymentsState>);
    await GET_USER_TOKENS(1, 'withdraw');

    expect(setState).not.toHaveBeenCalled();
  });

  it('GET_USER_TOKENS handles empty token response', async () => {
    const setState = jest.fn();
    const getState = jest.fn(
      () => ({ activePaymentType: 'deposit' }) as PaymentsState
    );

    (getTokens as jest.Mock).mockResolvedValue({ data: [] });

    const { GET_USER_TOKENS } = actionsCreator({
      setState,
      getState
    } as unknown as BaseStore<PaymentsState>);
    await GET_USER_TOKENS(1, 'deposit');

    expect(setState).toHaveBeenCalledWith({
      [STORE_PROPS.USER_TOKENS]: []
    });
  });

  it('CLEAR_USER_TOKENS clears user tokens', () => {
    const setState = jest.fn();
    const getState = jest.fn();

    const { CLEAR_USER_TOKENS } = actionsCreator({
      setState,
      getState
    } as unknown as BaseStore<PaymentsState>);
    CLEAR_USER_TOKENS();

    expect(setState).toHaveBeenCalledWith({
      [STORE_PROPS.USER_TOKENS]: []
    });
  });
});
