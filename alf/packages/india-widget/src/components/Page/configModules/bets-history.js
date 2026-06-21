import personalOfficeBetsSport from '../pages/bets-history.json';
import personalOfficeBetsDetails from '../pages/bets-history-details.json';

export default {
  '/bets-history': personalOfficeBetsSport,
  '/bets-history/details/:id': personalOfficeBetsDetails
};
