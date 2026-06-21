import { ButtonSize } from '@alf/uikit';
import { ATextSize } from '@alf/uikit/src/components/Link';
import { BetId } from '../store';

export type { BetId, BetItem, BetsState } from '../store/types';

export type BetNameProps = {
  live?: boolean;
  name?: string;
  eventGroup?: unknown;
  isShowEventGroup?: boolean;
};

export type DeadHeatDisplayProps = {
  effectiveCoef: number;
  size?: ATextSize;
};

export type BetEventTimeProps = {
  eventDt?: number;
};

export type StatusIconProps = {
  cardItemResult?: string;
  className?: string;
  isDisplayForUndefined?: boolean;
  'data-role'?: string;
};

export type BetItemClassNames = {
  containerClassName?: string;
};

export type BetItemLinkedProps = {
  cardItemResult?: string;
  cardCoefType?: string;
  isShowOddsType?: boolean;
  isConvertOutcomeName?: boolean;
  cardType?: number | string;
  marketName?: string;
  resultTypeName?: string;
  eventDt?: number;
  eventName?: string;
  outcomeName?: string;
  outcomeCoef?: number;
  serviceId?: number | string;
  sportId?: number | string;
  marketTemplateId?: number | string;
  eventGroup?: string;
  isShowEventGroup?: boolean;
  fixed?: boolean;
  classNames?: BetItemClassNames;
  isBonus?: boolean;
  place?: string;
  effectiveCoef?: number;
  categoryId?: number | string;
};

export type BetItemProps = BetItemLinkedProps & {
  eventId?: BetId;
  hasLink?: boolean;
};

export type BetInfoProps = {
  cardSumIn?: number | string;
  cardSumWin?: number | string;
  result?: number | string;
  resultKey?: string;
  cardCurrency?: string;
  cryptoSum?: number | string;
  cryptoCurrency?: string;
  cryptoRate?: number | string;
  cardResult?: string;
};

export type AmountComponentProps = {
  amount?: string;
  noFormattedAmount?: number | string;
  'data-role'?: string;
  cryptoSum?: number | string;
  cryptoCurrency?: string;
  cryptoRate?: number | string;
  cardSumWin?: number | string;
  cardResult?: string;
};

export type BetCashoutClassNames = {
  wrapperClassName?: string;
  buttonClassName?: string;
  confirmButtonClassName?: string;
};

export type BetCashoutCard = {
  cardId: BetId;
  cardCurrency?: string;
  cashout?:
    | { cashoutSum: number | string }
    | { code: number; message: string }
    | null;
  extra?: { cardSumIn?: number | string };
  cardcontainerCcType?: number;
  elements?: Array<{
    eventName?: string;
    eventId?: BetId;
    sportId?: number | string;
    sportName?: string;
  }>;
  cardSumIn?: number | string;
};

export type BetCashoutProps = {
  betCard: BetCashoutCard;
  classNames?: BetCashoutClassNames;
  isBetDetails?: boolean;
  isBetSlip?: boolean;
  buttonSize?: ButtonSize;
  amplitudeEntryPoint?: string;
};
