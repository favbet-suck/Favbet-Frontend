import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../../../common/NoData';

import styles from './index.module.css';

export const NoBetsFound = ({
  image = 'general/not_bet_found',
  titleKey = 'bets.betsCasino.history.noData.title',
  hintKey = 'bets.betsCasino.history.noData.hint.1',
  hintSecondRowKey = 'bets.betsCasino.history.noData.hint.2',
  buttonHint = 'bets.betsCasino.history.noData.button',
  compensateHeight = 'b-spacing-xxl',
  withActionUrl = true
}) => {
  const { lobby } = useGeneralRoutes();

  return (
    <NoData
      image={image}
      titleKey={titleKey}
      hintKey={hintKey}
      hintSecondRowKey={hintSecondRowKey}
      buttonHint={buttonHint}
      compensateHeight={compensateHeight}
      actionUrl={withActionUrl ? lobby : ''}
      className={styles.noBetsFoundWrapper}
    />
  );
};
