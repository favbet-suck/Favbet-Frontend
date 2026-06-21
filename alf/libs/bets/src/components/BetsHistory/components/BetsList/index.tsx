import { useCallback } from 'react';
import { useI18n } from '@namespace/i18n';
import { useBets } from '../../../../store';
import { formatBets } from '../../../../utils/formatBets';
import { BetHeaderClassNames, BetListClassNames } from '../../types';
import { Bet } from './components/Bet';

type BetsListProps = {
  enableCashout?: boolean;
  classNames?: BetListClassNames;
  headerClassNames?: BetHeaderClassNames;
};

export const BetsList = ({
  enableCashout,
  classNames = {},
  headerClassNames = {}
}: BetsListProps) => {
  const { t, f } = useI18n();
  const bets = useBets();
  const formatDate = useCallback(
    (date: number, format: string) => f.getDateTime({ date }).toFormat(format),
    [f]
  );
  const formattedBets = formatBets(bets, t, formatDate);

  return formattedBets.map((card, index) => {
    const key = `${card.cardId}-${index}`;

    return (
      <Bet
        data-role={`bets-history-bet-${card.cardId}`}
        key={key}
        betData={card}
        enableCashout={enableCashout}
        classNames={classNames}
        headerClassNames={headerClassNames}
      />
    );
  });
};
