import { act } from '@testing-library/react';
import { getJackpotWins } from '@namespace/games/src/hooks/api/getJackpotWins';
import {
  getBffBonuses,
  getBffBonusesHistory,
  getBonusTmplCms,
  getBsActiveBonus,
  getBsActiveDepositBonuses,
  getBsActiveWithdrawBonuses,
  getBsBonusDetails,
  getBsBonusesHistoryList,
  getBsBonusesList,
  getCrmBonusDetails,
  getCrmWagerBonuses,
  getFreeSpinBonusesCount,
  getFreeSpinBonusesList,
  getFundsBonusesList,
  getFundsCrmBonusesCount,
  getRiskFreeBonusesCount,
  getRiskFreeBonusesList
} from '../api';
import {
  BFF_BONUS_SECTIONS,
  BONUSES_COUNT_TO_LOAD,
  bonusTab
} from '../constants';
import {
  bsActiveBonus,
  bsActiveDepositBonus,
  bsActiveWithdrawBonus,
  bsFundsBonus,
  bsFundsBonusDetails,
  cmsBonusTemplate,
  crmBonusDetailsRequestParams,
  crmFundsBonus,
  crmFundsBonusDetails,
  crmFundsBonusWithChangedId,
  crmWagerBonus1,
  crmWagerBonus2,
  currency,
  fetchAllTypesBonusesHistoryResponse,
  fetchAllTypesBonusesResponse,
  fetchBsActiveBonusResponse,
  fetchBsActiveDepositBonusesResponse,
  fetchBsActiveWithdrawBonusesResponse,
  fetchBsBonusesHistoryListResponse,
  fetchBsBonusesListResponse,
  fetchCmsBonusTemplatesResponse,
  fetchCrmFundsBonusesListResponse,
  fetchCrmWagerBonusesResponse,
  fetchFreeSpinBonusesCountResponse,
  fetchFreeSpinBonusesListResponse,
  fetchFundsCrmBonusesCountResponse,
  fetchJackpotWinsResponse,
  fetchRiskFreeBonusesCountResponse,
  fetchRiskFreeBonusesListResponse,
  formattedCurrency,
  freeSpinBonus,
  freeSpinBonusesFilterParams,
  freeSpinBonusesHistoryFilterParams,
  freeSpinBonusWithChangedId,
  fundsBonusesFilterParams,
  fundsBonusesHistoryFilterParams,
  jackpotWin,
  normalizedAllTypesBonuses,
  normalizedAllTypesBonusesHistory,
  normalizedBsBonusesData,
  normalizedBsFundsBonus,
  normalizedCrmFundsBonusesData,
  normalizedFreeSpinBonusesData,
  normalizedRiskFreeBonusesData,
  platform,
  riskFreeBonus,
  riskFreeBonusesFilterParams,
  riskFreeBonusesHistoryFilterParams,
  riskFreeBonusWithChangedId
} from '../mocks';
import { bonusesActions } from './actions';
import {
  normalizeAllTypesBonuses,
  normalizeBonusesList,
  normalizeBsBonus,
  normalizeBsBonusesList
} from './normalizers';
import { useBonusesStore } from './store';

const {
  SET_IS_UPDATE_FREE_SPIN_BONUS_LIST,
  SET_IS_UPDATE_FUNDS_BONUS_LIST,
  FETCH_WAGER_BONUSES,
  FETCH_ACTIVE_WITHDRAW_BONUSES,
  FETCH_ACTIVE_DEPOSIT_BONUSES,
  FETCH_CRM_BONUS_DETAILS,
  FETCH_BS_BONUS_DETAILS,
  FETCH_FUNDS_BONUSES_DATA,
  FETCH_MORE_FUNDS_BONUSES,
  FETCH_FUNDS_BONUSES_HISTORY_DATA,
  FETCH_MORE_FUNDS_BONUSES_HISTORY,
  FETCH_FREE_SPINS_BONUSES_DATA,
  FETCH_MORE_FREE_SPINS_BONUSES,
  FETCH_FREE_SPINS_BONUSES_HISTORY_DATA,
  FETCH_MORE_FREE_SPINS_BONUSES_HISTORY,
  FETCH_RISK_FREE_BONUSES_DATA,
  FETCH_MORE_RISK_FREE_BONUSES,
  FETCH_RISK_FREE_BONUSES_HISTORY_DATA,
  FETCH_MORE_RISK_FREE_BONUSES_HISTORY,
  FETCH_JACKPOT_WINS,
  FETCH_ALL_TYPES_BONUSES,
  FETCH_MORE_ALL_TYPES_BONUSES,
  FETCH_ALL_TYPES_BONUSES_HISTORY,
  FETCH_MORE_ALL_TYPES_BONUSES_HISTORY,
  RESET_BONUSES_LIST
} = bonusesActions;

