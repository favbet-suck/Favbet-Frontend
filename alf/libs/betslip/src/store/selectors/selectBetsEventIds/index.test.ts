import { BET_MOCK } from '../../mock/bet';
import { useBetslipStore } from '../../store';
import { selectBetsEventIds } from './index';

const createBet = (eventId: number) => ({ ...BET_MOCK, event_id: eventId });

const selectIds = () => selectBetsEventIds(useBetslipStore.getState());

describe('selectBetsEventIds', () => {
  it('should return an empty array when bets array is empty', () => {
    const result = selectIds();

    expect(result).toEqual([]);
  });

  it('should return event ids from bets', () => {
    useBetslipStore.setState({ bets: [createBet(10), createBet(20)] });

    const result = selectIds();

    expect(result).toEqual([10, 20]);
  });

  it('should return a single event id', () => {
    useBetslipStore.setState({ bets: [createBet(5)] });

    const result = selectIds();

    expect(result).toEqual([5]);
  });

  it('should preserve duplicate event ids', () => {
    useBetslipStore.setState({
      bets: [createBet(1), createBet(1), createBet(2)]
    });

    const result = selectIds();

    expect(result).toEqual([1, 1, 2]);
  });
});
