import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../../../common/NoData';

export const NoTransactionHistory = () => {
  const { deposit } = useGeneralRoutes();

  return (
    <NoData
      image="general/purse"
      titleKey="web.transaction_history.no_history"
      hintKey="web.transaction_history.no_history.hint"
      buttonHint="web.transaction_history.no_history.button"
      compensateHeight="b-spacing-xxl"
      actionUrl={deposit}
    />
  );
};