jest.mock('./normalizers', () => ({
  normalizeBonusesList: jest.fn(),
  normalizeBsBonusesList: jest.fn().mockReturnValue([normalizedBsFundsBonus]),
  normalizeBsBonus: jest.fn(),
  normalizeAllTypesBonuses: jest.fn()
}));

jest.mock('@namespace/games/src/hooks/api/getJackpotWins', () => ({
  getJackpotWins: jest.fn()
}));

jest.mock('../api', () => ({
  getCrmWagerBonuses: jest.fn(),
  getBsActiveWithdrawBonuses: jest.fn(),
  getBsActiveDepositBonuses: jest.fn(),
  getBsBonusDetails: jest.fn(),
  getBsActiveBonus: jest.fn(),
  getCrmBonusDetails: jest.fn(),
  getFundsBonusesList: jest.fn(),
  getBsBonusesList: jest.fn(),
  getFreeSpinBonusesList: jest.fn(),
  getRiskFreeBonusesList: jest.fn(),
  getFundsCrmBonusesCount: jest.fn(),
  getFreeSpinBonusesCount: jest.fn(),
  getRiskFreeBonusesCount: jest.fn(),
  getBffBonuses: jest.fn(),
  getBsBonusesHistoryList: jest.fn(),
  getBonusTmplCms: jest.fn(),
  getBffBonusesHistory: jest.fn()
}));

