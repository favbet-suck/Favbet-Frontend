import MarketOutcomeContainer from '../MarketOutcomeContainer';

import styles from './index.module.css';

const FourFieldMarket = ({
  markets = [],
  outcomes = [],
  isShowName,
  classNames = {}
}) =>
  markets.length > 0 &&
  markets.map((market) => (
    <div className={styles.row} key={market.marketId}>
      {outcomes.map((outcome) => (
        <MarketOutcomeContainer
          key={outcome.outcomeId}
          outcome={outcome}
          market={market}
          isShowName={isShowName}
          classNames={classNames}
          isShowParam={true}
        />
      ))}
    </div>
  ));

export default FourFieldMarket;
