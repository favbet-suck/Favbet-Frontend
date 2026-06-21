import PropTypes from 'prop-types';
import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../../common/NoData';

const NO_BETS_CONFIG = {
  casino: {
    route: 'games',
    titleKey: 'bets.betsCasino.history.noData.title',
    hintKey: 'bets.betsCasino.history.noData.hint.1',
    hintSecondRowKey: 'bets.betsCasino.history.noData.hint.2',
    buttonHint: 'bets.betsCasino.history.noData.button'
  },
  sport: {
    titleKey: 'bets.betsSport.history.noData.title',
    hintKey: 'bets.betsSport.history.noData.hint.1'
  }
};

const NoBetsFound = ({ type }) => {
  const routes = useGeneralRoutes();

  const { route, ...config } = NO_BETS_CONFIG[type];

  return (
    <NoData
      {...config}
      image="general/bill"
      bottomSpacing="b-spacing-xxl"
      actionUrl={routes[route]}
    />
  );
};

NoBetsFound.propTypes = {
  type: PropTypes.oneOf(['casino', 'sport'])
};

export const NoBetsCasinoFound = () => <NoBetsFound type="casino" />;
export const NoBetsSportFound = () => <NoBetsFound type="sport" />;
