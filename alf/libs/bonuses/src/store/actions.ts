import { getJackpotWins } from '@namespace/games/src/hooks/api/getJackpotWins';
import { makeActions } from '@namespace/helpers-store';
import {
  getBffBonuses,
  getBffBonusesHistory,
  getBonusTemplatesImages,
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
import { getBonusTmplPlex } from '../api/getBonusTmplPlex';
import {
  ACCENT_COLOR_TYPE_BY_BONUS,
  BFF_BONUS_GROUPS,
  BONUSES_COUNT_TO_LOAD,
  BONUSES_TYPES_FOR_IMAGES,
  freeSpinStatesMap,
  fundsStatesMap,
  riskFreeStatesMap
} from '../constants';
import {
  BonusConvertationConfigType,
  BonusesStateType,
  BonusSectionsType,
  BsSocketWagerBonusType,
  BsWagerBonusType,
  CrmFreeSpinBonusType,
  CrmFundsBonusType,
  CrmRiskFreeBonusType,
  NormalizedBsBonusType
} from '../types';
import {
  normalizeAllTypesBonuses,
  normalizeBonusesList,
  normalizeBsBonus,
  normalizeBsBonusesList
} from './normalizers';
import { useBonusesStore } from './store';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',')?.includes(
  'bonusTemplates'
);

