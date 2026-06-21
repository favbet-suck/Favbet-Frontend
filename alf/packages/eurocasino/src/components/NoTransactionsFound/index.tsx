import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../common/NoData';

import styles from './index.module.css';

export const NoTransactionsFound = ({
  image = 'general/purse',
  titleKey = 'transactionHistory.noData.title',
  hintKey = 'transactionHistory.noData.hint.1',
  buttonHint = 'transactionHistory.noData.button',
  compensateHeight = 'b-spacing-xxl',
  withActionUrl = true
}) => {
  const { deposit } = useGeneralRoutes();

  return (
    <NoData
      image={image}
      titleKey={titleKey}
      hintKey={hintKey}
      buttonHint={buttonHint}
      compensateHeight={compensateHeight}
      actionUrl={withActionUrl ? deposit : ''}
      className={styles.noTransactionsFoundWrapper}
    />
  );
};
