import { useBetBidTypes } from '../../../BetDetails2/hooks/useBetBidTypes';
import { BetDetails } from '../../types';
import { Bets } from './components/Bets';
import { CashOutInfo } from './components/CashOutInfo';
import { Header } from './components/Header';
import { Notes } from './components/Notes';
import { Status } from './components/Status';

import styles from './index.module.css';

type CouponProps = {
  betData: BetDetails;
};

export const Coupon = ({ betData }: CouponProps) => {
  const {
    cardId,
    listOfVariants,
    elements = [],
    cardcontainerCcType: cardType,
    expressEventsCount = 0,
    eventsCount = 0,
    cardResult = '',
    cardCurrency = '',
    cardCoef,
    cardSumIn = '',
    cardSumOut = '',
    cardSumWin = '',
    cardDt
  } = betData;
  const sBidTypes = useBetBidTypes({
    elements,
    cardType: Number(cardType),
    listOfVariants: listOfVariants ?? [],
    eventsCount,
    expressEventsCount
  });

  return (
    <div className={styles.coupon}>
      <Header cardDt={Number(cardDt)} cardId={Number(cardId)} />
      <Status
        type={cardType}
        result={cardResult}
        sBidTypes={sBidTypes}
        cardCoef={cardCoef}
      />
      <Bets elements={elements} />
      <CashOutInfo
        cardCurrency={cardCurrency}
        cardSumIn={String(cardSumIn)}
        cardSumOut={String(cardSumOut)}
        cardSumWin={String(cardSumWin)}
        cardResult={String(cardResult)}
      />
      <Notes />
    </div>
  );
};