export const actionsCreator = ({
  setState,
  getState
}: {
  setState: (
    callback:
      | ((state: BonusesStateType) => Partial<BonusesStateType>)
      | Partial<BonusesStateType>
  ) => void;
  getState: () => BonusesStateType;
}) => ({
  SET_IS_UPDATE_FREE_SPIN_BONUS_LIST: (isUpdateFreeSpinBonusList: boolean) =>
    setState({ isUpdateFreeSpinBonusList }),
  SET_IS_UPDATE_FUNDS_BONUS_LIST: (isUpdateFundsBonusList: boolean) =>
    setState({ isUpdateFundsBonusList }),
  FETCH_WAGER_BONUSES: async ({
    isPreWagerBonusesEnabled
  }: {
    isPreWagerBonusesEnabled: boolean;
  }) => {
    const { response: crmWagerBonuses } = await getCrmWagerBonuses();
    let bsWagerBonus = {};

    if (isPreWagerBonusesEnabled) {
      const { data } = await getBsActiveBonus();
      bsWagerBonus = data;
    }

    setState({
      crmWagerBonuses,
      bsWagerBonus
    });
  },
  FETCH_ACTIVE_WITHDRAW_BONUSES: async (params?: { currency: string }) => {
    const { campaigns } = await getBsActiveWithdrawBonuses(params);

    if (campaigns) {
      setState({
        bsWithdrawBonuses: campaigns
      });
    }
  },
  FETCH_ACTIVE_DEPOSIT_BONUSES: async () => {
    const { campaigns } = await getBsActiveDepositBonuses();

    if (campaigns) {
      setState({ bsDepositBonuses: campaigns });
    }
  },
  FETCH_CRM_BONUS_DETAILS: async ({
    bonusType,
    bonusData,
    noDataCallback
  }: {
    bonusType: 'casino' | 'bonus' | 'riskfree';
    bonusData: {
      bonus_id: string;
      lang: string;
      time_zone: string;
    };
    noDataCallback: () => void;
  }) => {
    const data = await getCrmBonusDetails(bonusData, bonusType);

    if (data) {
      setState({
        bonusDetails: data
      });
    } else {
      noDataCallback();
    }
  },
  RESET_BONUS_DETAILS: async () => {
    setState({
      bonusDetails: {}
    });
  },
  FETCH_BS_BONUS_DETAILS: async ({
    bonusId,
    currency,
    formattedCurrency,
    platform,
    language
  }: {
    bonusId: string;
    currency: string;
    formattedCurrency?: string;
    platform: string;
    language: string;
  }) => {
    const bonus = await getBsBonusDetails(bonusId);
    if (bonus) {
      const { contentTemplate } = bonus;

      const [bonusTmpl] = isUsePlex
        ? await getBonusTmplPlex({
            platform,
            lang: language,
            contentTemplate
          })
        : await getBonusTmplCms(contentTemplate);

      setState({
        bonusDetails: normalizeBsBonus(
          bonus,
          currency,
          // @ts-expect-error - will be removed after disabled TARS
          bonusTmpl,
          formattedCurrency
        )
      });
    }
  },
  FETCH_FUNDS_BONUSES_DATA: async ({
    filter,
    platform,
    isPreWagerBonusesEnabled,
    currency,
    filterBonusesByCurrency
  }: {
    filter: {
      currentPage: number;
      bonusCurrency?: string;
    };
    platform: string;
    isPreWagerBonusesEnabled: boolean;
    currency: string;
    filterBonusesByCurrency?: boolean;
  }) => {
    const state = getState();
    let bonusesList: CrmFundsBonusType[] = [];
    if (isPreWagerBonusesEnabled) {
      await bonusesActions.FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
      const { campaigns, totalCount: bsBonusesCount } =
        await getBsBonusesList();
      const normalizedBsBonuses = normalizeBonusesList<NormalizedBsBonusType>(
        normalizeBsBonusesList(campaigns, currency, filterBonusesByCurrency)
      );

      setState({
        bsBonuses: {
          ...state.bsBonuses,
          ...normalizedBsBonuses,
          totalCount: bsBonusesCount
        }
      });
    }

    const { errorCode, response } = await getFundsBonusesList(
      {
        ...filter,
        pageSize: BONUSES_COUNT_TO_LOAD,
        stateList: fundsStatesMap.all
      },
      platform
    );
    const totalBonuses = await getFundsCrmBonusesCount(
      { ...filter, stateList: fundsStatesMap.all },
      platform
    );

    if (errorCode === 0 && response?.length) {
      bonusesList = response;
    }

    setState({
      crmFundsBonuses: {
        ...state.crmFundsBonuses,
        ...normalizeBonusesList<CrmFundsBonusType>(bonusesList),
        totalCount: totalBonuses
      }
    });
  },
  FETCH_MORE_FUNDS_BONUSES: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
      bonusCurrency?: string;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFundsBonusType[] = [];

      const { errorCode, response } = await getFundsBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: fundsStatesMap.all
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmFundsBonusType>(bonusesList);

      setState({
        crmFundsBonuses: {
          ...state.crmFundsBonuses,
          data: { ...state.crmFundsBonuses.data, ...data },
          ids: [...state.crmFundsBonuses.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_FUNDS_BONUSES_HISTORY_DATA: async ({
    filter,
    platform,
    isPreWagerBonusesEnabled,
    currency,
    filterBonusesByCurrency
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
    isPreWagerBonusesEnabled: boolean;
    currency: string;
    filterBonusesByCurrency?: boolean;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFundsBonusType[] = [];

      if (isPreWagerBonusesEnabled) {
        const { campaigns, totalCount: bsBonusesCount } =
          await getBsBonusesHistoryList();

        setState({
          bsBonusesHistory: {
            ...state.bsBonusesHistory,
            ...normalizeBonusesList<NormalizedBsBonusType>(
              normalizeBsBonusesList(
                campaigns,
                currency,
                filterBonusesByCurrency
              )
            ),
            totalCount: bsBonusesCount
          }
        });
      }

      const { errorCode, response } = await getFundsBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: fundsStatesMap.history
        },
        platform
      );
      const totalBonuses = await getFundsCrmBonusesCount(
        { ...filter, stateList: fundsStatesMap.history },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      setState({
        crmFundsBonusesHistory: {
          ...state.crmFundsBonusesHistory,
          ...normalizeBonusesList<CrmFundsBonusType>(bonusesList),
          totalCount: totalBonuses
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_MORE_FUNDS_BONUSES_HISTORY: async ({
    filter,
    platform
  }: {
    filter: { currentPage: number };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFundsBonusType[] = [];
      const { errorCode, response } = await getFundsBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: fundsStatesMap.history
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmFundsBonusType>(bonusesList);

      setState({
        crmFundsBonusesHistory: {
          ...state.crmFundsBonusesHistory,
          data: { ...state.crmFundsBonusesHistory.data, ...data },
          ids: [...state.crmFundsBonusesHistory.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_FREE_SPINS_BONUSES_DATA: async ({
    filter,
    platform
  }: {
    filter: { currentPage: number };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFreeSpinBonusType[] = [];
      const { errorCode, response } = await getFreeSpinBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: freeSpinStatesMap.all
        },
        platform
      );

      const totalBonuses = await getFreeSpinBonusesCount(
        { ...filter, stateList: freeSpinStatesMap.all },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      setState({
        freeSpinBonuses: {
          ...state.freeSpinBonuses,
          ...normalizeBonusesList<CrmFreeSpinBonusType>(bonusesList),
          totalCount: totalBonuses
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_MORE_FREE_SPINS_BONUSES: async ({
    filter,
    platform
  }: {
    filter: { currentPage: number };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFreeSpinBonusType[] = [];
      const { errorCode, response } = await getFreeSpinBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: freeSpinStatesMap.all
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmFreeSpinBonusType>(bonusesList);

      setState({
        freeSpinBonuses: {
          ...state.freeSpinBonuses,
          data: { ...state.freeSpinBonuses.data, ...data },
          ids: [...state.freeSpinBonuses.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_FREE_SPINS_BONUSES_HISTORY_DATA: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFreeSpinBonusType[] = [];

      const { errorCode, response } = await getFreeSpinBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: freeSpinStatesMap.history
        },
        platform
      );

      const totalBonuses = await getFreeSpinBonusesCount(
        { ...filter, stateList: freeSpinStatesMap.history },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      setState({
        freeSpinBonusesHistory: {
          ...state.freeSpinBonusesHistory,
          ...normalizeBonusesList<CrmFreeSpinBonusType>(bonusesList),
          totalCount: totalBonuses
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_MORE_FREE_SPINS_BONUSES_HISTORY: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmFreeSpinBonusType[] = [];
      const { errorCode, response } = await getFreeSpinBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: freeSpinStatesMap.history
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmFreeSpinBonusType>(bonusesList);

      setState({
        freeSpinBonusesHistory: {
          ...state.freeSpinBonusesHistory,
          data: { ...state.freeSpinBonusesHistory.data, ...data },
          ids: [...state.freeSpinBonusesHistory.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_RISK_FREE_BONUSES_DATA: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmRiskFreeBonusType[] = [];

      const { errorCode, response } = await getRiskFreeBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: riskFreeStatesMap.all
        },
        platform
      );

      const totalBonuses = await getRiskFreeBonusesCount(
        { ...filter, stateList: riskFreeStatesMap.all },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      setState({
        riskFreeBonuses: {
          ...state.riskFreeBonuses,
          ...normalizeBonusesList<CrmRiskFreeBonusType>(bonusesList),
          totalCount: totalBonuses
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_MORE_RISK_FREE_BONUSES: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmRiskFreeBonusType[] = [];
      const { errorCode, response } = await getRiskFreeBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: riskFreeStatesMap.all
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmRiskFreeBonusType>(bonusesList);

      setState({
        riskFreeBonuses: {
          ...state.riskFreeBonuses,
          data: { ...state.riskFreeBonuses.data, ...data },
          ids: [...state.riskFreeBonuses.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_RISK_FREE_BONUSES_HISTORY_DATA: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmRiskFreeBonusType[] = [];
      const { errorCode, response } = await getRiskFreeBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: riskFreeStatesMap.history
        },
        platform
      );

      const totalBonuses = await getRiskFreeBonusesCount(
        { ...filter, stateList: riskFreeStatesMap.history },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      setState({
        riskFreeBonusesHistory: {
          ...state.riskFreeBonusesHistory,
          ...normalizeBonusesList<CrmRiskFreeBonusType>(bonusesList),
          totalCount: totalBonuses
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_MORE_RISK_FREE_BONUSES_HISTORY: async ({
    filter,
    platform
  }: {
    filter: {
      currentPage: number;
    };
    platform: string;
  }) => {
    try {
      const state = getState();
      let bonusesList: CrmRiskFreeBonusType[] = [];
      const { errorCode, response } = await getRiskFreeBonusesList(
        {
          ...filter,
          pageSize: BONUSES_COUNT_TO_LOAD,
          stateList: riskFreeStatesMap.history
        },
        platform
      );

      if (errorCode === 0 && response?.length) {
        bonusesList = response;
      }

      const { data, ids } =
        normalizeBonusesList<CrmRiskFreeBonusType>(bonusesList);

      setState({
        riskFreeBonusesHistory: {
          ...state.riskFreeBonusesHistory,
          data: { ...state.riskFreeBonusesHistory.data, ...data },
          ids: [...state.riskFreeBonusesHistory.ids, ...ids]
        }
      });
    } catch {
      throw new Error();
    }
  },
  FETCH_JACKPOT_WINS: async () => {
    try {
      const { status, data } = await getJackpotWins();

      if (status === 'success') {
        setState({
          jackpotsWinsBonuses: data.items
        });
      }
    } catch {
      throw new Error();
    }
  },
  FETCH_ALL_TYPES_BONUSES: async ({
    currency,
    bonusSection,
    filterData
  }: {
    currency: string;
    bonusSection: BonusSectionsType;
    filterData?: { bonusTypes: string[]; bonusStatuses: string[] };
  }) => {
    try {
      const { bonuses, pagination } = await getBffBonuses({
        pagination: {
          limit: BONUSES_COUNT_TO_LOAD,
          page: 1
        },
        filterData,
        bonusSourceType: bonusSection ? BFF_BONUS_GROUPS[bonusSection] : []
      });

      const { nextPageExist } = pagination;

      const formattedBonuses = normalizeAllTypesBonuses({ bonuses, currency });
      const normalizedBonusesList = normalizeBonusesList(formattedBonuses);

      setState((state) => ({
        bffBonuses: {
          ...state.bffBonuses,
          data: {
            ...state.bffBonuses.data,
            ...normalizedBonusesList.data
          },
          sections: {
            ...state.bffBonuses.sections,
            [bonusSection]: {
              ids: normalizedBonusesList.ids,
              isNextPageExist: nextPageExist
            }
          }
        }
      }));
    } catch (e) {
      await Promise.reject(e);
    }
  },
  FETCH_MORE_ALL_TYPES_BONUSES: async ({
    page,
    currency,
    bonusSection,
    filterData
  }: {
    page: number;
    currency: string;
    bonusSection: BonusSectionsType;
    filterData?: { bonusTypes: string[]; bonusStatuses: string[] };
  }) => {
    try {
      const { bonuses, pagination } = await getBffBonuses({
        pagination: {
          limit: BONUSES_COUNT_TO_LOAD,
          page
        },
        filterData,
        bonusSourceType: bonusSection ? BFF_BONUS_GROUPS[bonusSection] : []
      });

      const { nextPageExist } = pagination;

      const formattedBonuses = normalizeAllTypesBonuses({ bonuses, currency });

      const { data, ids } = normalizeBonusesList(formattedBonuses);

      setState((state) => ({
        bffBonuses: {
          ...state.bffBonuses,
          data: {
            ...state.bffBonuses.data,
            ...data
          },
          sections: {
            ...state.bffBonuses.sections,
            [bonusSection]: {
              ids: [...state.bffBonuses.sections[bonusSection].ids, ...ids],
              isNextPageExist: nextPageExist
            }
          }
        }
      }));
    } catch (e) {
      await Promise.reject(e);
    }
  },
  FETCH_ALL_TYPES_BONUSES_HISTORY: async ({
    currency,
    bonusSection,
    filterData
  }: {
    currency: string;
    bonusSection: BonusSectionsType;
    filterData?: { bonusTypes: string[]; bonusStatuses: string[] };
  }) => {
    try {
      const { bonuses, pagination } = await getBffBonusesHistory({
        pagination: {
          limit: BONUSES_COUNT_TO_LOAD,
          page: 1
        },
        filterData,
        bonusSourceType: bonusSection ? BFF_BONUS_GROUPS[bonusSection] : []
      });

      const { nextPageExist } = pagination;
      const formattedBonuses = normalizeAllTypesBonuses({ bonuses, currency });
      const normalizedBonusesList = normalizeBonusesList(formattedBonuses);

      setState((state) => ({
        bffBonusesHistory: {
          ...state.bffBonusesHistory,
          data: {
            ...state.bffBonusesHistory.data,
            ...normalizedBonusesList.data
          },
          sections: {
            ...state.bffBonusesHistory.sections,
            [bonusSection]: {
              ids: normalizedBonusesList.ids,
              isNextPageExist: nextPageExist
            }
          }
        }
      }));
    } catch (e) {
      await Promise.reject(e);
    }
  },
  FETCH_MORE_ALL_TYPES_BONUSES_HISTORY: async ({
    page,
    currency,
    bonusSection,
    filterData
  }: {
    page: number;
    currency: string;
    bonusSection: BonusSectionsType;
    filterData?: { bonusTypes: string[]; bonusStatuses: string[] };
  }) => {
    try {
      const { bonuses, pagination } = await getBffBonusesHistory({
        pagination: {
          limit: BONUSES_COUNT_TO_LOAD,
          page
        },
        filterData,
        bonusSourceType: bonusSection ? BFF_BONUS_GROUPS[bonusSection] : []
      });

      const { nextPageExist } = pagination;

      const formattedBonuses = normalizeAllTypesBonuses({ bonuses, currency });

      const { data, ids } = normalizeBonusesList(formattedBonuses);

      setState((state) => ({
        bffBonusesHistory: {
          ...state.bffBonusesHistory,
          data: {
            ...state.bffBonusesHistory.data,
            ...data
          },
          sections: {
            ...state.bffBonusesHistory.sections,
            [bonusSection]: {
              ids: [
                ...state.bffBonusesHistory.sections[bonusSection].ids,
                ...ids
              ],
              isNextPageExist: nextPageExist
            }
          }
        }
      }));
    } catch (e) {
      await Promise.reject(e);
    }
  },
  FETCH_BONUS_TEMPLATES_IMAGES: async () => {
    try {
      const state = getState();
      if (!state.isBonusTemplatesImagesLoaded) {
        const bonusTemplatesImages = await getBonusTemplatesImages();
        const {
          baseUrl,
          defaultBonusImage,
          bsTemplates = [],
          pwsDefaultBonusImage,
          pwbDefaultBonusImage,
          rfbDefaultBonusImage,
          fsDefaultBonusImage,
          rmDefaultBonusImage,
          crmTemplates = []
        } = bonusTemplatesImages;

        setState({
          bonusTemplatesImages: {
            baseUrl,
            defaultBonusImage,
            bsTemplates,
            crmTemplates,
            defaultBonusImageByType: {
              [ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.BS_PWS_BONUS
              ]]: pwsDefaultBonusImage,
              [ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.BS_PWB_BONUS
              ]]: pwbDefaultBonusImage,
              [ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.CRM_RISK_FREE_BONUS
              ]]: rfbDefaultBonusImage,
              [ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.CRM_FREE_SPIN_BONUS
              ]]: fsDefaultBonusImage,
              [ACCENT_COLOR_TYPE_BY_BONUS[
                BONUSES_TYPES_FOR_IMAGES.CRM_FUNDS_BONUS
              ]]: rmDefaultBonusImage
            }
          },
          isBonusTemplatesImagesLoaded: true
        });
      }
    } catch {
      throw new Error();
    }
  },
  UPDATE_BS_WAGERING_BONUS: ({
    bonusData
  }: {
    bonusData: BsSocketWagerBonusType;
  }) => {
    const { amountForWager, wageredAmount, wageredPercent } = bonusData || {};

    setState((state) => ({
      bsWagerBonus: {
        ...state.bsWagerBonus,
        amountForWager: Number(amountForWager),
        wageredAmount: Number(wageredAmount),
        wageredPercent: Number(wageredPercent)
      } as BsWagerBonusType
    }));
  },
  RESET_BONUSES_LIST: ({
    isHistory,
    bonusSection
  }: {
    isHistory: boolean;
    bonusSection: BonusSectionsType;
  }) =>
    setState((state) => {
      return isHistory
        ? {
            bffBonusesHistory: {
              ...state.bffBonusesHistory,
              data: {},
              sections: {
                ...state.bffBonusesHistory.sections,
                [bonusSection]: {
                  ids: [],
                  isNextPageExist: false
                }
              }
            }
          }
        : {
            bffBonuses: {
              ...state.bffBonuses,
              data: {},
              sections: {
                ...state.bffBonuses.sections,
                [bonusSection]: {
                  ids: [],
                  isNextPageExist: false
                }
              }
            }
          };
    }),
  SET_CONVERTATION_CONFIG: (convertationConfig: BonusConvertationConfigType) =>
    setState((state) => {
      return {
        convertationConfig: {
          ...state.convertationConfig,
          ...convertationConfig
        }
      };
    })
});

export const bonusesActions = makeActions(actionsCreator, useBonusesStore);
