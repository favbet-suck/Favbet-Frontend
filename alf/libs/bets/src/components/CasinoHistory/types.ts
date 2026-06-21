import React from 'react';
import { ButtonSize } from '@alf/uikit';
import { CasinoBetResultStatus } from '../../constants';
import {
  BetId,
  CasinoBetNormalized,
  CasinoHistoryFilter,
  CasinoRoundDataNormalized
} from '../../store';

export type CasinoHistoryClassNames = {
  betsCasinoWrapperClass?: string;
  betsCasinoFilterClass?: string;
  filterButtonClassName?: string;
  applyBtnClassName?: string;
  titleClass?: string;
  iconClass?: string;
  labelClass?: string;
  headerClass?: string;
  dateWidthClassName?: string;
  moreBetsClass?: string;
  customFont?: string;
  casinoHistoryClass?: string;
  casinoHistoryHeaderDate?: string;
  customContainerItem?: string;
  customGameResultWrapper?: string;
  noDataWrapperClass?: string;
};

export type CasinoHistoryIconConfig = {
  iconPosition?: string;
  iconSize?: string;
};

export type CasinoHistoryRound = CasinoBetNormalized & {
  internalRoundId?: BetId;
  createdAt?: number | string;
  status?: CasinoBetResultStatus | string;
  walletType?: string;
};

export type CasinoHistoryGroup = Omit<CasinoRoundDataNormalized, 'bets'> & {
  bets: CasinoHistoryRound[];
  gameName?: string;
  providerName?: string;
  gameId?: BetId;
  hasMore?: boolean;
};

export type CasinoHistoryProps = {
  id?: string;
  classNames?: CasinoHistoryClassNames;
  filterClassName?: string;
  cancelLabel?: string;
  iconConfig?: CasinoHistoryIconConfig;
  arrowConfig?: Record<string, unknown>;
  partnerFilterConfig?: Partial<CasinoHistoryFilter>;
  isNeedCopy?: boolean;
  iconClock?: Record<string, unknown>;
  isNeedClock?: boolean;
  noDataImgName?: string;
  filter?: Record<string, Record<string, unknown>>;
  isNeedIconOpacity?: boolean;
  moreBetsButtonSize?: ButtonSize;
  filtersList?: string[];
  normalizeFilterData?: (data: CasinoHistoryFilter) => CasinoHistoryFilter;
};

export type FormatDateFn = (date?: number, format?: string) => string;

export type GameSectionResultProps = {
  bets: CasinoHistoryGroup[];
  currentPage: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  isLoading: boolean;
  isEmptyBets: boolean;
  format: [string, string];
  formatDate: FormatDateFn;
  categoryId?: string;
  'data-role'?: string;
  isNeedCopy?: boolean;
  buttonPosition?: string;
  iconConfig?: CasinoHistoryIconConfig;
  classNames?: CasinoHistoryClassNames;
  iconClock?: Record<string, unknown>;
  isNeedClock?: boolean;
  imgName?: string;
  isNeedIconOpacity?: boolean;
  moreBetsButtonSize?: ButtonSize;
  filterConfig?: CasinoHistoryFilter;
};

export type CasinoHeaderProps = {
  gameName?: string;
  providerName?: string;
  date?: string;
  titleClass?: string;
  iconClass?: string;
  headerClass?: string;
  dateWidthClassName?: string;
  casinoHistoryHeaderDate?: string;
  isNeedClock?: boolean;
};

export type CasinoHistoryItemProps = {
  roundData: CasinoHistoryRound;
  roundId?: BetId;
  gameName?: string;
  providerName?: string;
  date: string;
  translate: (key: string, values?: Array<string | number>) => string;
  status?: CasinoBetResultStatus | string;
  isShowBonusIcon?: boolean;
  isNeedCopy?: boolean;
  customLabel?: string;
  customFont?: string;
  customContainerItem?: string;
  customLabelWrapper?: string;
  iconConfig?: CasinoHistoryIconConfig;
  isNeedIconOpacity?: boolean;
};
