import { BET_MOCK } from '../../mock/bet';
import { useBetslipStore } from '../../store';
import { selectBetslipSyncParams } from './index';

const selectParams = () => selectBetslipSyncParams(useBetslipStore.getState());

describe('selectBetslipSyncParams', () => {
  it('should return outcomeIds from bets', () => {
    useBetslipStore.setState({ bets: [{ ...BET_MOCK, outcome_id: 42 }] });

    expect(selectParams().outcomeIds).toEqual([42]);
  });

  it('should return empty outcomeIds when bets is empty', () => {
    useBetslipStore.setState({ bets: [] });

    expect(selectParams().outcomeIds).toEqual([]);
  });

  it('should return type from basket', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, type: 2 }
    });

    expect(selectParams().type).toEqual(2);
  });

  it('should return coef from basket', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, coef: 1.75 }
    });

    expect(selectParams().coef).toEqual(1.75);
  });

  it('should return currency from basket', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, currency: 'USD' }
    });

    expect(selectParams().currency).toEqual('USD');
  });

  it('should return typeChanges from basket type_changes', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, type_changes: 3 }
    });

    expect(selectParams().typeChanges).toEqual(3);
  });

  it('should return possibleWin from basket bet_sum_out', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, bet_sum_out: 100 }
    });

    expect(selectParams().possibleWin).toEqual(100);
  });

  it('should return bet from basket bet_sum_in', () => {
    useBetslipStore.setState({
      basket: { ...useBetslipStore.getState().basket, bet_sum_in: 50 }
    });

    expect(selectParams().bet).toEqual(50);
  });

  it('should return unvalidatedBetAmount from state', () => {
    useBetslipStore.setState({ unvalidatedBetAmount: 25 });

    expect(selectParams().unvalidatedBetAmount).toEqual(25);
  });

  it('should return null unvalidatedBetAmount by default', () => {
    useBetslipStore.setState({ unvalidatedBetAmount: null });

    expect(selectParams().unvalidatedBetAmount).toBeNull();
  });
});