describe('bonuses/actions', () => {
  beforeAll(() => {
    (getFundsBonusesList as jest.Mock).mockReturnValue(
      fetchCrmFundsBonusesListResponse
    );
    (getBsBonusesList as jest.Mock).mockReturnValue(fetchBsBonusesListResponse);
    (getFreeSpinBonusesList as jest.Mock).mockReturnValue(
      fetchFreeSpinBonusesListResponse
    );
    (getRiskFreeBonusesList as jest.Mock).mockReturnValue(
      fetchRiskFreeBonusesListResponse
    );
    (getFundsCrmBonusesCount as jest.Mock).mockReturnValue(
      fetchFundsCrmBonusesCountResponse
    );
    (getFreeSpinBonusesCount as jest.Mock).mockReturnValue(
      fetchFreeSpinBonusesCountResponse
    );
    (getRiskFreeBonusesCount as jest.Mock).mockReturnValue(
      fetchRiskFreeBonusesCountResponse
    );
    (getBffBonuses as jest.Mock).mockReturnValue(fetchAllTypesBonusesResponse);
    (getBffBonusesHistory as jest.Mock).mockReturnValue(
      fetchAllTypesBonusesHistoryResponse
    );
  });

  it('SET_IS_UPDATE_FREE_SPIN_BONUS_LIST change isUpdateFreeSpinBonusList ', () => {
    expect(useBonusesStore.getState().isUpdateFreeSpinBonusList).toEqual(false);
    act(() => SET_IS_UPDATE_FREE_SPIN_BONUS_LIST(true));
    expect(useBonusesStore.getState().isUpdateFreeSpinBonusList).toEqual(true);
  });

  it('SET_IS_UPDATE_FUNDS_BONUS_LIST change isUpdateFundsBonusList ', () => {
    expect(useBonusesStore.getState().isUpdateFundsBonusList).toEqual(false);
    act(() => SET_IS_UPDATE_FUNDS_BONUS_LIST(true));
    expect(useBonusesStore.getState().isUpdateFundsBonusList).toEqual(true);
  });

  it('FETCH_WAGER_BONUSES - getBsActiveBonus dont call if isPreWagerBonusesEnabled is false', async () => {
    (getCrmWagerBonuses as jest.Mock).mockReturnValue(
      fetchCrmWagerBonusesResponse
    );
    (getBsActiveBonus as jest.Mock).mockReturnValue(fetchBsActiveBonusResponse);
    await act(() => FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled: false }));
    expect(getCrmWagerBonuses).toHaveBeenCalled();
    expect(getBsActiveBonus).not.toHaveBeenCalled();

    const { crmWagerBonuses, bsWagerBonus } = useBonusesStore.getState();

    expect({ crmWagerBonuses, bsWagerBonus }).toStrictEqual({
      crmWagerBonuses: [crmWagerBonus1, crmWagerBonus2],
      bsWagerBonus: {}
    });
  });

  it('FETCH_WAGER_BONUSES - getBsActiveBonus call if isPreWagerBonusesEnabled is true', async () => {
    (getCrmWagerBonuses as jest.Mock).mockReturnValue(
      fetchCrmWagerBonusesResponse
    );
    (getBsActiveBonus as jest.Mock).mockReturnValue(fetchBsActiveBonusResponse);
    await act(() => FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled: true }));
    expect(getCrmWagerBonuses).toHaveBeenCalled();
    expect(getBsActiveBonus).toHaveBeenCalled();

    const { crmWagerBonuses, bsWagerBonus } = useBonusesStore.getState();

    expect({ crmWagerBonuses, bsWagerBonus }).toStrictEqual({
      crmWagerBonuses: [crmWagerBonus1, crmWagerBonus2],
      bsWagerBonus: bsActiveBonus
    });
  });

  it('FETCH_ACTIVE_WITHDRAW_BONUSES', async () => {
    (getBsActiveWithdrawBonuses as jest.Mock).mockReturnValue(
      fetchBsActiveWithdrawBonusesResponse
    );
    await act(() => FETCH_ACTIVE_WITHDRAW_BONUSES());
    expect(getBsActiveWithdrawBonuses).toHaveBeenCalled();

    expect(useBonusesStore.getState().bsWithdrawBonuses).toStrictEqual([
      bsActiveWithdrawBonus
    ]);
  });

  it('FETCH_ACTIVE_DEPOSIT_BONUSES', async () => {
    (getBsActiveDepositBonuses as jest.Mock).mockReturnValue(
      fetchBsActiveDepositBonusesResponse
    );
    await act(() => FETCH_ACTIVE_DEPOSIT_BONUSES());
    expect(getBsActiveDepositBonuses).toHaveBeenCalled();

    expect(useBonusesStore.getState().bsDepositBonuses).toStrictEqual([
      bsActiveDepositBonus
    ]);
  });

  it('FETCH_CRM_BONUS_DETAILS fetch and set to store bonus details', async () => {
    const noDataCallback = jest.fn();
    (getCrmBonusDetails as jest.Mock).mockReturnValue(crmFundsBonusDetails);
    await act(() =>
      FETCH_CRM_BONUS_DETAILS({
        bonusType: bonusTab.bonus,
        bonusData: crmBonusDetailsRequestParams,
        noDataCallback
      })
    );

    expect(getCrmBonusDetails).toHaveBeenCalledWith(
      crmBonusDetailsRequestParams,
      bonusTab.bonus
    );
    expect(noDataCallback).not.toHaveBeenCalled();

    expect(useBonusesStore.getState().bonusDetails).toStrictEqual(
      crmFundsBonusDetails
    );
  });

  it('FETCH_CRM_BONUS_DETAILS returns empty data, need to call noDataCallback', async () => {
    const noDataCallback = jest.fn();
    (getCrmBonusDetails as jest.Mock).mockReturnValue(null);
    await act(() =>
      FETCH_CRM_BONUS_DETAILS({
        bonusType: bonusTab.bonus,
        bonusData: crmBonusDetailsRequestParams,
        noDataCallback
      })
    );

    expect(getCrmBonusDetails).toHaveBeenCalledWith(
      crmBonusDetailsRequestParams,
      bonusTab.bonus
    );
    expect(noDataCallback).toHaveBeenCalled();

    expect(useBonusesStore.getState().bonusDetails).toStrictEqual({});
  });

  it(`FETCH_BS_BONUS_DETAILS fetch and set 
   normalized bs bonus details to store`, async () => {
    const bonusId = '12';
    (normalizeBsBonus as jest.Mock).mockReturnValue(normalizedBsFundsBonus);
    (getBsBonusDetails as jest.Mock).mockReturnValue(bsFundsBonusDetails);
    (getBonusTmplCms as jest.Mock).mockReturnValue([
      fetchCmsBonusTemplatesResponse
    ]);

    await act(() =>
      FETCH_BS_BONUS_DETAILS({
        bonusId,
        currency,
        formattedCurrency,
        platform: 'desktop',
        language: 'en'
      })
    );

    expect(getBsBonusDetails).toHaveBeenCalledWith(bonusId);
    expect(getBonusTmplCms).toHaveBeenCalledWith('snippet_1');
    expect(normalizeBsBonus).toHaveBeenCalledWith(
      bsFundsBonusDetails,
      currency,
      cmsBonusTemplate,
      formattedCurrency
    );

    expect(useBonusesStore.getState().bonusDetails).toStrictEqual(
      normalizedBsFundsBonus
    );
  });

  it(`FETCH_FUNDS_BONUSES_DATA fetch and set to store crm funds 
   bonuses and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonusesData
    );
    await act(() =>
      FETCH_FUNDS_BONUSES_DATA({
        filter: fundsBonusesFilterParams,
        platform,
        isPreWagerBonusesEnabled: false,
        currency
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesFilterParams,
      platform
    );
    expect(getFundsCrmBonusesCount).toHaveBeenCalled();
    expect(getBsBonusesList).not.toHaveBeenCalled();
    expect(normalizeBonusesList).toHaveBeenCalledWith([crmFundsBonus]);

    const { crmFundsBonuses, bsBonuses } = useBonusesStore.getState();

    expect({ crmFundsBonuses, bsBonuses }).toStrictEqual({
      crmFundsBonuses: normalizedCrmFundsBonusesData,
      bsBonuses: { data: {}, ids: [], totalCount: 0 }
    });
  });

  it(`FETCH_FUNDS_BONUSES_DATA fetch and set to store crm funds 
   bonuses, bs bonuses and bonuses count (isPreWagerBonusesEnabled is true). 
   Should call request for update wager bonuses`, async () => {
    (getBsActiveBonus as jest.Mock).mockReturnValue(fetchBsActiveBonusResponse);
    (normalizeBonusesList as jest.Mock)
      .mockReturnValueOnce(normalizedBsBonusesData)
      .mockReturnValueOnce(normalizedCrmFundsBonusesData);
    await act(() =>
      FETCH_FUNDS_BONUSES_DATA({
        filter: fundsBonusesFilterParams,
        platform,
        isPreWagerBonusesEnabled: true,
        currency
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesFilterParams,
      platform
    );
    expect(getFundsCrmBonusesCount).toHaveBeenCalledWith(
      fundsBonusesFilterParams,
      platform
    );
    expect(getBsActiveBonus).toHaveBeenCalled();
    expect(getBsBonusesList).toHaveBeenCalled();
    expect(normalizeBsBonusesList).toHaveBeenCalledWith(
      [bsFundsBonus],
      currency,
      undefined
    );
    expect(normalizeBonusesList).toHaveBeenNthCalledWith(1, [
      normalizedBsFundsBonus
    ]);
    expect(normalizeBonusesList).toHaveBeenNthCalledWith(2, [crmFundsBonus]);

    const { crmFundsBonuses, bsBonuses } = useBonusesStore.getState();

    expect({ crmFundsBonuses, bsBonuses }).toStrictEqual({
      crmFundsBonuses: normalizedCrmFundsBonusesData,
      bsBonuses: normalizedBsBonusesData
    });
  });

  it(`FETCH_MORE_FUNDS_BONUSES add new funds bonuses data from request 
   to previous bonuses data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonusesData
    );
    useBonusesStore.setState({
      crmFundsBonuses: {
        data: {
          1: crmFundsBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_FUNDS_BONUSES({
        filter: fundsBonusesFilterParams,
        platform
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([crmFundsBonus]);

    expect(useBonusesStore.getState().crmFundsBonuses).toStrictEqual({
      data: {
        1: crmFundsBonusWithChangedId,
        8778755: crmFundsBonus // 8778755 is bonus id from mock
      },
      ids: [1, 8778755],
      totalCount: 2
    });
  });

  it(`FETCH_FUNDS_BONUSES_HISTORY_DATA fetch and set to store crm funds 
   bonuses history and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonusesData
    );
    await act(() =>
      FETCH_FUNDS_BONUSES_HISTORY_DATA({
        filter: fundsBonusesHistoryFilterParams,
        platform,
        isPreWagerBonusesEnabled: false,
        currency
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesHistoryFilterParams,
      platform
    );
    expect(getFundsCrmBonusesCount).toHaveBeenCalledWith(
      fundsBonusesHistoryFilterParams,
      platform
    );
    expect(getBsBonusesList).not.toHaveBeenCalled();
    expect(normalizeBonusesList).toHaveBeenCalledWith([crmFundsBonus]);

    const { crmFundsBonusesHistory, bsBonusesHistory } =
      useBonusesStore.getState();

    expect({ crmFundsBonusesHistory, bsBonusesHistory }).toStrictEqual({
      crmFundsBonusesHistory: normalizedCrmFundsBonusesData,
      bsBonusesHistory: { data: {}, ids: [], totalCount: 0 }
    });
  });

  it(`FETCH_FUNDS_BONUSES_HISTORY_DATA fetch and set to store crm funds 
   bonuses history, bs bonuses history and bonuses count (isPreWagerBonusesEnabled is true)`, async () => {
    (normalizeBonusesList as jest.Mock)
      .mockReturnValueOnce(normalizedBsBonusesData)
      .mockReturnValueOnce(normalizedCrmFundsBonusesData);
    (getBsBonusesHistoryList as jest.Mock).mockReturnValue(
      fetchBsBonusesHistoryListResponse
    );
    await act(() =>
      FETCH_FUNDS_BONUSES_HISTORY_DATA({
        filter: fundsBonusesHistoryFilterParams,
        platform,
        isPreWagerBonusesEnabled: true,
        currency
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesHistoryFilterParams,
      platform
    );
    expect(getFundsCrmBonusesCount).toHaveBeenCalledWith(
      fundsBonusesHistoryFilterParams,
      platform
    );
    expect(getBsBonusesHistoryList).toHaveBeenCalled();
    expect(normalizeBsBonusesList).toHaveBeenCalledWith(
      [bsFundsBonus],
      currency,
      undefined
    );

    expect(normalizeBonusesList).toHaveBeenNthCalledWith(1, [
      normalizedBsFundsBonus
    ]);
    expect(normalizeBonusesList).toHaveBeenNthCalledWith(2, [crmFundsBonus]);

    const { crmFundsBonusesHistory, bsBonusesHistory } =
      useBonusesStore.getState();

    expect({ crmFundsBonusesHistory, bsBonusesHistory }).toStrictEqual({
      crmFundsBonusesHistory: normalizedCrmFundsBonusesData,
      bsBonusesHistory: normalizedBsBonusesData
    });
  });

  it(`FETCH_MORE_FUNDS_BONUSES_HISTORY add new funds bonuses
   history data from request  to previous bonuses history data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonusesData
    );
    useBonusesStore.setState({
      crmFundsBonusesHistory: {
        data: {
          1: crmFundsBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_FUNDS_BONUSES_HISTORY({
        filter: fundsBonusesHistoryFilterParams,
        platform
      })
    );

    expect(getFundsBonusesList).toHaveBeenCalledWith(
      fundsBonusesHistoryFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([crmFundsBonus]);

    expect(useBonusesStore.getState().crmFundsBonusesHistory).toStrictEqual({
      data: {
        1: crmFundsBonusWithChangedId,
        8778755: crmFundsBonus // 8778755 is bonus id from mock
      },
      ids: [1, 8778755],
      totalCount: 2
    });
  });

  it(`FETCH_FREE_SPINS_BONUSES_DATA fetch and set to store freespins
   bonuses data and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonusesData
    );
    await act(() =>
      FETCH_FREE_SPINS_BONUSES_DATA({
        filter: freeSpinBonusesFilterParams,
        platform
      })
    );

    expect(getFreeSpinBonusesList).toHaveBeenCalledWith(
      freeSpinBonusesFilterParams,
      platform
    );
    expect(getFreeSpinBonusesCount).toHaveBeenCalledWith(
      freeSpinBonusesFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([freeSpinBonus]);

    expect(useBonusesStore.getState().freeSpinBonuses).toStrictEqual(
      normalizedFreeSpinBonusesData
    );
  });

  it(`FETCH_MORE_FREE_SPINS_BONUSES add new freespins bonuses
   data from request to previous bonuses data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonusesData
    );
    useBonusesStore.setState({
      freeSpinBonuses: {
        data: {
          1: freeSpinBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_FREE_SPINS_BONUSES({
        filter: freeSpinBonusesFilterParams,
        platform
      })
    );

    expect(getFreeSpinBonusesList).toHaveBeenCalledWith(
      freeSpinBonusesFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([freeSpinBonus]);

    expect(useBonusesStore.getState().freeSpinBonuses).toStrictEqual({
      data: {
        1: freeSpinBonusWithChangedId,
        10476238: freeSpinBonus // 10476238 is bonus id from mock
      },
      ids: [1, 10476238],
      totalCount: 2
    });
  });

  it(`FETCH_FREE_SPINS_BONUSES_HISTORY_DATA fetch and set to store freespins 
   bonuses history and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonusesData
    );
    await act(() =>
      FETCH_FREE_SPINS_BONUSES_HISTORY_DATA({
        filter: freeSpinBonusesHistoryFilterParams,
        platform
      })
    );

    expect(getFreeSpinBonusesList).toHaveBeenCalledWith(
      freeSpinBonusesHistoryFilterParams,
      platform
    );
    expect(getFreeSpinBonusesCount).toHaveBeenCalledWith(
      freeSpinBonusesHistoryFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([freeSpinBonus]);

    expect(useBonusesStore.getState().freeSpinBonusesHistory).toStrictEqual(
      normalizedFreeSpinBonusesData
    );
  });

  it(`FETCH_MORE_FREE_SPINS_BONUSES_HISTORY add new freespins bonuses history
   data from request to previous bonuses history data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonusesData
    );
    useBonusesStore.setState({
      freeSpinBonusesHistory: {
        data: {
          1: freeSpinBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_FREE_SPINS_BONUSES_HISTORY({
        filter: freeSpinBonusesHistoryFilterParams,
        platform
      })
    );

    expect(getFreeSpinBonusesList).toHaveBeenCalledWith(
      freeSpinBonusesHistoryFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([freeSpinBonus]);

    expect(useBonusesStore.getState().freeSpinBonusesHistory).toStrictEqual({
      data: {
        1: freeSpinBonusWithChangedId,
        10476238: freeSpinBonus // 10476238 is bonus id from mock
      },
      ids: [1, 10476238],
      totalCount: 2
    });
  });

  it(`FETCH_RISK_FREE_BONUSES_DATA fetch and set to store riskfree
   bonuses data and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonusesData
    );
    await act(() =>
      FETCH_RISK_FREE_BONUSES_DATA({
        filter: riskFreeBonusesFilterParams,
        platform
      })
    );

    expect(getRiskFreeBonusesList).toHaveBeenCalledWith(
      riskFreeBonusesFilterParams,
      platform
    );
    expect(getRiskFreeBonusesCount).toHaveBeenCalledWith(
      riskFreeBonusesFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([riskFreeBonus]);

    expect(useBonusesStore.getState().riskFreeBonuses).toStrictEqual(
      normalizedRiskFreeBonusesData
    );
  });

  it(`FETCH_MORE_RISK_FREE_BONUSES add new risk free bonuses
   data from request to previous bonuses data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonusesData
    );
    useBonusesStore.setState({
      riskFreeBonuses: {
        data: {
          1: riskFreeBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_RISK_FREE_BONUSES({
        filter: riskFreeBonusesFilterParams,
        platform
      })
    );

    expect(getRiskFreeBonusesList).toHaveBeenCalledWith(
      riskFreeBonusesFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([riskFreeBonus]);

    expect(useBonusesStore.getState().riskFreeBonuses).toStrictEqual({
      data: {
        1: riskFreeBonusWithChangedId,
        6704290: riskFreeBonus // 6704290 is bonus id from mock
      },
      ids: [1, 6704290],
      totalCount: 2
    });
  });

  it(`FETCH_RISK_FREE_BONUSES_HISTORY_DATA fetch and set to store riskfree 
   bonuses history and bonuses count`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonusesData
    );
    await act(() =>
      FETCH_RISK_FREE_BONUSES_HISTORY_DATA({
        filter: riskFreeBonusesHistoryFilterParams,
        platform
      })
    );

    expect(getRiskFreeBonusesList).toHaveBeenCalledWith(
      riskFreeBonusesHistoryFilterParams,
      platform
    );
    expect(getRiskFreeBonusesCount).toHaveBeenCalledWith(
      riskFreeBonusesHistoryFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([riskFreeBonus]);

    expect(useBonusesStore.getState().riskFreeBonusesHistory).toStrictEqual(
      normalizedRiskFreeBonusesData
    );
  });

  it(`FETCH_MORE_RISK_FREE_BONUSES_HISTORY add new riskfree bonuses history
   data from request to previous bonuses history data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonusesData
    );
    useBonusesStore.setState({
      riskFreeBonusesHistory: {
        data: {
          1: riskFreeBonusWithChangedId
        },
        ids: [1],
        totalCount: 2
      }
    });
    await act(() =>
      FETCH_MORE_RISK_FREE_BONUSES_HISTORY({
        filter: riskFreeBonusesHistoryFilterParams,
        platform
      })
    );

    expect(getRiskFreeBonusesList).toHaveBeenCalledWith(
      riskFreeBonusesHistoryFilterParams,
      platform
    );
    expect(normalizeBonusesList).toHaveBeenCalledWith([riskFreeBonus]);

    expect(useBonusesStore.getState().riskFreeBonusesHistory).toStrictEqual({
      data: {
        1: riskFreeBonusWithChangedId,
        6704290: riskFreeBonus // 6704290 is bonus id from mock
      },
      ids: [1, 6704290],
      totalCount: 2
    });
  });

  it('FETCH_JACKPOT_WINS fetch and set to store jackpot wins', async () => {
    (getJackpotWins as jest.Mock).mockReturnValue(fetchJackpotWinsResponse);
    await act(() => FETCH_JACKPOT_WINS());

    expect(getJackpotWins).toHaveBeenCalled();

    expect(useBonusesStore.getState().jackpotsWinsBonuses).toStrictEqual([
      jackpotWin
    ]);
  });

  it('FETCH_ALL_TYPES_BONUSES fetch and set to store`s bffBonuses field correct bonuses data', async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedAllTypesBonuses
    );
    (normalizeAllTypesBonuses as jest.Mock).mockReturnValue([
      { ...normalizedBsFundsBonus, fullBonusType: 'bs_pwb' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    await act(() =>
      FETCH_ALL_TYPES_BONUSES({
        currency,
        bonusSection: BFF_BONUS_SECTIONS.ALL
      })
    );

    expect(getBffBonuses).toHaveBeenCalledWith({
      pagination: { limit: BONUSES_COUNT_TO_LOAD, page: 1 },
      bonusSourceType: []
    });
    expect(normalizeBonusesList).toHaveBeenCalledWith([
      { ...normalizedBsFundsBonus, fullBonusType: 'bs_pwb' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    expect(normalizeAllTypesBonuses).toHaveBeenCalledWith({
      bonuses: [
        { type: 'bs_pwb', data: bsFundsBonus },
        { type: 'crm_risk_free', data: riskFreeBonus }
      ],
      currency
    });

    expect(useBonusesStore.getState().bffBonuses).toStrictEqual({
      data: {
        12: normalizedBsFundsBonus,
        6704290: riskFreeBonus
      },
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [12, 6704290],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FUNDS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FREE_SPINS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.RISK_FREE]: {
          ids: [],
          isNextPageExist: false
        }
      }
    });
  });

  it(`FETCH_MORE_ALL_TYPES_BONUSES add new all types bonuses 
    data from request to previous all types bonuses data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedAllTypesBonuses
    );
    (normalizeAllTypesBonuses as jest.Mock).mockReturnValue([
      { ...normalizedBsFundsBonus, fullBonusType: 'bs_pwb' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    useBonusesStore.setState({
      bffBonuses: {
        data: {
          1: crmFundsBonusWithChangedId
        },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1],
            isNextPageExist: true
          },
          [BFF_BONUS_SECTIONS.FUNDS]: {
            ids: [],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.FREE_SPINS]: {
            ids: [],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.RISK_FREE]: {
            ids: [],
            isNextPageExist: false
          }
        }
      }
    });
    await act(() =>
      FETCH_MORE_ALL_TYPES_BONUSES({
        page: 2,
        currency,
        bonusSection: BFF_BONUS_SECTIONS.ALL
      })
    );

    expect(getBffBonuses).toHaveBeenCalledWith({
      pagination: { limit: BONUSES_COUNT_TO_LOAD, page: 2 },
      bonusSourceType: []
    });
    expect(normalizeBonusesList).toHaveBeenCalledWith([
      { ...normalizedBsFundsBonus, fullBonusType: 'bs_pwb' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    expect(normalizeAllTypesBonuses).toHaveBeenCalledWith({
      bonuses: [
        { type: 'bs_pwb', data: bsFundsBonus },
        { type: 'crm_risk_free', data: riskFreeBonus }
      ],
      currency
    });

    expect(useBonusesStore.getState().bffBonuses).toStrictEqual({
      data: {
        1: crmFundsBonusWithChangedId,
        12: normalizedBsFundsBonus,
        6704290: riskFreeBonus
      },
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [1, 12, 6704290],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FUNDS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FREE_SPINS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.RISK_FREE]: {
          ids: [],
          isNextPageExist: false
        }
      }
    });
  });

  it('FETCH_ALL_TYPES_BONUSES_HISTORY fetch and set to store`s bffBonuses field correct bonuses data', async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedAllTypesBonusesHistory
    );
    (normalizeAllTypesBonuses as jest.Mock).mockReturnValue([
      { ...crmFundsBonus, fullBonusType: 'crm_funds' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    await act(() =>
      FETCH_ALL_TYPES_BONUSES_HISTORY({
        currency,
        bonusSection: BFF_BONUS_SECTIONS.ALL
      })
    );

    expect(getBffBonusesHistory).toHaveBeenCalledWith({
      pagination: { limit: BONUSES_COUNT_TO_LOAD, page: 1 },
      bonusSourceType: []
    });
    expect(normalizeBonusesList).toHaveBeenCalledWith([
      { ...crmFundsBonus, fullBonusType: 'crm_funds' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);
    expect(normalizeAllTypesBonuses).toHaveBeenCalledWith({
      bonuses: [
        { type: 'crm_funds', data: crmFundsBonus },
        { type: 'crm_risk_free', data: riskFreeBonus }
      ],
      currency
    });

    expect(useBonusesStore.getState().bffBonusesHistory).toStrictEqual({
      data: {
        8778755: crmFundsBonus,
        6704290: riskFreeBonus
      },
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [8778755, 6704290],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FUNDS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.FREE_SPINS]: {
          ids: [],
          isNextPageExist: false
        },
        [BFF_BONUS_SECTIONS.RISK_FREE]: {
          ids: [],
          isNextPageExist: false
        }
      }
    });
  });

  it(`FETCH_MORE_ALL_TYPES_BONUSES_HISTORY add new all types bonuses 
    data from request to previous all types bonuses history data in store`, async () => {
    (normalizeBonusesList as jest.Mock).mockReturnValue(
      normalizedAllTypesBonusesHistory
    );
    (normalizeAllTypesBonuses as jest.Mock).mockReturnValue([
      { ...crmFundsBonus, fullBonusType: 'crm_funds' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);

    useBonusesStore.setState({
      bffBonusesHistory: {
        data: {
          1: crmFundsBonusWithChangedId
        },
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1],
            isNextPageExist: true
          }
        }
      }
    });

    await act(() =>
      FETCH_MORE_ALL_TYPES_BONUSES_HISTORY({
        page: 2,
        currency,
        bonusSection: BFF_BONUS_SECTIONS.ALL
      })
    );

    expect(getBffBonusesHistory).toHaveBeenCalledWith({
      pagination: { limit: BONUSES_COUNT_TO_LOAD, page: 2 },
      bonusSourceType: []
    });
    expect(normalizeAllTypesBonuses).toHaveBeenCalledWith({
      bonuses: [
        { type: 'crm_funds', data: crmFundsBonus },
        { type: 'crm_risk_free', data: riskFreeBonus }
      ],
      currency
    });
    expect(normalizeBonusesList).toHaveBeenCalledWith([
      { ...crmFundsBonus, fullBonusType: 'crm_funds' },
      { ...riskFreeBonus, fullBonusType: 'crm_risk_free' }
    ]);

    expect(useBonusesStore.getState().bffBonusesHistory).toStrictEqual({
      data: {
        1: crmFundsBonusWithChangedId,
        8778755: crmFundsBonus,
        6704290: riskFreeBonus
      },
      sections: {
        [BFF_BONUS_SECTIONS.ALL]: {
          ids: [1, 8778755, 6704290],
          isNextPageExist: false
        }
      }
    });
  });

  describe('RESET_BONUSES_LIST', () => {
    it('should reset bffBonuses data and section when isHistory is false', () => {
      // Setup initial state with data
      useBonusesStore.setState({
        bffBonuses: {
          data: {
            1: crmFundsBonus,
            2: freeSpinBonus
          },
          sections: {
            [BFF_BONUS_SECTIONS.ALL]: {
              ids: [1, 2],
              isNextPageExist: true
            },
            [BFF_BONUS_SECTIONS.FUNDS]: {
              ids: [1],
              isNextPageExist: false
            },
            [BFF_BONUS_SECTIONS.FREE_SPINS]: {
              ids: [2],
              isNextPageExist: false
            },
            [BFF_BONUS_SECTIONS.RISK_FREE]: {
              ids: [],
              isNextPageExist: false
            }
          }
        }
      });

      act(() =>
        RESET_BONUSES_LIST({
          isHistory: false,
          bonusSection: BFF_BONUS_SECTIONS.ALL
        })
      );

      const state = useBonusesStore.getState();

      expect(state.bffBonuses).toStrictEqual({
        data: {},
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.FUNDS]: {
            ids: [1],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.FREE_SPINS]: {
            ids: [2],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.RISK_FREE]: {
            ids: [],
            isNextPageExist: false
          }
        }
      });
    });

    it('should reset bffBonusesHistory data and section when isHistory is true', () => {
      // Setup initial state with data
      useBonusesStore.setState({
        bffBonusesHistory: {
          data: {
            1: crmFundsBonus,
            2: freeSpinBonus
          },
          sections: {
            [BFF_BONUS_SECTIONS.ALL]: {
              ids: [1, 2],
              isNextPageExist: true
            },
            [BFF_BONUS_SECTIONS.FUNDS]: {
              ids: [1],
              isNextPageExist: false
            },
            [BFF_BONUS_SECTIONS.FREE_SPINS]: {
              ids: [2],
              isNextPageExist: false
            },
            [BFF_BONUS_SECTIONS.RISK_FREE]: {
              ids: [],
              isNextPageExist: false
            }
          }
        }
      });

      act(() =>
        RESET_BONUSES_LIST({
          isHistory: true,
          bonusSection: BFF_BONUS_SECTIONS.FUNDS
        })
      );

      const state = useBonusesStore.getState();

      expect(state.bffBonusesHistory).toStrictEqual({
        data: {},
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1, 2],
            isNextPageExist: true
          },
          [BFF_BONUS_SECTIONS.FUNDS]: {
            ids: [],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.FREE_SPINS]: {
            ids: [2],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.RISK_FREE]: {
            ids: [],
            isNextPageExist: false
          }
        }
      });
    });

    it('should only reset specific bonusSection while preserving others', () => {
      // Setup initial state with data in multiple sections
      useBonusesStore.setState({
        bffBonuses: {
          data: {
            1: crmFundsBonus,
            2: freeSpinBonus,
            3: riskFreeBonus
          },
          sections: {
            [BFF_BONUS_SECTIONS.ALL]: {
              ids: [1, 2, 3],
              isNextPageExist: true
            },
            [BFF_BONUS_SECTIONS.FUNDS]: {
              ids: [1],
              isNextPageExist: false
            },
            [BFF_BONUS_SECTIONS.FREE_SPINS]: {
              ids: [2],
              isNextPageExist: true
            },
            [BFF_BONUS_SECTIONS.RISK_FREE]: {
              ids: [3],
              isNextPageExist: false
            }
          }
        }
      });

      act(() =>
        RESET_BONUSES_LIST({
          isHistory: false,
          bonusSection: BFF_BONUS_SECTIONS.FREE_SPINS
        })
      );

      const state = useBonusesStore.getState();

      expect(state.bffBonuses).toStrictEqual({
        data: {},
        sections: {
          [BFF_BONUS_SECTIONS.ALL]: {
            ids: [1, 2, 3],
            isNextPageExist: true
          },
          [BFF_BONUS_SECTIONS.FUNDS]: {
            ids: [1],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.FREE_SPINS]: {
            ids: [],
            isNextPageExist: false
          },
          [BFF_BONUS_SECTIONS.RISK_FREE]: {
            ids: [3],
            isNextPageExist: false
          }
        }
      });
    });
  });
});
