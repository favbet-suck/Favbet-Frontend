import { BetElement, BetId, BetItem } from '../../store';

type Amount = number | string;

export type BetsHistoryClassNames = {
  betsSportWrapperClass?: string;
  betsSportFilterClass?: string;
  betsSportApplyBtnClassName?: string;
  betsSportFilterButtonClassName?: string;
  betsSportFilterContainerClass?: string;
  betsSportHistoryClass?: string;
  betsSportHistoryClassEmpty?: string;
  showMoreButtonClass?: string;
};

export type BetListClassNames = {
  betItemClass?: string;
  betItemContainerClass?: string;
  moreEventsButtonClass?: string;
};

export type BetHeaderClassNames = {
  titleClass?: string;
  textClass?: string;
  dateClass?: string;
  topInfoClass?: string;
  betInfoRowClass?: string;
  detailsButtonClass?: string;
  cashoutBigWrapperClass?: string;
  copyTextClass?: string;
  copyIconClass?: string;
  copyTextWrapperClass?: string;
};

export type BetsHistoryCard = Omit<BetItem, 'cardId'> & {
  cardId: BetId;
  cardDate?: string;
  cardType?: string;
  cardResultText?: string;
  cardCoef?: Amount;
  cardCoefType?: string;
  cardcontainerCcType?: number;
  cardCurrency?: string;
  cardSumIn?: Amount;
  cardSumOut?: Amount;
  payout?: Amount;
  walletType?: string;
  effectiveCoefMultiple?: Amount;
  cryptoCurrency?: string;
  cryptoSum?: Amount;
  cryptoRate?: Amount;
  expressEventsCount?: number;
  eventsCount?: number;
  listOfVariants?: Array<number | string>;
  flags?: unknown;
  elements?: BetElement[];
  outcomes?: BetElement[];
  extra?: { taxSumOut?: Amount; cardSumIn?: Amount };
};

export type BetsHistoryFilter = Record<string, unknown>;

export type ShowMoreProps = Record<string, unknown> & {
  onClick: () => void;
  label?: string;
  processing?: boolean;
  'data-role'?: string;
  className?: string;
};
