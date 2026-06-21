import { BET_MOCK } from '../../mock/bet';
import { useBetslipStore } from '../../store';
import { selectBetsChooseCount } from './index';

const createChosenBet = () => ({ ...BET_MOCK, choose: true });
const createUnchosenBet = () => ({ ...BET_MOCK, choose: false });

const useBetsChooseCount = () =>
  selectBetsChooseCount(useBetslipStore.getState());

describe('selectBetsChooseCount', () => {
  it('should return 0 when bets array is empty', () => {
    const result = useBetsChooseCount();

    expect(result).toEqual(0);
  });

  it('should return the count of chosen bets', () => {
    useBetslipStore.setState({
      bets: [createChosenBet(), createUnchosenBet()]
    });

    const result = useBetsChooseCount();

    expect(result).toEqual(1);
  });

  it('should not count unchosen bets', () => {
    useBetslipStore.setState({ bets: [createUnchosenBet()] });

    const result = useBetsChooseCount();

    expect(result).toEqual(0);
  });

  it('should count all bets when all are chosen', () => {
    useBetslipStore.setState({
      bets: [createChosenBet(), createChosenBet(), createChosenBet()]
    });

    const result = useBetsChooseCount();

    expect(result).toEqual(3);
  });

  it('should return 0 when no bets are chosen', () => {
    useBetslipStore.setState({
      bets: [createUnchosenBet(), createUnchosenBet()]
    });

    const result = useBetsChooseCount();

    expect(result).toEqual(0);
  });
});
