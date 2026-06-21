import { DATE_FORMATS_TYPES } from '@namespace/i18n';
import { BetsHistoryCard } from '../../components/BetsHistory/types';
import { CHANCE_BET } from '../../constants';
import { BetId, BetItem } from '../../store';
import { checkBetsMask } from '../checkBetsMask';
import { formatType } from '../formatType';

const hasCardId = (item: BetItem): item is BetItem & { cardId: BetId } =>
  typeof item.cardId === 'string' || typeof item.cardId === 'number';

export const formatBets = (
  data: BetItem[],
  translate: (key: string) => string,
  formatDate: (date: number, format: string) => string
): BetsHistoryCard[] =>
  data.reduce<BetsHistoryCard[]>((acc, item) => {
    if (!hasCardId(item)) {
      return acc;
    }

    const {
      cardDt,
      cardcontainerCcType,
      cardResult,
      cardSumIn,
      cardSumOut,
      cardSumWin,
      cardCurrency,
      secondChanceCandidate,
      flags,
      extra: { taxSumOut } = {}
    } = item;
    const cardType = translate(
      `bets.betsSport.bidType.${
        secondChanceCandidate
          ? CHANCE_BET
          : formatType(Number(cardcontainerCcType))
      }`
    );
    const cardDate = formatDate(
      (cardDt ?? 0) * 1000,
      `${DATE_FORMATS_TYPES.BETS_HISTORY_DATE} | ${DATE_FORMATS_TYPES.BETS_HISTORY_TIME}`
    );
    const formattedCardSumIn = cardSumIn
      ? `${cardSumIn} ${cardCurrency}`
      : '\u2014';
    const formattedCardSumOut = cardSumOut
      ? `${cardSumOut} ${cardCurrency}`
      : '\u2014';
    const payout =
      !cardSumOut && cardSumWin && taxSumOut
        ? Number(cardSumWin) - Number(taxSumOut)
        : (cardSumOut ?? 0);

    const formatted: BetsHistoryCard = {
      ...item,
      ...checkBetsMask(flags ?? 0, cardResult, translate),
      cardDate,
      cardType,
      cardSumIn: formattedCardSumIn,
      cardSumOut: formattedCardSumOut,
      payout,
      listOfVariants: item.listOfVariants ?? undefined
    };
    acc.push(formatted);
    return acc;
  }, []);
