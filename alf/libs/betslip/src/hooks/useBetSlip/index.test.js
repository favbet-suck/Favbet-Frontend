import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { BET_SLIP_STATUS_MAP } from '../../constants';
import { betslipActions, useBetslipStore } from '../../store';
import useBetSlip from './index';
import betSlipMock from './mock.js';

jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useGeneralRoutes: jest.fn(() => ({ cyberSport: '/e-sport' }))
}));

jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  useLogAmplitude: jest.fn(() => jest.fn())
}));

jest.mock('../../store/actions', () => ({
  betslipActions: {
    INCREMENT_OUTCOME_CLICK_COUNTER: jest.fn(() => Promise.resolve()),
    SET_BETSLIP_STATUS: jest.fn(() => Promise.resolve()),
    ADD_TO_STORE: jest.fn(() => Promise.resolve()),
    DELETE_FROM_STORE: jest.fn(() => Promise.resolve()),
    CLEAN_STORE: jest.fn(() => Promise.resolve())
  }
}));

const wrapper = ({ children }, settings = {}) => (
  <SiteSettingsContext.Provider value={[settings]}>
    {children}
  </SiteSettingsContext.Provider>
);

describe('useBetSlip Hook', () => {
  let outcome;
  let market;

  beforeEach(() => {
    useBetslipStore.setState(betSlipMock);
    outcome = { outcomeVisible: true, outcomeId: '2316632064' };
    market = { marketSuspend: false, isProcessing: false, isDone: true };
  });

  it('should call INCREMENT_OUTCOME_CLICK_COUNTER and return function for placeBet', async () => {
    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(
      betslipActions.INCREMENT_OUTCOME_CLICK_COUNTER
    ).toHaveBeenCalledTimes(1);
    expect(typeof result.current.placeBet).toBe('function');
  });

  it('should not call any methods inside placeBet if placeBetIsActive is false', async () => {
    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) =>
        wrapper({ children }, { siteConfig: { placeBetIsActive: false } })
    });

    const placeBetResult = await act(async () => result.current.placeBet({}));
    expect(
      betslipActions.INCREMENT_OUTCOME_CLICK_COUNTER
    ).toHaveBeenCalledTimes(0);
    expect(typeof result.current.placeBet).toBe('function');
    expect(placeBetResult).toBe(false);
  });

  it('should call useBetSlip with default values', async () => {
    const { result } = renderHook(() => useBetSlip(), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(
      betslipActions.INCREMENT_OUTCOME_CLICK_COUNTER
    ).toHaveBeenCalledTimes(0);
  });

  it('should call SET_BETSLIP_STATUS and DELETE_FROM_STORE with outcomeId', async () => {
    outcome.outcomeId = 2316632064;

    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledTimes(1);
    expect(betslipActions.DELETE_FROM_STORE).toHaveBeenCalledTimes(1);
  });

  it('should handle failed DELETE_FROM_STORE', async () => {
    outcome.outcomeId = 2316632064;
    jest.spyOn(betslipActions, 'DELETE_FROM_STORE').mockRejectedValueOnce();

    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(result.current.isSelected).toBe(true);
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledTimes(1);
    expect(betslipActions.DELETE_FROM_STORE).toHaveBeenCalledTimes(1);
  });

  it('should call ADD_TO_STORE with outcomeId', async () => {
    outcome.outcomeId = '0';

    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(betslipActions.ADD_TO_STORE).toHaveBeenCalledTimes(1);
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledTimes(1);
  });

  it('should handle status and call SET_BETSLIP_STATUS', async () => {
    useBetslipStore.setState({
      status: 'status',
      bets: []
    });

    const status = { status: BET_SLIP_STATUS_MAP.ACTIVE };
    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => wrapper({ children }, {})
    });

    await act(async () => result.current.placeBet({}));
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledTimes(1);
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledWith(status);
  });

  it('should call CLEAN_STORE, addBet, and SET_BETSLIP_STATUS', async () => {
    useBetslipStore.setState({
      isProcessing: false,
      isDone: true
    });

    const { result } = renderHook(() => useBetSlip(outcome, market), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    await act(async () => result.current.placeBet({}));
    expect(betslipActions.CLEAN_STORE).toHaveBeenCalledTimes(1);
    expect(betslipActions.ADD_TO_STORE).toHaveBeenCalledTimes(1);
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledTimes(1);
    expect(betslipActions.SET_BETSLIP_STATUS).toHaveBeenCalledWith({
      status: BET_SLIP_STATUS_MAP.ACTIVE
    });
  });
});
