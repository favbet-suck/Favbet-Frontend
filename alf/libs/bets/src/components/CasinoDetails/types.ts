import { CasinoGameRoundsFilter } from '../../store';

export type CasinoDetailsClassNames = {
  titleClass?: string;
  iconClass?: string;
  labelClass?: string;
  headerClass?: string;
  customFont?: string;
  casinoHistoryHeaderDate?: string;
  customContainerItem?: string;
  customGameResultWrapper?: string;
  dateWidthClassName?: string;
  showMoreClass?: string;
};

export type CasinoDetailsIconConfig = {
  iconPosition?: string;
  iconSize?: string;
};

export type CasinoDetailsProps = {
  classNames?: CasinoDetailsClassNames;
  iconConfig?: CasinoDetailsIconConfig;
  isNeedClock?: boolean;
  isNeedCopy?: boolean;
  noDataImgName?: string;
  normalizeFilterData?: (
    data: CasinoGameRoundsFilter
  ) => CasinoGameRoundsFilter;
};
