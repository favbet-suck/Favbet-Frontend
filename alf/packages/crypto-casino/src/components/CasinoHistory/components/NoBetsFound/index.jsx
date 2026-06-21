import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../../../common/NoData';

export const NoBetsFound = () => {
  const { lobby } = useGeneralRoutes();

  return (
    <NoData
      image="general/bill"
      titleKey="bets.betsCasino.history.noData.title"
      hintKey="bets.betsCasino.history.noData.hint.1"
      hintSecondRowKey="bets.betsCasino.history.noData.hint.2"
      buttonHint="bets.betsCasino.history.noData.button"
      compensateHeight="b-spacing-xxl"
      actionUrl={lobby}
    />
  );
};
