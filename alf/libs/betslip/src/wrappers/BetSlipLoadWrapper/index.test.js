import { useLoadBetSlip } from '../../hooks/useLoadBetSlip';
import { BetSlipLoadWrapper } from './index';

jest.mock('../../hooks/useLoadBetSlip', () => ({
  useLoadBetSlip: jest.fn()
}));

describe('wrappers/BetSlipLoadWrapper', () => {
  it('BetSlipLoadWrapper should call useLoadBetSlip', async () => {
    const result = BetSlipLoadWrapper();

    expect(useLoadBetSlip).toHaveBeenCalledTimes(1);
    expect(result).toEqual(null);
  });
});
