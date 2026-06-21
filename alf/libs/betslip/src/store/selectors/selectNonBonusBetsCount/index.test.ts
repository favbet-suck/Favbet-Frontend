import { SPORT_IDS } from '@namespace/sports/src/constants';
import { BET_MOCK } from '../../mock/bet';
import { useBetslipStore } from '../../store';
import { selectNonBonusBetsCount } from './index';

const createBonusBet = () => ({ ...BET_MOCK, sport_id: SPORT_IDS.BONUS });
const createRegularBet = () => ({ ...BET_MOCK, sport_id: SPORT_IDS.SOCCER });

const selectCount = () => selectNonBonusBetsCount(useBetslipStore.getState());

describe('selectNonBonusBetsCount', () => {
  it('should return 0 when bets array is empty', () => {
    const result = selectCount();

    expect(result).toEqual(0);
  });

  it('should return the count of non-bonus bets', () => {
    useBetslipStore.setState({ bets: [createBonusBet(), createRegularBet()] });

    const result = selectCount();

    expect(result).toEqual(1);
  });

  it('should not count bonus bets', () => {
    useBetslipStore.setState({ bets: [createBonusBet()] });

    const result = selectCount();

    expect(result).toEqual(0);
  });

  it('should exclude bonus bets from the count', () => {
    useBetslipStore.setState({
      bets: [createRegularBet(), createBonusBet(), createRegularBet()]
    });

    const result = selectCount();

    expect(result).toEqual(2);
  });

  it('should return 0 when all bets are bonus bets', () => {
    useBetslipStore.setState({
      bets: [createBonusBet(), createBonusBet()]
    });

    const result = selectCount();

    expect(result).toEqual(0);
  });
});
