import { BET_MOCK } from '../../mock/bet';
import { useBetslipStore } from '../../store';
import { selectBetsOutcomeIds } from './index';

const selectIds = () => selectBetsOutcomeIds(useBetslipStore.getState());

describe('selectBetsOutcomeIds', () => {
  it('should return empty array when bets is empty', () => {
    useBetslipStore.setState({ bets: [] });

    expect(selectIds()).toEqual([]);
  });

  it('should return outcome_id from a single bet', () => {
    useBetslipStore.setState({ bets: [{ ...BET_MOCK, outcome_id: 42 }] });

    expect(selectIds()).toEqual([42]);
  });

  it('should return outcome_ids from multiple bets', () => {
    useBetslipStore.setState({
      bets: [
        { ...BET_MOCK, outcome_id: 1 },
        { ...BET_MOCK, outcome_id: 2 },
        { ...BET_MOCK, outcome_id: 3 }
      ]
    });

    expect(selectIds()).toEqual([1, 2, 3]);
  });
});
